# Plan de remodelación del portfolio de Sergi Sirvent

## Objetivo y alcance
- Convertir el sitio en un portfolio de programación de videojuegos y software con personalidad de menú de selección de juego.
- Combinar índice tipográfico protagonista, escenario visual del proyecto seleccionado, galería navegable y fichas técnicas completas.
- La interfaz pública continúa en inglés; este documento de implementación está en español.
- Mantener el sitio estático dentro de `docs/`, sus URL, contenido real, documentos y medios. Sin migración de framework, dependencias pesadas ni despliegue.
- El acabado debe abarcar todas las pantallas, estados interactivos y tamaños; no limitarse a cambiar colores de la portada.
- Astra define este plan; Luna implementa. Conservar tokens mediante lecturas dirigidas, componentes compartidos y comprobaciones agrupadas.

## Inventario y contratos que deben conservarse
- `database.home.items`: `id`, `title`, `language`, `image`, `filter`. Hay 21 filas y 20 identificadores únicos; Jetpac aparece dos veces.
- `database.works`: `id`, `head.title`, `head.description`, `body.image`, `body.title`, `body.technology`, `body.content`, `body.contribution`, `body.links`, `sections`.
- Las secciones contienen `title`, `paragraphs`, `image`; las portadas viven en `assets/img/` y sus imágenes técnicas en `assets/gif/`, incluso cuando son PNG/JPEG.
- Conservar todas las variantes de enlaces presentes: vídeo de YouTube y sus etiquetas, descarga, juego y demostración; renderizar solo las disponibles.
- No reescribir masivamente `database.js`: contiene cambios del usuario. Crear una capa de adaptación de lectura para catálogo, categorías y presentación.
- Deduplicar Jetpac por ID únicamente al mostrarlo; normalizar `protoype` a `prototype` en esa capa, preservando el origen.
- Orden inicial determinista: el orden existente del catálogo, empezando por Mentat Engine. No fabricar un ranking editorial.
- El usuario confirma que Nohmen usa **Unreal Engine · C++**. Corregir la ficha que indicaba Unity y mantener esa tecnología coherente en todas las vistas, conservando New Rites Games como crédito cuando corresponda.
- Preservar los cambios existentes de `style.css` y `components/work.js`, y todos los medios nuevos de Nohmen y CAU Counter.
- Preservar `docs/works/work_3000.md` y cualquier material adicional; no eliminar archivos por parecer antiguos.
- Contacto real: `sergisise@gmail.com`, `(+ 34) 618 89 39 72`, POST a `https://formspree.io/f/xzbqjewp`.
- CV existente: `pdf/CV-2024-ENG.pdf`. Conservar enlaces reales de LinkedIn, GitHub, Itch.io y documentos específicos de proyectos.

## Dirección visual concreta
- Fondo casi negro `#090a0c`; superficies `#121317` y `#1b1d22`; texto marfil `#f3f0e9`; secundario `#b4b6bd`; acento rojo `#ef3e42`.
- Usar rojo para selección, líneas guía y acciones; botones principales rojos con texto oscuro de contraste suficiente. No cubrir toda la página de rojo.
- Tipografía expresiva, robusta y condensada para títulos; sans legible para párrafos; mono solo en índices y pequeñas etiquetas técnicas.
- Priorizar fuentes locales/disponibles y fallbacks sólidos; corregir la URL de Google Fonts mal formada sin añadir una cadena de dependencias.
- Títulos fluidos con `clamp`, párrafos de 60–72 caracteres por línea, interlineado de 1.55 y ancho máximo aproximado de 1440 px.
- Lenguaje gráfico: números de catálogo, bordes finos, marcas de selección y recortes discretos; evitar paneles idénticos para todo.
- Medio del proyecto como protagonista visual, con degradado negro para legibilidad. No inventar renders ni usar imágenes genéricas.
- Espaciado generoso y jerarquía clara: identidad, nombre del proyecto, qué es, tecnología/contribución, acción para abrir su ficha.

## Sistema compartido
- Añadir estilos nuevos bajo `.portfolio-site` y clases propias, preferiblemente en `assets/css/redesign.css` cargado al final.
- Evitar selectores globales que rompan Bootstrap, páginas antiguas o el ejercicio de inglés; mantener estilos anteriores mientras sean necesarios.
- Modernizar `components/navbar.js` y `footer.js`: marca, Projects, About, Contact, CV y enlaces sociales con nombres accesibles.
- Resolver rutas desde un atributo/base explícito: páginas raíz usan `./`; `works/work_*.html` usan `../`. No asumir hospedaje en la raíz del dominio.
- Menú móvil con botón semántico, `aria-expanded`, cierre con Escape y foco visible; navegación disponible sin hover.
- Incluir enlace para saltar al contenido; un `main` por documento; `aria-current` para página activa; encabezados jerárquicos.
- Sustituir pies y cabeceras copiados por componentes comunes en todas las páginas del portfolio.
- Evitar inicializaciones dobles: revisar `main.js`, `mobile-menu.js` y los listeners de Isotope/AOS antes de conectar el nuevo catálogo.
- Usar JavaScript nativo y CSS Grid para la nueva experiencia. Mantener bibliotecas antiguas solo donde otra página siga necesitándolas.

## Portada: `index.html`
- Encabezado breve con Sergi Sirvent y “Game & Software Developer”; acceso directo a proyectos, perfil y contacto.
- Primer bloque como menú de selección: índice tipográfico a la izquierda, gran escenario visual a la derecha en escritorio.
- Cada entrada muestra número, título completo y tecnología resumida; todos los nombres tienen el mismo tratamiento y son localizables mediante scroll normal.
- La selección cambia portada, resumen y acceso a ficha; mostrar marcador seleccionado, posición y controles anterior/siguiente sin avance automático.
- Separar la acción de seleccionar de la de abrir: botón de vista previa más enlace de proyecto real, o controles equivalentes sin doble clic obligatorio.
- Hover/foco puede previsualizar, pero no debe mover el foco ni impedir abrir un enlace con teclado, menú contextual o nueva pestaña.
- En móvil, escenario compacto seguido del índice; mantener acceso temprano a nombres y acciones. No imponer un bloque vacío de 100vh.
- Segunda sección de galería con miniaturas, títulos persistentes y categorías. No esconder información esencial bajo una capa hover.
- Filtros semánticos para All, Main projects, Games, Prototypes e In progress según datos reales; no mostrar categorías vacías.
- Sincronizar índice y galería con la misma colección; al filtrar, seleccionar el primer resultado válido y anunciar el número de resultados.
- Conservar el estado del catálogo al volver desde una ficha cuando sea razonable; nunca sustituir enlaces por navegación exclusiva de JavaScript.

## Catálogo: `works.html`
- Sustituir contenido de plantilla ajeno por el catálogo real completo con la misma galería y filtros de la portada.
- Incluir acceso a Lasered Toad y Sudoku solver mediante sus URL heredadas, sin inventar datos faltantes ni omitirlos por no estar en la base.
- Ofrecer acceso visible desde navegación o portada; título “Projects” y descripción verdadera del trabajo mostrado.

## Fichas: `work.html?id=...`
- Actualizar `components/work.js` conservando todo el contenido y enlazado del proyecto.
- Cabecera con vuelta al catálogo, título grande, descripción, tecnología verificada y portada con proporción adecuada.
- Acciones primarias cerca del inicio: demo/vídeo, jugar, descarga o documento según disponibilidad; textos fieles al destino.
- Mostrar pronto `body.contribution` como “My contribution” cuando existe; distinguir trabajo personal del resultado del equipo.
- Renderizar `body.content` completo como visión general. No transformar afirmaciones de equipo en logros individuales.
- Secciones técnicas como capítulos numerados con texto y evidencia visual; en escritorio alternar composición solo cuando mejora la lectura.
- Índice de capítulos enlazado por anclas estables para fichas largas; conservar `#detailedWork` y `#videoYoutubeSM` como destinos compatibles.
- No forzar capítulos de retos/resultados si faltan pruebas; presentar los sistemas y decisiones realmente descritos.
- Pantalla clara para ID ausente/desconocido, con vuelta al catálogo; nunca renderizar `undefined` ni dejar una página vacía.
- Evitar fallos de `connectedCallback` cuando aún no existe el atributo `work`; renderizar tras disponer de datos válidos.
- Final con anterior/siguiente del catálogo y enlace a todos los proyectos; sin recomendación arbitraria de Nohmen.
- Título de documento y descripción específicos. Vídeo responsivo y cargado a petición o de forma diferida.

## Otras pantallas y compatibilidad
- `about.html`: retrato, presentación, formación, habilidades, idiomas, hobbies y CV conservados, con nueva composición editorial.
- Habilidades legibles sin tarjetas que obliguen a girar para conocer el contenido; no añadir niveles, porcentajes o experiencia no documentados.
- No actualizar fechas o situación académica por inferencia; mantener el relato existente sin inventar que terminó los estudios.
- `contact.html`: composición clara con correo/teléfono accionables, enlaces profesionales y formulario accesible.
- Corregir asociaciones `label`/`id`, conservar `name="email"`, `name="message"`, `method="POST"` y endpoint. No enviar mensajes durante las pruebas.
- `services.html`: sustituir servicios/testimonios genéricos por una página veraz de áreas de trabajo y enlaces a proyectos/perfil.
- Las nueve páginas `works/work_Asteroids.html`, `work_CG.html`, `work_IT.html`, `work_Jetpac.html`, `work_LT.html`, `work_MC.html`, `work_SM.html`, `work_Sudoku.html`, `work_TLOA.html` siguen accesibles.
- Aplicarles cabecera, pie y estilo coherente conservando texto, medios, anclas y enlaces únicos; no redirigirlas sin comprobar equivalencia íntegra.
- Lasered Toad conserva Steam Workshop y `pdf/LDD_LaseredToad.pdf`; Sudoku conserva explicación WFC y descarga propia.
- `testIngles.html`: solo refresco ligero de colores/cabecera y enlace de vuelta; no sustituir sus funciones, preguntas, modos o almacenamiento.

## Movimiento y carga de medios
- Animaciones de interfaz breves de 150–250 ms: cambio de selección, subrayado, entrada discreta. Nada de scroll secuestrado, cursor obligatorio o sonido automático.
- Incluir animación real de gameplay/sistemas usando medios propios; no reemplazarla con efectos decorativos como único movimiento.
- Para el escenario, preparar un póster estático local de un medio animado real y cargar su animación solo al seleccionarlo/reproducirlo.
- Si hay conversor instalado, generar derivados ligeros de medios locales sin borrar originales; si no, usar GIF a petición con póster estático.
- Un GIF no se pausa de verdad con CSS: detenerlo sustituyendo su `src` por un póster y restaurarlo al pulsar reproducir.
- Limitar a una previsualización animada activa; desactivarla al salir de pantalla o cambiar de proyecto. No descargar todos los GIF al inicio.
- `prefers-reduced-motion` y, cuando exista, ahorro de datos: póster inicial sin autoplay ni transiciones amplias; reproducción voluntaria disponible.
- Secciones profundas con dimensiones/aspect ratio reservado, `loading="lazy"`, `decoding="async"`, texto alternativo específico y carga de animación a petición.
- No precargar vídeos de YouTube ni insertar todos sus reproductores en la portada; un enlace o fachada evita transferencias innecesarias.

## Ejecución por etapas y criterios de aceptación
1. **Inventario:** registrar rutas, IDs, textos, enlaces y medios actuales; revisar el diff previo. Éxito: ninguna modificación del usuario se pierde.
2. **Base visual:** implementar CSS acotado, navegación y pie. Éxito: aspecto negro/rojo coherente, enlaces correctos también desde rutas anidadas.
3. **Catálogo y portada:** adaptador compartido, índice, escenario, galería y filtros. Éxito: 20 IDs únicos más proyectos heredados accesibles; selección y apertura funcionan con ratón, teclado y tacto.
4. **Fichas:** nueva jerarquía, contribuciones, capítulos y medios. Éxito: todos los IDs válidos muestran íntegramente sus datos; los inválidos tienen recuperación clara.
5. **Cobertura:** actualizar About, Contact, Works, Services y las nueve fichas heredadas; refrescar mínimamente inglés. Éxito: ninguna pantalla queda con contenido de plantilla ajeno o navegación rota.
6. **Revisión final:** servir estáticamente en local y revisar portada, ficha extensa, CAU, Nohmen, legado, perfil, contacto e inglés a 360, 768 y 1440 px.
- Comprobar que a 360 px no hay desbordamiento horizontal, texto cortado, controles solapados ni títulos ocultos; objetivos táctiles de al menos 44 × 44 px.
- Recorrer Tab/Shift+Tab/Enter/Escape; comprobar foco visible, selección comunicada, formulario etiquetado y contraste de texto/acciones.
- Verificar en red que portada inactiva no descarga todos los GIF; probar reproducción/pausa, cambio de selección y movimiento reducido.
- Revisar consola y enlaces/archivos locales, incluidos CV, Steam, descargas, proyectos y rutas anidadas; no enviar formularios reales.
- Comprobar filtros, vuelta atrás, ID ausente/inválido y que una ficha sin contribuciones o secciones no muestra espacios ni etiquetas vacías.
- Probar los modos y controles existentes de `testIngles.html`; no basta con que cargue su cabecera.
- Entregar resumen del resultado, verificaciones realizadas y limitaciones concretas. No desplegar ni incorporar cambios a Git sin instrucción.

## Referencias de criterio ya verificadas
- Hugo Peters, https://hugo.fyi/projects/bolt-storm: contribuciones específicas y medios como evidencia de trabajo técnico.
- Tom Looman, https://www.tomlooman.com/unreal-engine-sample-game-action-roguelike/: claridad al explicar sistemas y decisiones.
- Alan Zucconi: movimiento que ayuda a comprender el funcionamiento, aplicado a las demostraciones existentes.
- Bruno Simon: personalidad selectiva; recorrido profesional directo sin obligar a jugar para acceder a proyectos.
- Epic, https://www.epicgames.com/site/earlycareers/career-paths?lang=en: rol claro, mejores pruebas visibles y pocos clics para evaluarlas.
