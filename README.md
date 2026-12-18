# E-Commerce Guayakí

Tienda online desarrollada para **Guayakí**, un e-commerce paraguayo enfocado en tecnología, informática, vestimenta y accesorios, con precios expresados en guaraníes (`Gs.`), carrito interactivo persistente y soporte para modo claro y oscuro.

## Vista rápida

1. Cloná o descargá el repositorio dentro de tu servidor local (por ejemplo `C:\xampp\htdocs\fs-6-tt-25`).
2. Abrí `http://localhost/fs-6-tt-25/` en tu navegador (o serví la carpeta con cualquier servidor estático como Live Server).
3. Navegá por el slider principal, el carrusel Coverflow de productos destacados, las categorías y probá agregar ítems al carrito.

> [!NOTE]
> El proyecto utiliza módulos ES (`type="module"`) y carga productos desde `https://fakestoreapi.com/products`, por lo que requiere ejecutarse mediante HTTP/HTTPS (no `file://`) y con conexión a internet.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
| :--- | :--- |
| **HTML5** | Estructura semántica (`nav`, `header`, `main`, `section`, `article`, `footer`). |
| **Tailwind CSS (CDN)** | Maquetación responsiva, utilidades de diseño y modo claro/oscuro (`darkMode: 'class'`). |
| **JavaScript (ES Modules)** | Lógica modular para catálogo, filtrado por categorías, carrito, tema y blog. |
| **SwiperJS v11** | Slider principal con progreso de autoplay (`.inciarSlider`) y carrusel Coverflow de productos destacados (`.mySwiper`). |
| **SweetAlert2** | Alertas interactivas al agregar productos al carrito y confirmar compras. |
| **Fake Store API** | Fuente de datos de productos para el catálogo general, electrónica y vestimenta. |
| **LocalStorage** | Persistencia del estado del carrito (`guayaki-cart`) y preferencia de tema (`guayaki-theme`). |

## Proceso de creación (historial Git)

El proyecto evolucionó de forma incremental a través de los siguientes hitos registrados en `git log`:

| Commit | Etapa | Descripción |
| :--- | :--- | :--- |
| `0afdd48` | Base inicial | Creación de una landing page brutalista inicial para Reyes Magos Paraguay en `index.html`. |
| `df64246` | Transformación a e-commerce | Definición de la tienda **e-Guayakí**, incorporación de `logo.png`, configuración inicial de Tailwind y módulos JS (`script.js`, `iniciarSlider.js`, `productosDestacados.js`). |
| `5a778b1` | Activos y catálogo | Carga de banners promocionales (`assets/banner-1.webp` a `banner-4.webp`) y conexión inicial con productos dinámicos en `js/script.js`. |
| `9fd7b52` | Integración de sliders | Inclusión de los scripts de SwiperJS en `index.html` para los carruseles. |
| `b89d27c` | Alertas de compra | Integración de SweetAlert2 y lógica de notificación al hacer clic en el botón de compra. |
| `5874402` | Refactorización e interfaz | Mejora integral de UI con modo oscuro/claro, corrección de SwiperJS (Coverflow y selectores aislados), secciones de Electrónica y Vestimenta, drawer de carrito funcional con `localStorage`, blog dinámico y footer. |

## Estructura del proyecto

```text
fs-6-tt-25/
├── assets/
│   ├── banner-1.webp
│   ├── banner-2.webp
│   ├── banner-3.webp
│   └── banner-4.webp
├── js/
│   ├── iniciarSlider.js        # Configuración del slider hero principal
│   ├── productosDestacados.js  # Carrusel Coverflow de productos destacados
│   └── script.js               # Tema, fetch de productos, carrito y SweetAlert2
├── index.html                  # Documento principal y layout
├── logo.png                    # Identidad visual de Guayakí
├── tailwind.config.js          # Archivo de configuración reservado
└── README.md                   # Documentación del proyecto
```
