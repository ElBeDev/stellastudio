# Brief: Stella Studio, tienda en línea + estudio de piercing (nivel Awwwards)

> Documento para el agente de código. Léelo completo antes de escribir una línea.
> Todo lo que está entre `[CORCHETES]` es un dato que la dueña todavía no ha dado: usa un placeholder claro y lístalo en `PENDIENTES.md`, no lo inventes.
> **La tienda es propia**: catálogo, inventario, pedidos y panel de administración son nuestros. No se usa Shopify ni ninguna plataforma de tienda de terceros (ver sección 8).

---

## 0. Datos de la marca

Tomados del Instagram público [@stellastudio.sjr](https://www.instagram.com/stellastudio.sjr/) y de su página de Facebook [Stella Studio SJR](https://www.facebook.com/Stellastudiosjr/) el 27 de noviembre de 2026. Son el punto de partida; la dueña confirma antes de publicar.

| Dato | Valor |
|---|---|
| Nombre | **Stella Studio** (Body Piercing & Concept Store) |
| Piercer | Victoria Mosso, [@victoriamosso_piercer](https://www.instagram.com/victoriamosso_piercer/) |
| Ciudad | San Juan del Río, Querétaro |
| Dirección | Vicente Riva Palacio #25, Centro (a 2 cuadras del Chedraui, a 1 de av. Juárez) |
| Mapa | https://maps.app.goo.gl/XfjXtMeJaBpqy2Wp8 |
| Horario | Lunes a viernes 1 pm a 7 pm, sábado 1 pm a 5 pm |
| WhatsApp | 442 499 8383 (`https://wa.me/524424998383`) |
| Citas | Por WhatsApp o DM; también reciben sin cita |
| Técnica | Perforación con aguja americana |
| Materiales | Acero quirúrgico y titanio grado implante ASTM F136; anodizado de titanio a color en el estudio |
| Qué vende | Joyería de piercing (tops, labrets, aros), joyería de moda (collares, aretes), maquillaje y artículos de concept store |
| Perforaciones que publica | Lóbulo (1.º, 2.º, upper lobe, stacked), hélix, mid hélix, flat, conch, tragus, daith, nostril, side labret, snake bites, ombligo |
| Logo | Wordmark serif negro con destellos de 4 puntas. Solo hay recorte de pantalla en `/_insumos/instagram`; falta el vector |
| Tono | Cercano y juguetón ("ven a crear tu ear styling", "tu próximo crush en forma de piercing", "cae a chismear") |
| Frase de Victoria | "Todo lo que brilla en mí, lo aprendí a entregar en cada perforación." |

Las fotos capturadas están en `/_insumos/instagram` (21 orejas terminadas, 5 de piezas, logo; 628 px de ancho) y `/_insumos/facebook` (9 tops con gema rosa, todos con el mismo fondo y encuadre; 1092 px). Sirven para maquetar, **no para producción**. Para producción se necesitan los originales y el permiso de las clientas que aparecen.

Precios vistos solo en promociones y en la vitrina de su portada de Facebook (referencia, no catálogo): perforación con joyería básica de titanio $350, con acero quirúrgico $300; promo de oreja con labret $250; labrets de acero quirúrgico en vitrina desde $150. El catálogo real y sus precios siguen pendientes.

---

## 1. Qué vamos a construir

Un sitio web para Stella Studio, el estudio de la piercer Victoria Mosso en San Juan del Río, que hace dos cosas a la vez:

1. **Tienda en línea** de joyería de piercing (aretes, labrets, aros, barbells, tops, etc.).
2. **Estudio**: mostrar su trabajo, generar confianza y agendar citas.

El nivel de referencia es el de los sitios premiados en Awwwards: animación con intención, 3D en tiempo real, tipografía grande, transiciones entre páginas y detalle en cada interacción. Pero **es una tienda**: nada de eso puede estorbar para comprar.

**Regla de oro:** si una animación hace que comprar sea más lento o confuso, se quita.

### La pieza estrella: "Arma tu oreja"

Una oreja interactiva donde la persona elige una zona (lóbulo, hélix, tragus, conch…), ve las piezas compatibles, las "prueba" sobre la oreja y las manda al carrito o agenda cita para ponérselas. Es el diferenciador del sitio y la sección en la que más cuidado hay que poner.

---

## 2. Stack

Usa la última versión estable de cada cosa. Antes de instalar, revisa la documentación actual; no confíes en APIs de memoria.

| Capa | Herramienta | Notas |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript | Render en servidor para SEO de productos |
| Estilos | Tailwind CSS + variables CSS para tokens | |
| 3D | three.js con React Three Fiber + drei | Solo se carga en las vistas que lo usan |
| Animación | GSAP (ScrollTrigger, Flip, SplitText) | Motion para microinteracciones de UI |
| Scroll | Lenis | Desactivado con `prefers-reduced-motion` |
| Estado | Zustand | Carrito y configurador de oreja |
| Comercio | **Tienda propia** | Catálogo, inventario, pedidos y cupones en nuestra base de datos. Ver sección 8 |
| Base de datos | PostgreSQL + Drizzle ORM | Migraciones versionadas en el repo |
| Imágenes | Vercel Blob (o equivalente) | Las sube la dueña desde el panel |
| Panel | `/admin` dentro del mismo proyecto | Productos, inventario, pedidos, cupones. Con login |
| Pagos | `[PROCESADOR DE PAGOS]` | Por defecto Mercado Pago. El formulario de tarjeta es del procesador, nunca nuestro |
| Correo | `[PROVEEDOR DE CORREO]` | Confirmación de pedido, envío, "ya hay stock" |
| Citas | WhatsApp con mensaje prellenado | Es lo que ya usa; `https://wa.me/524424998383` |
| Deploy | Vercel | |

Mientras no exista la base de datos, trabaja contra una capa `lib/commerce/` con datos mock que tenga **la misma interfaz** que tendrá la real. Cambiar de mock a la base de datos debe ser cambiar un archivo.

---

## 3. Dirección de arte

Decidida el 27 de noviembre de 2026, después de descartar una primera maqueta en negro con crema y dorado que se veía genérica y apagada. La referencia de cómo presentar la información es [verostudio.com](https://www.verostudio.com/). De ahí se toman los principios, no el diseño: nada de copiar sus textos, fotos ni composiciones.

**Qué se toma de la referencia:**
- **Fondo claro y cálido** (papel), con **momentos de color a sangre**: el hero y los paneles de proceso. Nunca negro de fondo.
- **Todo centrado y con mucho aire.** Pocas cosas por pantalla, sin tarjetas, sin bordes redondeados, sin sombras decorativas. Fotos en rectángulo limpio.
- **Una sola serif fina para casi todo**, con un recurso constante: los conectores van en *cursiva minúscula* y las palabras clave en MAYÚSCULAS ("*tu próximo* CRUSH *en forma de* PIERCING."). Una sans solo para una frase de presentación y textos diminutos.
- **Sin barra de navegación.** Botones flotando: MENÚ a la izquierda, cita y carrito a la derecha. (La forma del botón es nuestra, ver "Trazo a mano".)
- **Titulares gigantes que se enciman con la imagen** (la estrella 3D, las fotos).
- **Sección anclada con scroll horizontal** en paneles de color, con una frase al pie que resalta la palabra del panel activo.
- **Mosaico de fotos chicas con mucho espacio** y un botón flotando al centro.

**Lo que es propio de Stella Studio:**
- **Paleta:** papel `#f5efea`, papel oscuro `#eaddd3`, tinta `#1b1617`, salvia `#c4c8be` (el fondo de sus fotos de producto), rosa `#edc6d8` (sus gemas) y un color de marca fuerte para los momentos a sangre. Propuesta: **cereza `#8f1537`** (sale de sus promos); alternativas fucsia `#c2256b` y ciruela `#5b2b6b`. Lo elige la dueña. `[COLORES DE MARCA]` manda si ella define otros.
- **Tipografía:** Cormorant (serif) e Instrument Sans, ambas libres. El logo se usa siempre como imagen, nunca se imita con texto. `[TIPOGRAFÍA DE MARCA]` manda si existe.
- **Voz:** la de sus publicaciones, no texto de relleno. Frases suyas que ya se usan: "una perforación nunca es suficiente", "arma ese ear styling que tanto quieres", "¿ya sabes qué perforaciones quieres?", "tu próximo crush en forma de piercing", "¿lista para tu siguiente piercing?", "cae a chismear".
- **Vocabulario:** "ear styling" o "diseño de oreja", nunca "curación" (en español se lee como sanar una herida).
- **Trazo a mano** (lo que distingue la interfaz; sale de cómo Victoria anota sus fotos y marca una oreja):
  - **Botones:** texto encerrado con un óvalo de pluma que no cierra exacto y tiembla distinto en cada uno; al pasar el cursor se vuelve a trazar. Nunca rectángulos ni píldoras perfectas.
  - **Puntos:** manchita irregular de plumón, como la marca previa a perforar. Nunca rombos ni círculos perfectos.
  - **Flechas:** curvas, con punta abierta y a veces un lazo en la cola, igual que las de sus publicaciones. Señalan cada zona en el configurador.
  - **Selección:** la pieza elegida se encierra a pluma.
  - El trazo se genera por código a la medida de cada elemento (ver `suave`, `encierra` y `flecha` en la maqueta); en el proyecto real va en `components/ui/trazo`.
- **Motivo del logo:** el destello de 4 puntas vive en el logo y en la pieza 3D. No se usa como ícono de interfaz: hoy se lee como "función de IA".
- **Fotografía:** sus fotos de producto con fondo salvia y pinzas negras son la base del catálogo; hay que pedirle que todas las piezas nuevas se tomen igual. Orejas terminadas para el portafolio.
- **Idioma:** español de México. Precios en MXN.

Evita: fondo negro, crema con dorado, etiquetas en monoespaciada tipo "(01) Sección", rejillas de plano técnico, tarjetas redondeadas con sombra, botones rectangulares, píldoras, rombos y destellos como marcadores, cursores con etiqueta, grano, gradientes morados, carruseles automáticos, textos que explican lo obvio.

---

## 4. Mapa del sitio

```
/                       Inicio
/tienda                 Catálogo con filtros
/tienda/[handle]        Producto
/arma-tu-oreja          Configurador interactivo
/estudio                Sobre ella, bioseguridad, portafolio
/cuidados               Aftercare por tipo de perforación
/citas                  Agendar
/carrito                (también como panel lateral)
/checkout               Datos, entrega y pago
/pedido/[folio]         Confirmación y estado del pedido
/legal/*                Envíos, devoluciones, privacidad
/admin/*                Panel de la dueña (no indexado, con login)
```

### Inicio
1. **Hero a sangre:** foto macro de una pieza teñida con el color de marca, logo blanco al centro y una línea ("*Body* PIERCING *y joyería en* SAN JUAN DEL RÍO."). Carga rápido: es una foto, no 3D.
2. **Frase con pieza 3D:** sobre papel, la estrella de 4 puntas girando lento y reaccionando al cursor, con el titular encimado ("UNA PERFORACIÓN NUNCA ES *suficiente.*"). Primero se ve el póster y el texto, luego entra el 3D.
3. **Presentación** centrada: quién es, técnica y materiales, botón de cita.
4. **Pasos** en tres paneles de color con scroll horizontal anclado: "*elige la* ZONA, *elige la* JOYA, *estrena* PIERCING."
5. **Arma tu oreja**, el configurador completo, no un teaser.
6. **La joyería:** retícula de piezas con nombre, precio y añadir al carrito.
7. **Frase de Victoria** en grande.
8. **Portafolio:** mosaico de orejas terminadas con botón flotante a Instagram.
9. **Cierre:** "¿LISTA *para tu* SIGUIENTE PIERCING?" y botón de cita. Dirección, horario y contacto en el pie.

### Tienda
- Filtros por **zona del cuerpo, tipo de pieza, material, calibre (gauge), largo/diámetro, color de gema, precio**.
- Los filtros viven en la URL (se pueden compartir).
- Al filtrar, las tarjetas se reacomodan con animación (GSAP Flip), sin recargar.
- Hover en la tarjeta: segunda foto o el modelo 3D girando.

### Producto
- Visor: modelo 3D que se puede rotar si existe; si no, galería de fotos con zoom.
- Selector de variantes (calibre, largo, material, color) que actualiza el modelo 3D en vivo.
- **Guía de medidas** en un panel: qué es calibre, cómo medir largo, tabla de equivalencias.
- "Se usa en": zonas compatibles, con enlace al configurador con esa pieza ya puesta.
- Aviso claro: **las piezas para perforación nueva las coloca ella en el estudio**; botón "comprar y agendar colocación".
- Añadir al carrito con animación de la pieza volando al ícono del carrito.

### Estudio / Cuidados / Citas
Contenido editorial, animación sobria. La página de bioseguridad debe sentirse seria y verificable, no decorativa.

---

## 5. "Arma tu oreja": especificación

### Comportamiento
1. Se muestra una oreja (izquierda/derecha conmutables).
2. Hay **zonas activas** con puntos: lóbulo (1.º, 2.º, 3.º), lóbulo alto, hélix, forward helix, flat, tragus, anti-tragus, conch, rook, daith, snug, industrial.
3. Al tocar una zona: la cámara se acerca, se abre un panel con el nombre de la perforación, tiempo aproximado de cicatrización, y las **piezas compatibles** de la tienda.
4. Al elegir una pieza, aparece colocada en la oreja. Se pueden poner varias en distintas zonas.
5. Resumen fijo: lista de piezas, total en MXN, y dos botones: **"Añadir al carrito"** y **"Agendar este diseño"**.
6. La configuración se guarda en la URL para compartirla (`?c=...`) y se puede descargar como imagen.

El configurador cubre la oreja. Nostril, labio y ombligo, que ella también perfora, entran a la tienda por el filtro de zona del cuerpo, sin configurador.

### Implementación en dos niveles

**Nivel A (obligatorio, primero): oreja 2D en SVG.**
- Ilustración propia en SVG, estilo lineal fino, con un tono de piel plano y sombra suave en la concha.
- **Las piezas son las reales**, recortadas de sus fotos de producto (PNG/WebP transparente), nunca íconos ni formas genéricas. Se colocan con posición, rotación y escala definidas por zona, y con una sombra ligera para que asienten sobre la oreja.
- Cada zona tiene un punto de plumón y una **etiqueta con flecha a mano** (como las de sus publicaciones). La etiqueta es el botón accesible; debajo muestra la pieza puesta.
- A un lado, la **charola**: las piezas recortadas en retícula, con nombre y precio.
- Se arma en los dos sentidos: zona y luego joya (se atenúan las que no le van), o joya y luego zona (se encienden las zonas compatibles).
- Arranca con un diseño de ejemplo ya puesto, para que no se vea vacío.
- Funciona en cualquier teléfono. Es además el fallback del nivel B.

**Nivel B (después, mejora): oreja 3D.**
- Modelo `.glb` de oreja con licencia libre (CC0) u original; anotar la fuente y licencia en `CREDITOS.md`. Nunca usar un modelo sin licencia clara.
- Puntos de anclaje como objetos vacíos con nombre (`anchor_helix_01`, etc.) con posición y orientación.
- Las piezas 3D (sección 6) se instancian en los anclajes.
- Controles de órbita limitados, zoom suave a la zona elegida.
- Si el dispositivo no puede (sin WebGL, gama baja, ahorro de datos) → nivel A automáticamente.

### Datos de compatibilidad
Un solo archivo de verdad, `data/zonas.ts`:

```ts
type Zona = {
  id: string;               // "helix"
  nombre: string;           // "Hélix"
  descripcion: string;
  cicatrizacion: string;    // "[CONFIRMAR CON LA PIERCER]"
  tiposCompatibles: TipoPieza[];   // ["labret", "aro", "clicker"]
  calibres: string[];       // ["16g", "18g"]
  ancla2d: { x: number; y: number; rot: number; escala: number };
  ancla3d: string;          // nombre del anclaje en el glb
};
```

**Los datos anatómicos, de cicatrización y de compatibilidad los confirma la piercer.** Pon valores provisionales marcados como tales y regístralos en `PENDIENTES.md`. No publiques consejos de salud inventados.

---

## 6. De las fotos de la dueña a modelos 2D y 3D

La dueña va a entregar fotos de sus piezas y sus medidas en la carpeta `/_insumos`. De ahí salen los assets. Nada de bajar modelos o imágenes de otras marcas.

### 2D (todas las piezas)
1. Quitar fondo de cada foto → PNG/WebP transparente, recorte ajustado.
2. Normalizar: misma orientación, luz y escala relativa (un labret de 6 mm debe verse más chico que un aro de 10 mm).
3. Generar tamaños responsivos + AVIF/WebP.
4. Para el configurador nivel A: versión simplificada de cada pieza (vista frontal como se vería puesta).

Ya existe `scripts/recortar-piezas` (máscara con Vision de macOS + limpieza de pinzas con Pillow); con él se recortaron los 9 tops de Facebook, que están en `/_insumos/facebook/recortes`. Falta envolverlo en el script general: `scripts/procesar-fotos` que tome `/_insumos/fotos` y deje todo en `/public/piezas`. Si una foto no sirve (borrosa, cortada, fondo imposible), lístala en `PENDIENTES.md` en vez de forzarla.

### 3D (generado por código, no escaneado)
La joyería de piercing es geometría simple, así que los modelos se construyen **paramétricamente** en three.js a partir de las medidas:

| Tipo | Geometría | Parámetros |
|---|---|---|
| Aro / segment / clicker | Toro (con bisagra o corte opcional) | diámetro interno, calibre |
| Labret | Cilindro + disco plano + top | largo, calibre, top |
| Barbell recto | Cilindro + 2 esferas | largo, calibre, tamaño de bola |
| Barbell curvo / banana | Tubo sobre curva + 2 esferas | largo, curvatura, calibre |
| Circular (herradura) | Arco de toro + 2 esferas | diámetro, calibre |
| Industrial | Barra larga + 2 esferas | largo, calibre |
| Tops | Bisel + gema facetada, bola, disco, formas | tamaño, forma, color de gema |

Componente único: `<Pieza tipo="labret" calibre="16g" largo={8} material="oro-amarillo" top={{ forma: "bisel", gema: "claro", mm: 3 }} />`.

- **Materiales PBR:** titanio pulido, titanio anodizado (varios colores), oro amarillo, oro rosa, oro blanco, acero. Gemas con refracción (material de transmisión) en escritorio y versión simplificada en móvil.
- **Iluminación:** un HDRI de estudio ligero, con licencia libre, compartido por todas las escenas.
- Los tops con formas especiales (lunas, flores, marquesas) que no se puedan hacer con primitivas: extruir un SVG trazado desde la foto. Si tampoco queda bien, esa pieza usa foto 2D y se anota.
- El 3D es una **representación**: en la página de producto la foto real siempre está disponible y se indica "modelo ilustrativo".

### Formato de datos que debe llenar la dueña
`/_insumos/piezas.csv`:

```
nombre, tipo, material, calibre, largo_mm, diametro_mm, top_forma, top_mm, color_gema, precio_mxn, zonas, fotos, stock
```

Genera una plantilla vacía de este CSV con 3 filas de ejemplo.

---

## 7. Animación e interacción

### Principios
- Cada animación comunica algo: jerarquía, continuidad o respuesta. Si no comunica, fuera.
- Duraciones cortas en UI (150–300 ms); las largas se reservan para momentos de marca (hero, transiciones).
- Un solo sistema de easing y tiempos, definido en `lib/motion.ts`.
- Solo se animan `transform` y `opacity`.

### Lista concreta
- **Preloader** breve con la marca (máx. ~1.5 s, y solo en la primera visita).
- **Transiciones entre páginas** (View Transitions API con fallback): la imagen del producto en el catálogo se convierte en la imagen grande de la página de producto.
- **Scroll suave** con Lenis y revelados de texto por línea.
- **Sección anclada** con scroll horizontal en el inicio (los tres paneles de color).
- **Hover en productos:** acercamiento lento de la foto; segunda foto o modelo 3D si existe.
- **Carrito:** panel lateral con entrada escalonada de los ítems; contador que "late" al añadir.
- **Filtros:** reacomodo con Flip.
- **Hotspots de la oreja:** pulso suave; al elegir, zoom de cámara con inercia.

### Accesibilidad del movimiento
Con `prefers-reduced-motion: reduce`: sin scroll suave, sin parallax, sin preloader, transiciones a fundidos simples, 3D estático. El sitio debe verse completo y bien así.

---

## 8. Comercio

### Tienda propia
No hay plataforma de terceros. El catálogo, el inventario, los pedidos, los cupones y el panel son nuestros y viven en este mismo proyecto. Lo único que se delega es el cobro.

**Modelo de datos (Drizzle, PostgreSQL):**

| Tabla | Para qué |
|---|---|
| `productos` | Nombre, handle, tipo de pieza, descripción, zonas compatibles, parámetros del modelo 3D, publicado sí/no |
| `variantes` | Calibre, largo/diámetro, material, color de gema, SKU, precio en centavos MXN, stock |
| `imagenes` | Fotos por producto y por variante, con orden y `alt` |
| `pedidos` | Folio, cliente, entrega (envío o recoger en estudio), totales, estado, referencia del pago |
| `pedido_items` | Variante, cantidad y **precio congelado** al momento de comprar |
| `cupones` | Código, tipo, vigencia, usos máximos |
| `avisos_stock` | Correos que pidieron "avísame" por variante |
| `usuarios_admin` | Acceso al panel |

**Reglas que no se negocian:**
- Los precios y el stock se validan **en el servidor** al crear el pedido. Lo que mande el navegador (precios, totales, descuentos) no se cree.
- El stock se descuenta de forma atómica (una sola sentencia con condición `stock >= cantidad`), para que dos personas no compren la última pieza.
- Un pedido se marca pagado **solo** cuando llega el webhook firmado del procesador, nunca por la redirección del navegador. El webhook es idempotente.
- Los datos de tarjeta nunca tocan nuestro servidor: el formulario de pago es el del procesador (alojado o incrustado por su SDK).
- Compra como invitada por defecto; nada de obligar a crear cuenta.
- Los importes se guardan en centavos (enteros), nunca en decimales flotantes.

### Decisión pendiente: `[PROCESADOR DE PAGOS]`
Opción por defecto: **Mercado Pago** (tarjeta, OXXO, SPEI y meses sin intereses en un solo proveedor). Alternativas: Stripe, Conekta, Openpay.

Antes de conectar pagos, verificar con la dueña y en la documentación vigente:
- Si su categoría de productos es aceptada por el procesador elegido (algunos restringen productos de piercing/modificación corporal).
- Métodos que quiere ofrecer: tarjeta, OXXO, transferencia SPEI, meses sin intereses.
- Paqueterías y zonas de envío. **Recoger en estudio** (Vicente Riva Palacio #25) va desde el día uno.
- Si necesita facturar (CFDI) y cómo.

La capa `lib/commerce/` separa la UI de todo esto: la tienda llama a la interfaz, y detrás hay un adaptador mock (fases 0 a 6) o el adaptador de base de datos (fase 7).

### Funciones de la tienda
- Carrito persistente (panel lateral + página).
- Variantes y stock en tiempo real; "agotado" y "avísame".
- Checkout propio de una sola pantalla: contacto, entrega (envío o recoger en estudio), resumen y pago con el formulario del procesador.
- Página de pedido con folio y estado; el enlace llega por correo.
- Cupones, envío gratis desde cierto monto `[MONTO]`.
- Tarifas de envío simples por zona, editables desde el panel `[TARIFAS]`.
- Producto especial "servicio de colocación" o enlace a citas desde el carrito.
- Correos transaccionales con la identidad de la marca.

### Panel `/admin`
Pensado para que Victoria lo use desde el teléfono, entre clientas.
- Login con sesión segura; rutas protegidas en el servidor. Límite de intentos.
- **Productos:** alta, edición, variantes, fotos (subir desde la cámara), publicar/ocultar.
- **Inventario:** ajuste rápido de stock por variante.
- **Pedidos:** lista por estado (pagado, preparando, enviado, listo para recoger, entregado, cancelado), detalle, cambiar estado, guía de envío.
- **Cupones** y monto de envío gratis.
- Importar `piezas.csv` para la carga inicial.
- Sin animación de marca aquí: rápido y claro.

### Citas
`/citas` lleva a WhatsApp (`https://wa.me/524424998383`) con un mensaje prellenado que incluye la configuración de "Arma tu oreja" o las piezas del carrito. También se indica que reciben sin cita, con dirección y horario. Si más adelante quiere agenda en línea, se integra aquí: `[HERRAMIENTA DE CITAS]`.

---

## 9. Rendimiento, SEO y accesibilidad (no negociables)

- **Core Web Vitals en verde en móvil.** LCP < 2.5 s en 4G. El 3D nunca bloquea el primer render.
- three.js y las escenas se cargan con `dynamic import`, solo cuando entran en pantalla.
- Modelos comprimidos (Draco/Meshopt), texturas KTX2 o WebP, presupuesto por escena: < 1.5 MB.
- Limitar DPR en móvil, pausar el render cuando el canvas no está visible o la pestaña está oculta.
- Detección de capacidad → fallback a imagen/SVG.
- Imágenes con `next/image`, tamaños correctos, AVIF.
- **Móvil primero**: la mayoría del tráfico llegará de Instagram/TikTok desde el teléfono. Todo debe poder hacerse con el pulgar.
- Accesibilidad AA: navegación completa por teclado (incluido el configurador: las zonas son botones reales con nombre), foco visible, contraste, `alt` en todo, el canvas 3D con alternativa textual.
- SEO: metadatos por producto, datos estructurados `Product` y `LocalBusiness`, sitemap, Open Graph con imagen generada por producto.
- Banner de cookies y aviso de privacidad conforme a la ley mexicana (LFPDPPP).

---

## 10. Estructura del proyecto

```
/_insumos              Lo que entrega la dueña (fotos, csv, logo). No se publica.
/app                   Rutas públicas
/app/admin             Panel (protegido)
/app/api               Webhook de pagos, subida de imágenes
/components
  /ui                  Botones, inputs, panel, menú
  /motion              Revelados, transición de página, magnético
  /tres                Canvas, <Pieza/>, <Oreja3D/>, materiales, luces
  /oreja               Configurador (2D, 3D, panel, resumen)
  /tienda              Tarjeta, filtros, galería, carrito
  /admin               Tablas, formularios y subida de fotos del panel
/data                  zonas.ts, materiales.ts
/db                    Esquema Drizzle, migraciones, seed
/lib
  /commerce            Interfaz + adaptador mock + adaptador de base de datos
  /pagos               Cliente del procesador, verificación de webhook
  /correo              Plantillas y envío de correos transaccionales
  auth.ts              Sesión del panel
  motion.ts            Easing y duraciones
  capacidad.ts         Detección de dispositivo / WebGL
/scripts               procesar-fotos, importar-csv
/public/piezas         Assets generados
PENDIENTES.md          Todo lo que falta que decida o entregue la dueña
CREDITOS.md            Licencias de modelos, HDRI, fuentes
```

---

## 11. Fases de trabajo

Trabaja en este orden. Al terminar cada fase: que compile, que no haya errores de tipos ni de lint, y un resumen corto de lo hecho y lo pendiente. No empieces una fase sin cerrar la anterior.

**Fase 0. Base.** Proyecto, tokens de diseño, tipografías, layout, navegación, Lenis, sistema de motion, capa de comercio con mocks (12 productos de ejemplo de distintos tipos).

**Fase 1. Tienda funcional.** Catálogo con filtros, página de producto, carrito. Sin 3D todavía, con fotos. Aquí ya se debe poder "comprar" contra el mock de principio a fin.

**Fase 2. Piezas 3D.** Componente `<Pieza/>` paramétrico con todos los tipos y materiales. Página interna `/lab` que muestre todas las combinaciones para revisarlas. Integrar en producto y en tarjetas.

**Fase 3. Arma tu oreja, nivel A (2D).** Completo y usable en móvil, conectado al carrito.

**Fase 4. Inicio y capa Awwwards.** Hero a sangre, pieza 3D, paneles con scroll horizontal, transiciones de página, preloader.

**Fase 5. Arma tu oreja, nivel B (3D).** Con fallback automático al nivel A.

**Fase 6. Contenido y páginas de estudio**, cuidados, citas, legales.

**Fase 7. Tienda real.** Base de datos y esquema, adaptador de base de datos en `lib/commerce/`, panel `/admin`, checkout con el procesador de pagos y su webhook, correos, importación del CSV, procesamiento de fotos reales. Probar el flujo completo en el modo de pruebas del procesador antes de usar claves reales.

**Fase 8. Pulido.** Rendimiento, accesibilidad, SEO, pruebas en teléfonos reales (iPhone y Android de gama media), movimiento reducido.

---

## 12. Criterios de aceptación

- [ ] Se puede ir de la página de inicio a tener un producto en el carrito en 3 toques o menos.
- [ ] En "Arma tu oreja" se pueden colocar 3 piezas en zonas distintas, ver el total y mandarlas al carrito, todo desde un teléfono.
- [ ] Cambiar la variante de un producto actualiza precio, stock y modelo 3D.
- [ ] Un pedido de prueba recorre todo: carrito, checkout, pago en modo de pruebas, webhook, correo, y aparece en `/admin` con el stock descontado.
- [ ] Manipular precios o totales desde el navegador no cambia lo que se cobra.
- [ ] Desde el teléfono, la dueña puede dar de alta un producto con foto y cambiar el estado de un pedido.
- [ ] Lighthouse móvil: rendimiento ≥ 85, accesibilidad ≥ 95, SEO ≥ 95.
- [ ] Con movimiento reducido y con WebGL desactivado el sitio funciona completo.
- [ ] Todo el configurador se puede usar solo con teclado.
- [ ] No hay ningún texto de relleno, dato de salud inventado ni asset sin licencia en producción.
- [ ] `PENDIENTES.md` está al día.

---

## 13. Reglas para el agente

1. **Pregunta antes de inventar** datos de negocio: nombre, precios, políticas, tiempos de cicatrización, materiales. Usa placeholders visibles (`[PRECIO]`, `[CICATRIZACIÓN]`) y anótalos.
2. **No copies** diseño, textos, fotos ni modelos de otras marcas. Las referencias son para entender el nivel, no para clonar.
3. **Verifica la documentación actual** de cada librería antes de usarla.
4. Commits pequeños y descriptivos, uno por unidad de trabajo.
5. Nada de claves en el repositorio: todo en `.env.local`, con un `.env.example` documentado.
6. Componentes chicos, tipados, sin `any`.
7. Si algo de este brief es inviable o contradictorio, dilo y propón alternativa antes de improvisar.
8. Prioridad cuando haya conflicto: **que se pueda comprar > que cargue rápido > que sea accesible > que se vea espectacular.**

---

## 14. Lo que tiene que entregar la dueña

Copia esto a `PENDIENTES.md` al iniciar:

- [x] Nombre de la marca: Stella Studio
- [ ] Logo en vector (solo hay recorte de pantalla)
- [ ] Colores y tipografías de marca, si ya tiene
- [ ] Fotos de las piezas: fondo liso, buena luz, de frente y de lado, una pieza por foto. Igual que su serie de tops rosas (fondo salvia, pinzas negras), cuidando que las pinzas no tapen la pieza
- [ ] Fotos de aros y clickers: no hay ninguna, y sin ellas el daith queda fuera del configurador
- [ ] `piezas.csv` lleno con medidas y precios
- [ ] Originales de las fotos de orejas terminadas (hay capturas de Instagram para maquetar) y permiso de las clientas
- [ ] Fotos de ella y del estudio
- [ ] Texto corto sobre ella: formación, certificaciones, años de experiencia
- [ ] Protocolo de bioseguridad (materiales ya conocidos: acero quirúrgico, titanio ASTM F136, aguja americana)
- [ ] Tabla de zonas: qué piezas y calibres usa en cada una, y tiempos de cicatrización
- [ ] Indicaciones de cuidados posteriores
- [ ] Procesador de pagos y métodos que quiere ofrecer; datos fiscales si va a facturar
- [ ] Envíos: paqueterías, costos, zonas (recoger en estudio ya está definido)
- [ ] Políticas de cambios y devoluciones (por higiene, la joyería usada normalmente no se devuelve)
- [x] WhatsApp, Instagram, dirección y horario (sección 0; confirmar que siguen vigentes)
- [ ] Qué entra a la tienda en línea: solo joyería de piercing, o también collares, maquillaje y concept store
- [ ] Dominio
