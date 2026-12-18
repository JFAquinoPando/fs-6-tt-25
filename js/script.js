const URL = "https://fakestoreapi.com/products"
const $ = (s) => document.querySelector(s)


fetch(URL).then(
    function (peticion) {
        return peticion.json()
    }
).then(
    function (productos) {
        const productosHTML = productos.map(function (item, idx) {
            return `
                <article class="producto" data-producto="${item.title}">
                    <div>
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <h3>${item.title}</h3>
                    <strong>Gs. ${item.price}</strong>
                    <button >Comprar</button>
                </article>
            `
        })
        $(".productos").insertAdjacentHTML("afterbegin", productosHTML.join(""))
    }
)

$(".productos").addEventListener("click", (evento) => {
    const objetivo = evento.target
    if (objetivo.TagName === "BUTTON") {
        const datos = objetivo.closest(".producto")
        Swal.fire({
            title: "¡Producto al carrito!",
            icon: "success",
            texto: `Gracias por elegir ${datos.dataset.producto}`
        });
    }
})