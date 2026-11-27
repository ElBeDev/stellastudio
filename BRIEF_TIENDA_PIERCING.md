# Brief: Stella Studio, tienda en línea + estudio de piercing (nivel Awwwards)

> Documento para el agente de código. Léelo completo antes de escribir una línea.
> Todo lo que está entre `[CORCHETES]` es un dato que la dueña todavía no ha dado: usa un placeholder claro y anótalo en la sección 14, no lo inventes.
> **La tienda es propia**: catálogo, inventario, pedidos y panel de administración son nuestros. No se usa Shopify ni ninguna plataforma de tienda de terceros (ver sección 8).
> **Este archivo es el registro único del proyecto.** Lo que se decide, se construye o se mueve en la infraestructura se anota aquí (sección 15) en el mismo cambio.

**Estado al 27 de noviembre de 2026:** hay una maqueta estática del inicio, en vivo en [stellastudio.cloud](https://stellastudio.cloud), con la dirección de arte ya aprobada y el configurador "Arma tu oreja" funcionando con piezas reales. Todavía no existe el proyecto Next.js ni nada de la tienda real (catálogo, checkout, pagos, panel). El detalle está en la sección 15.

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
| Dominio | `stellastudio.cloud` (registrado en Hostinger, ya apunta a Vercel; ver 15.2) |
| Redes | Instagram [@stellastudio.sjr](https://www.instagram.com/stellastudio.sjr/) · Facebook [Stella Studio SJR](https://www.facebook.com/Stellastudiosjr/) |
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

Las fotos capturadas están en `/_insumos/instagram` (21 orejas terminadas, 5 de piezas, logo; 628 px de ancho) y `/_insumos/facebook` (9 tops con gema rosa, todos con el mismo fondo y encuadre; 1092 px). Sirven para maquetar, **no para producción**. Para producción se necesitan los originales y el permiso de las clientas que aparecen. `/_insumos` no está en el repositorio (ver 15.2).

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
| Deploy | Vercel | Proyecto `stellastudio`, dominio `stellastudio.cloud`. Cada push a `main` despliega (ver 15.2) |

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
4. **Pasos** en tres paneles de color: "*elige la* ZONA, *elige la* JOYA, *estrena* PIERCING." En escritorio, scroll horizontal anclado; en teléfono, tres pantallas completas que se enciman al deslizar.
5. **Arma tu oreja**, el configurador completo, no un teaser.
6. **La joyería:** retícula de piezas con nombre, precio y añadir al carrito.
7. **Frase de Victoria** en grande.
8. **Portafolio:** mosaico de orejas terminadas con botón flotante a Instagram.
9. **Cierre:** "¿LISTA *para tu* SIGUIENTE PIERCING?", la línea "Con cita o sin cita. Cae a chismear." y botón de cita. Dirección, horario y contacto en el pie.

Flotando en todo momento: MENÚ, cita y carrito. En teléfono la cita baja a la esquina inferior derecha, al alcance del pulgar.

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
3. Al tocar una zona se abre un panel con el nombre de la perforación, tiempo aproximado de cicatrización, y las **piezas compatibles** de la tienda. En el nivel B (3D) además la cámara se acerca; en el nivel A no hay acercamiento, porque las etiquetas se salen del encuadre.
4. Al elegir una pieza, aparece colocada en la oreja. Se pueden poner varias en distintas zonas.
5. Resumen fijo: lista de piezas, total en MXN, y dos botones: **"Añadir al carrito"** y **"Agendar este diseño"**.
6. La configuración se guarda en la URL para compartirla (`?c=...`) y se puede descargar como imagen.

La maqueta tiene hoy 8 zonas (flat, hélix, mid hélix, upper lobe, 2.º lóbulo, tragus, conch, lóbulo). Daith está fuera hasta tener fotos de aros; las demás de la lista se agregan cuando Victoria confirme cuáles hace. El punto 6 (guardar en la URL y descargar como imagen) sigue pendiente.

El configurador cubre la oreja. Nostril, labio y ombligo, que ella también perfora, entran a la tienda por el filtro de zona del cuerpo, sin configurador.

### Implementación en dos niveles

**Nivel A (obligatorio, primero): oreja 2D en SVG.**
- Ilustración propia en SVG, estilo lineal fino, con un tono de piel plano y sombra suave en la concha.
- **Las piezas son las reales**, recortadas de sus fotos de producto (PNG/WebP transparente), nunca íconos ni formas genéricas. Se colocan con posición, rotación y escala definidas por zona, y con una sombra ligera para que asienten sobre la oreja.
- Cada zona tiene un punto de plumón y una **etiqueta con flecha a mano** (como las de sus publicaciones). La etiqueta es el botón accesible; debajo muestra la pieza puesta.
- A un lado, la **charola**: las piezas recortadas en retícula, con nombre y precio.
- Se arma en los dos sentidos: zona y luego joya (se atenúan las que no le van), o joya y luego zona (se encienden las zonas compatibles).
- Arranca con un diseño de ejemplo ya puesto, para que no se vea vacío.
- **En teléfono** la oreja se queda fija arriba mientras se recorre la charola, para ver la pieza caer en su lugar; al tocar una zona, la página sube sola hasta dejar la oreja arriba y la charola a la vista.
- Un solo catálogo alimenta la charola, la tienda y el carrito.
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
- **Trazo a mano:** el óvalo de cada botón se vuelve a trazar al pasar el cursor; la pieza elegida se encierra a pluma.
- **Puntos de la oreja:** pulsan solo las zonas compatibles con la pieza elegida. Zoom de cámara con inercia únicamente en el nivel B (3D).
- **Piezas:** al colocarse, entran girando y encogiéndose hasta su lugar.
- En pantallas táctiles no hay estados de hover (se quedan pegados tras el toque); la respuesta es al presionar.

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

### En teléfono (decidido y probado en la maqueta)
- Titulares a ~12.6vw, con cortes de línea propios: los pares que no deben separarse van con espacio duro ("NUNCA ES", "EAR STYLING", "que tanto").
- Pasos: tres pantallas completas con `position: sticky` que se enciman.
- Configurador: oreja fija arriba (máx. 38 % del alto de pantalla), charola de 3 columnas debajo.
- Botón de cita fijo abajo a la derecha. MENÚ y carrito arriba.
- Áreas de toque de 44 px como mínimo. Márgenes seguros de iOS (`env(safe-area-inset-*)`).
- Tienda en 2 columnas, portafolio en 3.

### Al compartir el enlace
- Título: "Stella Studio · Body piercing y joyería". Descripción: "Arma ese ear styling que tanto quieres. Piercing con aguja americana y joyería de titanio en San Juan del Río."
- Miniatura `og.jpg` de 1200×630 (logo blanco sobre el hero cereza), menos de 100 KB para que WhatsApp la muestre.
- Ícono de pestaña: la "S" del logo en blanco sobre círculo cereza. Ícono al guardar en el teléfono: logo negro sobre papel.
- Mientras los precios sean de ejemplo, la página lleva `noindex`: se puede compartir, pero no sale en buscadores. Quitarlo al publicar el catálogo real.

---

## 10. Estructura del proyecto

```
/_insumos              Lo que entrega la dueña (fotos, csv, logo). No se publica.
/app                   Rutas públicas
/app/admin             Panel (protegido)
/app/api               Webhook de pagos, subida de imágenes
/components
  /ui                  Botones, inputs, panel, menú
  /ui/trazo            Óvalos de pluma, puntos de plumón y flechas a mano
  /motion              Revelados, transición de página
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

Esa es la estructura objetivo del proyecto Next.js. Lo que hay hoy en el repositorio es otra cosa, más chica, y está descrito en 15.3.

---

## 11. Fases de trabajo

Trabaja en este orden. Al terminar cada fase: que compile, que no haya errores de tipos ni de lint, y un resumen corto de lo hecho y lo pendiente. No empieces una fase sin cerrar la anterior.

**Fase previa. Maqueta estática del inicio. (Hecha, 27 nov 2026.)** Sirvió para decidir la dirección de arte, el configurador con piezas reales, el trazo a mano y el comportamiento en teléfono. Vive en `preview/` y es la referencia visual y de comportamiento para las fases 3 y 4: se porta, no se rediseña. Ver sección 15.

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
9. **Mantén este archivo al día.** Cada decisión, cambio de infraestructura o cosa que se descarta se anota en la sección 15 en el mismo commit. Si lo que construyes contradice lo que dice aquí, corrige el brief.
10. Antes de proponer diseño, revisa la sección 3 y su lista de "Evita". Si algo se ve a plantilla, no pasa.

---

## 14. Lo que tiene que entregar la dueña

Por ahora los pendientes viven aquí. Al arrancar la fase 0 se copian a `PENDIENTES.md`.

- [ ] **Elegir el color de marca:** cereza, fucsia o ciruela (se comparan en la barrita de la maqueta)
- [ ] Confirmar que se pueden usar en el sitio las fotos de clientas que hoy salen en la maqueta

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
- [x] Dominio: `stellastudio.cloud`, ya conectado

---

## 15. Registro: lo hecho hasta hoy

Última actualización: 27 de noviembre de 2026.

### 15.1 Qué existe

Una **maqueta estática del inicio** (HTML, CSS y JavaScript sin framework ni build; three.js desde CDN). No es el proyecto Next.js de la fase 0: es la referencia que ese proyecto tiene que portar.

| | |
|---|---|
| En vivo | https://stellastudio.cloud |
| Vista en marco de teléfono | https://stellastudio.cloud/movil.html |
| Repositorio | https://github.com/ElBeDev/stellastudio (rama `main`) |
| Alterno de Vercel | https://stellastudio.vercel.app |

### 15.2 Infraestructura

**Repositorio.** Público. `_insumos/` está en `.gitignore`: son 37 MB de capturas crudas con orejas de clientas y no deben subirse. Solo existen en la máquina de desarrollo, así que hay que respaldarlas aparte. Las imágenes que la maqueta necesita sí van en `preview/img/`.

**Vercel.** Proyecto `stellastudio`, conectado al repositorio: cada push a `main` despliega solo. `vercel.json` hace que sirva únicamente `preview/`, sin build ni instalación; el brief, los scripts y lo demás no quedan expuestos en el sitio.

**Dominio.** `stellastudio.cloud`, registrado en Hostinger y con los DNS de Hostinger (`hermes.dns-parking.com`, `artemis.dns-parking.com`). Registros puestos el 27 de noviembre de 2026, en lugar de los dos de parking que traía:

| Tipo | Nombre | Valor | TTL |
|---|---|---|---|
| A | `@` | `216.198.79.1` y `64.29.17.1` | 300 |
| CNAME | `www` | `b5ad354d53fe7e4b.vercel-dns-017.com.` | 300 |

No hay registros de correo. Si se agrega correo con el dominio, van aparte y sin tocar estos dos.

- **Dominio principal:** `stellastudio.cloud`. `www` redirige ahí (308) y HTTP redirige a HTTPS.
- **Certificados:** los emite y renueva Vercel. No se usa certbot ni nada manual.

**Cómo trabajar.**

```
cd preview && python3 -m http.server 4173      # ver en http://localhost:4173
git push                                       # publica en stellastudio.cloud
vercel domains inspect stellastudio.cloud      # estado del dominio
```

### 15.3 Archivos

```
BRIEF_TIENDA_PIERCING.md   Este documento
vercel.json                Vercel sirve solo preview/
.gitignore                 Deja fuera _insumos/, .env y demás
preview/
  index.html               El inicio, con metadatos para compartir
  styles.css               Tokens, secciones y bloque de teléfono al final
  app.js                   Catálogo, trazo a mano, carrito, pasos, tienda, configurador
  hero3d.js                La estrella 3D (three.js, geometría por código, sin modelos ni HDRI externos)
  movil.html               El inicio dentro de un marco de 390 px, para enseñarlo en escritorio
  og.jpg                   Miniatura al compartir
  favicon.png, apple-touch-icon.png
  img/
    fb-*.webp              Fotos de producto (fondo salvia, pinzas)
    c-*.webp               Las mismas piezas recortadas, con transparencia
    oreja-*.webp           Orejas terminadas para portafolio y pasos
    pieza-*.webp           Fotos sueltas de Instagram (hoy sin usar en la página)
    hero.webp              Foto del hero
    logo-blanco.png, logo-negro.png
scripts/recortar-piezas/   mascara.swift (Vision de macOS) + recorta.py (Pillow) + LEEME.md
_insumos/                  Capturas crudas y recortes maestros. Fuera del repositorio
```

Dentro de `app.js`, lo que hay que saber para portarlo:

| Pieza | Qué es | A dónde va en el proyecto real |
|---|---|---|
| `JOYAS` | Catálogo único (nombre, precio, foto, tamaño en la oreja) | `lib/commerce/` (mock) |
| `ZONAS` | Ancla, lado y altura de etiqueta, giro, factor de tamaño y piezas compatibles por zona | `data/zonas.ts` |
| `suave`, `enPildora`, `encierra`, `flecha` | Generadores del trazo a mano | `components/ui/trazo` |
| `tocaZona`, `tocaJoya`, `pintaPuestas`, `pintaEstado`, `pintaResumen` | Lógica del configurador | `components/oreja` + store de Zustand |
| `alCarrito`, `pintaCart` | Carrito en memoria | store de Zustand con persistencia |
| `mide`, `mueve` | Scroll horizontal anclado de los pasos | `components/motion` |

### 15.4 Qué hace y qué no

**Hace:**
- Las nueve secciones del inicio (sección 4), en escritorio y teléfono.
- Configurador: 8 zonas, 9 piezas reales, oreja izquierda y derecha, los dos sentidos de armado, resumen con total, mandar todo al carrito, y enlace de WhatsApp con el diseño escrito.
- Carrito lateral: añadir desde la tienda o desde el configurador, quitar, subtotal.
- Menú a pantalla completa. Cambio de color de marca en vivo (barrita de la maqueta).
- Movimiento reducido: sin preloader, sin anclaje horizontal, sin animaciones.
- Accesibilidad básica: zonas y piezas son botones con nombre, menú y carrito atrapan el foco y cierran con Escape, el 3D tiene texto alternativo y póster si no hay WebGL.

**No hace todavía:**
- Es solo el inicio: no hay catálogo con filtros, página de producto, estudio, cuidados ni legales.
- El carrito no persiste al recargar y "Ir a pagar" está deshabilitado. No hay checkout, pagos, correos ni panel.
- El diseño de la oreja no se guarda en la URL ni se descarga como imagen.
- Sin daith (faltan fotos de aros). Sin oreja 3D (nivel B).
- Nombres de producto, precios y compatibilidad por zona son **de ejemplo**. Cicatrización y calibres no aparecen porque no hay datos confirmados.
- Sin banner de cookies ni aviso de privacidad.

### 15.5 Decisiones tomadas

Todas del 27 de noviembre de 2026.

| # | Decisión | Por qué |
|---|---|---|
| 1 | Tienda propia, sin Shopify | Lo pidió el desarrollador: catálogo, pedidos y panel son nuestros |
| 2 | Se descartó la primera maqueta (negro, crema, dorado, etiquetas monoespaciadas) | Se veía genérica, de plantilla, y el negro apagaba todo |
| 3 | Dirección de arte nueva con verostudio.com como referencia de presentación | Fondo claro con color a sangre, serif con MAYÚSCULAS y cursivas, mucho aire |
| 4 | Color de marca propuesto: cereza `#8f1537` | Sale de sus promos. Falta que lo confirme la dueña |
| 5 | "Curación" fuera del vocabulario; se dice "ear styling" o "diseño" | En español se entiende como sanar una herida |
| 6 | El configurador usa las piezas reales recortadas, no íconos | Las formas dibujadas se veían genéricas |
| 7 | Sin acercamiento al elegir zona (nivel A) | Con las etiquetas alrededor se salía del encuadre |
| 8 | Daith fuera por ahora | No hay fotos de aros ni clickers |
| 9 | Trazo a mano en botones, puntos y flechas | Rectángulos y rombos se veían a IA; el trazo sale de cómo ella anota sus fotos |
| 10 | El destello del logo no se usa como ícono de interfaz | Hoy se lee como "función de IA" |
| 11 | Sin cursor personalizado ni botones magnéticos | La referencia no los usa y se sentían de plantilla |
| 12 | Dominio principal sin `www` | Más corto para compartir; `www` redirige |
| 13 | `noindex` mientras haya precios de ejemplo | Para compartir el enlace sin que Google publique precios falsos |
| 14 | `_insumos/` fuera del repositorio | El repositorio es público y son fotos de clientas |
| 15 | En teléfono: oreja fija, pasos encimados, cita abajo a la derecha | Que todo se pueda hacer con el pulgar y viendo la oreja |

### 15.6 Cómo se probó y qué falta probar

- **Escritorio:** en Chrome, recorriendo cada sección y usando configurador, carrito y menú.
- **Teléfono:** con navegador emulado y táctil a 390×844, y también a 320 y 430 px de ancho. Sin desbordes ni errores de consola.
- **Dominio:** registros nuevos propagados en los 28 puntos de prueba de Hostinger; el sitio responde con certificado válido.
- **Etiquetas para compartir:** se leen bien pidiendo la página como la pide el lector de Facebook y WhatsApp.

Falta:
- Probar en teléfonos reales (iPhone y un Android de gama media): que la oreja fija no apriete con la barra de Safari visible y que la estrella 3D corra fluida.
- Ver la miniatura dentro de un chat real de WhatsApp.
- Lighthouse. No se ha corrido.
- Lector de pantalla y recorrido completo solo con teclado.

### 15.7 Lo que sigue

1. **De la dueña** (sección 14): elegir color, confirmar el uso de fotos de clientas, decir qué entra a la tienda, mandar fotos de aros.
2. **Nuestro:** decidir si el repositorio pasa a privado. Respaldar `_insumos/`.
3. **Fase 0:** crear el proyecto Next.js y portar la maqueta según la tabla de 15.3. El `vercel.json` actual se quita en ese momento, porque Vercel detecta Next.js solo.

