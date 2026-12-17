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
                <article>
                    <div>
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <h3>${item.title}</h3>
                    <strong>Gs. ${item.price}</strong>
                    <button>Comprar</button>
                </article>
            `
        })
        $(".productos").insertAdjacentHTML("afterbegin", productosHTML.join(""))
    }
)