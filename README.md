# Barra Kit

Barras, botones, colores y páginas completas en HTML, CSS y JavaScript, sin dependencias. Cada componente es un solo archivo: lo copias, lo pegas y funciona.

## Cómo usarlo

1. Abre la [galería](https://alfonsocha1.github.io/BARRA-KIT/) o el archivo `index.html`.
2. Toca **Ver código** y luego **Copiar**.
3. Pégalo en tu página. Para cambiar el color, define `--acento`:

```css
:root { --acento: #0b7a53; }
```

## Componentes

| Componente | Para qué sirve |
|---|---|
| [Barra de vistas](componentes/barra-de-vistas.html) | Cambia la misma lista entre cuadrícula, lista y tabla. Recuerda la última que usaste. |
| [Barra de colores](componentes/barra-de-colores.html) | El usuario arrastra y toda la página toma ese color. Oscurece el tono solo lo necesario para que el texto blanco se lea. |
| [Barra lateral](componentes/barra-lateral.html) | Menú que se encoge. Encogido, cada opción conserva su nombre para lectores de pantalla. |
| [Barra inferior](componentes/barra-inferior.html) | Navegación para celular, con contador. |
| [Barra de progreso](componentes/barra-de-progreso.html) | Avance de una tarea, con el porcentaje en texto. |
| [Pestañas](componentes/pestanas.html) | Se manejan con clic o con las flechas del teclado. |
| [Buscador](componentes/buscador.html) | Filtra una lista sin importar acentos ni mayúsculas. |
| [Interruptor](componentes/interruptor.html) | Encendido y apagado, sin JavaScript. |
| [Campo con ayuda](componentes/campo.html) | Etiqueta, pista y error que dice cómo corregirlo. |
| [Aviso flotante](componentes/aviso-flotante.html) | Confirma algo y se va solo. Lo anuncia el lector de pantalla. |
| [Ventana de confirmación](componentes/ventana.html) | Usa el elemento dialog: Escape la cierra y el foco se queda adentro. |
| [Etiqueta de estado](componentes/estado.html) | Color, forma y texto: se entiende aunque no distingas colores. |
| [Medidor de capacidad](componentes/medidor.html) | Cambia de color al acercarse al límite. Sirve para disco o memoria. |
| [Línea de tiempo](componentes/linea-de-tiempo.html) | Lo que pasó y a qué hora. |
| [Tabla ordenable](componentes/tabla-ordenable.html) | Toca un encabezado para ordenar. Entiende números y texto. |
| [Botones](componentes/botones.html) | Nueve estilos: serio, suave, contorno, píldora, relieve, neón, dibujado, con flecha y peligro. |
| [Botón que carga](componentes/boton-cargando.html) | Evita doble clic mientras trabaja y avisa cuando termina. |
| [Paletas de color](componentes/paletas.html) | Ocho combinaciones. Toca un color para copiar su código. |
| [Tarjeta](componentes/tarjeta.html) | Foto o color, título, texto y una acción. |
| [Acordeón](componentes/acordeon.html) | Preguntas que se abren. Solo HTML: no necesita JavaScript. |
| [Carrusel](componentes/carrusel.html) | Se desliza con el dedo o con los botones. |
| [Pasos](componentes/pasos.html) | Muestra en qué parte va el usuario. |
| [Menú desplegable](componentes/menu-desplegable.html) | Se cierra al elegir, al tocar afuera o con Escape. |
| [Paginación](componentes/paginacion.html) | Cambia de página y bloquea los extremos. |
| [Calificación](componentes/estrellas.html) | De una a cinco estrellas, también con teclado. |
| [Contador](componentes/contador.html) | Más y menos, con mínimo y máximo. |
| [Subir archivo](componentes/subir-archivo.html) | Arrastra o elige. Muestra nombre y tamaño antes de enviar. |

## Páginas completas

- [Formal](paginas/formal.html): Despachos, consultorios o empresas. Sobria y con los datos a la vista.
- [Informal](paginas/informal.html): Cafeterías y negocios de barrio, con menú y precios.
- [Divertida](paginas/divertida.html): Conciertos, fiestas y eventos. Letra enorme y color fuerte.
- [Personal](paginas/personal.html): Portafolio o currículum. Se pone oscura si tu equipo está en modo oscuro.

## Agregar uno

Crea `componentes/mi-componente.html`, agrégalo a `componentes/lista.json` y corre `node construir.js`.

## Autor

Alfonso Chavarín ([@AlfonsoCha1](https://github.com/AlfonsoCha1))

Licencia [MIT](LICENSE): puedes usarlo y modificarlo si conservas el aviso de autor.
