// BUSCADOR DE PRODUCTOS
const search = document.getElementById("search");

if (search) {
    search.addEventListener("keyup", () => {
        const text = search.value.toLowerCase();
        document.querySelectorAll(".item").forEach(item => {
            const name = item.querySelector("h3").textContent.toLowerCase();
            item.style.display = name.includes(text) ? "block" : "none";
        });
    });
}
