"""Recorta cada pieza de su foto usando la máscara de Vision y quita las pinzas si se colaron.
Uso: python3 -I recorta.py <dir_fotos> <dir_mascaras> <dir_salida>"""
import sys, glob, os
from PIL import Image, ImageFilter, ImageChops, ImageDraw

fotos, masc, out = sys.argv[1:4]
MARGEN = {'robot': 0.5, 'corona': 0.015, 'flor': 0.03, 'estrella': 0.04}          # cuánto se extiende la pieza a la izquierda de sus gemas (fracción del ancho rosa)
UMBRAL_OSCURO = {'robot': 46, 'flor': 56, 'estrella': 60, 'corona': 70}    # el robot tiene metal oscuro; umbral más bajo para no comérselo

def binaria(img, f): return img.point(lambda v: 255 if f(v) else 0)

for m in sorted(glob.glob(masc + '/m-*.png')):
    n = os.path.basename(m)[2:-4]
    im = Image.open(f'{fotos}/pieza-{n}.png').convert('RGB')
    a = Image.open(m).convert('L').resize(im.size)
    bb = binaria(a, lambda v: v > 40).getbbox()
    im, a = im.crop(bb), a.crop(bb)
    w, h = im.size
    if w > 600:  # la máscara incluyó las pinzas
        H, S, V = im.convert('HSV').split()
        rosa = ImageChops.multiply(ImageChops.multiply(binaria(S, lambda v: v > 42), binaria(V, lambda v: v > 110)), binaria(H, lambda v: 185 <= v <= 245))
        rb = rosa.filter(ImageFilter.MinFilter(7)).getbbox()
        clave = n.split('-')[0]
        lim = max(0, int(rb[0] - MARGEN.get(clave, 0.10) * (rb[2] - rb[0])))
        ImageDraw.Draw(a).rectangle((0, 0, lim, h), fill=0)
        t = UMBRAL_OSCURO.get(clave, 84)
        osc = ImageChops.multiply(binaria(V, lambda v: v < t), binaria(a, lambda v: v > 50))
        for y in range(h):
            for x in (lim + 1, lim + 3):
                if osc.getpixel((x, y)) == 255: ImageDraw.floodfill(osc, (x, y), 128)
        pinzas = binaria(osc, lambda v: v == 128).filter(ImageFilter.MaxFilter(7))
        a = ImageChops.subtract(a, pinzas)
        # conservar solo el componente que contiene las gemas
        comp = binaria(a, lambda v: v > 60)
        cx, cy = (rb[0] + rb[2]) // 2, (rb[1] + rb[3]) // 2
        sem = next(((x, y) for d in range(0, 80, 4) for x, y in ((cx + d, cy), (cx - d, cy), (cx, cy + d), (cx, cy - d)) if comp.getpixel((x, y)) == 255), None)
        if sem:
            ImageDraw.floodfill(comp, sem, 128)
            a = ImageChops.multiply(a, binaria(comp, lambda v: v == 128).filter(ImageFilter.MaxFilter(3)))
    a = a.filter(ImageFilter.GaussianBlur(0.8))
    bb2 = binaria(a, lambda v: v > 30).getbbox()
    pad = 10
    bb2 = (max(0, bb2[0] - pad), max(0, bb2[1] - pad), min(w, bb2[2] + pad), min(h, bb2[3] + pad))
    rgba = im.copy(); rgba.putalpha(a); rgba = rgba.crop(bb2)
    rgba.save(f'{out}/{n}.png')
    print(n, rgba.size)
