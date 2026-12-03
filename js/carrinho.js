// Carrinho de compras - Danado's Tech
// Adaptado do carrinho do nosso projeto original.
// O navegador guarda os produtos usando localStorage.

let carrinho = [];

try {
    carrinho = JSON.parse(localStorage.getItem("danados_tech_carrinho_v2")) || [];

    if (!Array.isArray(carrinho)) {
        carrinho = [];
    }
} catch (erro) {
    carrinho = [];
}

// Deixa os valores no formato R$ 1.000,00.
function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Guarda os produtos no navegador.
function salvarCarrinho() {
    localStorage.setItem("danados_tech_carrinho_v2", JSON.stringify(carrinho));
    atualizarQuantidade();
}

// Mostra a quantidade de itens ao lado do ícone do carrinho.
function atualizarQuantidade() {
    let quantidade = 0;

    carrinho.forEach(function(item) {
        quantidade += item.quantidade;
    });

    document.querySelectorAll(".quantidade-carrinho").forEach(function(numero) {
        numero.textContent = quantidade;
    });
}

// Mostra o preço cadastrado em cada página de produto.
function mostrarPrecos() {
    document.querySelectorAll("[data-preco-id]").forEach(function(elemento) {
        let id = elemento.getAttribute("data-preco-id");
        let produto = produtos.find(function(p) {
            return p.id === id;
        });

        if (produto) {
            if (produto.preco === null) {
                elemento.textContent = "Preço sob consulta";
            } else {
                elemento.textContent = moeda(produto.preco);
            }
        }
    });
}

// Adiciona um produto ou aumenta a sua quantidade.
function adicionar(id) {
    let produto = produtos.find(function(p) {
        return p.id === id;
    });

    if (!produto) {
        return;
    }

    let item = carrinho.find(function(p) {
        return p.id === id;
    });

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({
            id: produto.id,
            quantidade: 1
        });
    }

    salvarCarrinho();
    mostrarCarrinho();
}

// Desenha os produtos, as quantidades e o total no carrinho.
function mostrarCarrinho() {
    let lista = document.getElementById("listaCarrinho");

    // Nas outras páginas não existe a lista do carrinho.
    if (!lista) {
        return;
    }

    lista.innerHTML = "";

    let total = 0;
    let quantidade = 0;
    let semPreco = 0;

    carrinho.forEach(function(item) {
        let produto = produtos.find(function(p) {
            return p.id === item.id;
        });

        if (produto) {
            quantidade += item.quantidade;
            let precoTexto = "Preço sob consulta";
            let subtotalTexto = "A definir";

            if (produto.preco === null) {
                semPreco += item.quantidade;
            } else {
                let subtotal = produto.preco * item.quantidade;
                total += subtotal;
                precoTexto = moeda(produto.preco);
                subtotalTexto = moeda(subtotal);
            }

            lista.innerHTML += `
                <div class="linha-carrinho">
                    <a class="foto-carrinho" href="${produto.pagina}">
                        <img src="${produto.imagem}" alt="${produto.nome}">
                    </a>

                    <div class="dados-carrinho">
                        <a class="nome-carrinho" href="${produto.pagina}">${produto.nome}</a>
                        <p class="categoria-item">${produto.categoria}</p>
                        <p class="preco-item">${precoTexto} por unidade</p>
                        <p class="subtotal-item">Subtotal: ${subtotalTexto}</p>
                    </div>

                    <div class="controles-quantidade">
                        <button class="botao-quantidade" onclick="alterarQuantidade('${item.id}', -1)">-</button>
                        <span class="numero-quantidade">${item.quantidade}</span>
                        <button class="botao-quantidade" onclick="alterarQuantidade('${item.id}', 1)">+</button>
                    </div>

                    <button class="remover-item" onclick="remover('${item.id}')">Remover</button>
                </div>
            `;
        }
    });

    document.getElementById("subtotal").textContent = moeda(total);
    document.getElementById("total").textContent = moeda(total);
    document.getElementById("quantidade-produtos").textContent = quantidade + " item(ns)";
    document.getElementById("carrinho-vazio").hidden = quantidade > 0;

    if (semPreco > 0) {
        document.getElementById("observacao-total").textContent =
            semPreco + " item(ns) sem preço. O total mostrado é parcial.";
    } else {
        document.getElementById("observacao-total").textContent =
            "Total dos produtos. Frete não incluído.";
    }

    document.getElementById("limpar-carrinho").disabled = quantidade === 0;
    document.getElementById("finalizar-compra").disabled = quantidade === 0 || semPreco > 0;
}

// Aumenta ou diminui a quantidade de um produto.
function alterarQuantidade(id, valor) {
    let item = carrinho.find(function(p) {
        return p.id === id;
    });

    if (item) {
        item.quantidade += valor;

        if (item.quantidade <= 0) {
            remover(id);
        } else {
            salvarCarrinho();
            mostrarCarrinho();
        }
    }
}

// Remove apenas o produto escolhido.
function remover(id) {
    carrinho = carrinho.filter(function(item) {
        return item.id !== id;
    });

    salvarCarrinho();
    mostrarCarrinho();
}

// Apaga todos os produtos depois de pedir confirmação.
function limparCarrinho() {
    if (carrinho.length > 0 && confirm("Deseja limpar o carrinho?")) {
        carrinho = [];
        salvarCarrinho();
        mostrarCarrinho();
    }
}

// Simulação simples: não faz cobrança de verdade.
function finalizarCompra() {
    let total = 0;

    carrinho.forEach(function(item) {
        let produto = produtos.find(function(p) {
            return p.id === item.id;
        });

        if (produto && produto.preco !== null) {
            total += produto.preco * item.quantidade;
        }
    });

    if (carrinho.length > 0) {
        alert("Pedido simulado! Total: " + moeda(total) + ". Nenhuma compra real foi feita.");
        carrinho = [];
        salvarCarrinho();
        mostrarCarrinho();
    }
}

// Quando a página abre, ativa os botões e mostra os dados.
document.addEventListener("DOMContentLoaded", function() {
    atualizarQuantidade();
    mostrarPrecos();
    mostrarCarrinho();

    document.querySelectorAll("[data-add-cart]").forEach(function(botao) {
        botao.addEventListener("click", function() {
            adicionar(botao.getAttribute("data-add-cart"));
            botao.textContent = "Adicionado!";

            setTimeout(function() {
                botao.textContent = "Adicionar ao carrinho";
            }, 1400);
        });
    });

    let limpar = document.getElementById("limpar-carrinho");
    let finalizar = document.getElementById("finalizar-compra");

    if (limpar) {
        limpar.addEventListener("click", limparCarrinho);
    }

    if (finalizar) {
        finalizar.addEventListener("click", finalizarCompra);
    }
});
