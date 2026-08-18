const nome = document.getElementById("nome");
const card = document.getElementById("card");
card.addEventListener("click", criarTitulo);

function criarTitulo() {
    const novoTitulo = document.createElement("h2");
    novoTitulo.textContent = nome.value;
    card.appendChild(novoTitulo);
}