# Recortar piezas

Saca cada pieza de su foto (fondo liso, pinzas negras) como PNG transparente, para el configurador 2D.

```
swiftc -O mascara.swift -o mascara                      # una vez (macOS 14 o posterior)
for f in fotos/pieza-*.png; do ./mascara "$f" "mascaras/m-$(basename "${f#*pieza-}")"; done
python3 -I recorta.py fotos mascaras salida             # necesita Pillow
```

`mascara.swift` usa Vision para aislar el sujeto. `recorta.py` aplica la máscara y, si se colaron las pinzas, las quita por color (oscuro y conectado al borde izquierdo). Los umbrales por pieza están al inicio de `recorta.py`. Revisar siempre el resultado a ojo: una foto con la pieza tapada por las pinzas no se arregla aquí, se vuelve a tomar.
