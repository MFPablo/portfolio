# Enfoques de Diseño Alternativos — Portfolio Pablo Manfredi

Estos enfoques fueron descartados en la primera iteración a favor de "Cyber Noir" (Enfoque C), pero están listos para ser implementados como iteraciones futuras o variantes del sitio.

## Contexto Común

- **Stack**: Next.js, deploy en Vercel
- **Idiomas**: ES/EN con toggle
- **Secciones**: Hero (con terminal 3D interactivo), Servicios, Tech Stack, Portfolio, Contacto + descarga CV
- **Elemento central**: Terminal/consola 3D interactiva flotante que muestra comandos ejecutándose (tests, deploys, logs), rotable e interactiva con hover
- **Sin sección de educación** — la página es 100% tecnología
- **Portfolio projects**: giulianacovello.com.ar, tedi.com.ar, movethechain.com, fahse3.com.ar, mindora.com.ar, magallanesgd.vercel.app

---

## Enfoque A: "Glitch Terminal"

### Concepto
Estética de terminal corrupta — todo se siente como si el sitio estuviera al borde de romperse pero funciona perfecto.

### Paleta de Colores
- **Fondo**: Negro profundo (#000000 / #0a0a0a)
- **Primario**: Verde neón Matrix (#00ff41)
- **Acento**: Magenta (#ff00ff) para flashes y glitches
- **Texto**: Verde claro para body, blanco para highlights

### Tipografía
- Tipografía variable que se distorsiona con scroll y movimiento del mouse
- Monospace como base (Fira Code / JetBrains Mono)
- Efectos de distorsión CSS en headings

### Animaciones y Efectos
- **Glitch effects**: Scanlines, chromatic aberration, texto que se "rompe" y recompone
- **Transiciones entre secciones**: Efecto de interferencia/estática de TV
- **Textos**: Aparecen como si se escribieran en terminal con micro-glitches aleatorios
- **Cursor custom**: Animado, estilo terminal parpadeante
- **Scroll**: Secciones que "cargan" como procesos de terminal

### Terminal 3D
El terminal central tiene glitch effects propios — scanlines que recorren la pantalla, momentos de chromatic aberration, texto que parpadea. Se siente como un monitor CRT viejo pero en 3D moderno.

### Personalidad
Hacker underground, cyberpunk. Raro, inquietante, memorable. Puede ser demasiado nicho para clientes corporate — ideal si el target es startups tech o proyectos indie.

---

## Enfoque B: "Brutalist Tech"

### Concepto
Diseño brutalista web — rompe todas las reglas de diseño convencional a propósito. La "fealdad" controlada es el statement.

### Paleta de Colores
- **Fondo**: Negro (#000000)
- **Primario**: Blanco crudo (#ffffff)
- **Acento**: Un solo color eléctrico a elegir — cyan (#00ffff) o rojo (#ff0000)
- **Sin gradientes** — colores planos y duros

### Tipografía
- **Gigante y desproporcionada** — headings que rompen los márgenes del viewport
- **Uppercase con tracking extremo** en títulos
- **Mix**: Una display ultra-bold (tipo Anton/Oswald Black) + monospace para detalles
- Sin suavizado — todo angular y duro

### Layout
- **Grids rotos a propósito** — elementos que se superponen, columnas desiguales
- **Asimetría total** — nada centrado, bloques de texto en posiciones inesperadas
- **Sin border-radius en nada** — todo cuadrado, bordes duros
- **Bordes gruesos** (2-4px) en elementos clave

### Animaciones y Efectos
- **Scroll animations agresivas**: Elementos que entran desde ángulos inesperados (rotados, desde fuera del viewport)
- **Hover effects bruscos**: Cambios de color instantáneos, sin ease
- **Texto que se mueve**: Marquees, textos que rotan, elementos que cambian de tamaño con scroll
- **Sin transiciones suaves** — todo es abrupto e intencional

### Terminal 3D
Contraste limpio en medio del caos visual — el terminal es el único elemento "ordenado", como un oasis de lógica rodeado de brutalismo. Esto crea tensión visual interesante.

### Personalidad
Provocador, statement fuerte, anti-diseño como diseño. Puede polarizar — algunos clientes lo van a amar, otros lo van a odiar. Ideal para posicionarse como alguien que piensa diferente.

---

## Notas de Implementación

- Ambos enfoques usan la misma estructura de Next.js y las mismas secciones que el enfoque C (Cyber Noir)
- El terminal 3D es el mismo componente base, solo cambia el styling y los efectos aplicados
- Las animaciones pueden implementarse con Framer Motion + CSS custom
- El contenido (textos, portfolio items, datos de contacto) es compartido entre los 3 enfoques
- Se podría implementar un "theme switcher" que permita alternar entre los 3 estilos
