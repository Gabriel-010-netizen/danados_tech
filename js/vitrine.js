// Pesquisa e filtro dos 140 produtos da página inicial.

function filtrarProdutos() {
    let busca = document.getElementById("busca-produtos").value.toLowerCase();
    let categoria = document.getElementById("filtro-categoria").value;
    let quantidade = 0;

    document.querySelectorAll(".card-catalogo").forEach(function(card) {
        let nome = card.getAttribute("data-busca");
        let departamento = card.getAttribute("data-categoria");

        if (nome.includes(busca) && (categoria === "" || categoria === departamento)) {
            card.hidden = false;
            quantidade++;
        } else {
            card.hidden = true;
        }
    });

    document.querySelectorAll(".bloco-categoria").forEach(function(bloco) {
        let cards = bloco.querySelectorAll(".card-catalogo");
        let temProduto = false;

        cards.forEach(function(card) {
            if (!card.hidden) {
                temProduto = true;
            }
        });

        bloco.hidden = !temProduto;
    });

    document.getElementById("resultado-busca").textContent =
        quantidade + " produto(s) encontrado(s)";
}

// Também permite pesquisar pelo campo do cabeçalho.
function pesquisarNoTopo() {
    let buscaTopo = document.querySelector(".barra-pesquisa input");
    document.getElementById("busca-produtos").value = buscaTopo.value;
    document.getElementById("filtro-categoria").value = "";
    filtrarProdutos();
    document.getElementById("catalogo-completo").scrollIntoView();
}

document.addEventListener("DOMContentLoaded", function() {
    document.getElementById("busca-produtos").addEventListener("input", filtrarProdutos);
    document.getElementById("filtro-categoria").addEventListener("change", filtrarProdutos);
    document.querySelector(".barra-pesquisa button").addEventListener("click", pesquisarNoTopo);

    document.querySelector(".barra-pesquisa input").addEventListener("keydown", function(evento) {
        if (evento.key === "Enter") {
            pesquisarNoTopo();
        }
    });
});
