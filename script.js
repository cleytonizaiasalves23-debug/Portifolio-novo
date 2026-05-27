const botao = document.getElementById("btnInterativo");
const titulo = document.getElementById("tituloPrincipal");
const topo = document.getElementById("topo");
const cards = document.querySelectorAll(".card");
const secoes = document.querySelectorAll(".secao");
const linksMenu = document.querySelectorAll(".menu a");

let mudouVisual = false;

botao.addEventListener("click", function () {
    if (mudouVisual == false) {
        titulo.innerText = "Bem-vindo ao meu portfólio!";

        botao.innerText = "Voltar visual";
        botao.style.backgroundColor = "#b91c1c";
        botao.style.color = "#ffffff";

        topo.style.backgroundColor = "#7f1d1d";
        document.body.style.backgroundColor = "#fee2e2";

        linksMenu.forEach(function (link) {
            link.style.color = "#ffffff";
        });

        secoes.forEach(function (secao) {
            secao.style.backgroundColor = "#ffffff";
            secao.style.border = "2px solid #dc2626";
        });

        cards.forEach(function (card) {
            card.style.backgroundColor = "#fecaca";
            card.style.border = "2px solid #b91c1c";
        });

        mudouVisual = true;
    } else {
        titulo.innerText = "Ola, eu sou Cleyton!";

        botao.innerText = "Clique para mudar visual";
        botao.style.backgroundColor = "";
        botao.style.color = "";

        topo.style.backgroundColor = "";
        document.body.style.backgroundColor = "";

        linksMenu.forEach(function (link) {
            link.style.color = "";
        });

        secoes.forEach(function (secao) {
            secao.style.backgroundColor = "";
            secao.style.border = "";
        });

        cards.forEach(function (card) {
            card.style.backgroundColor = "";
            card.style.border = "";
        });

        mudouVisual = false;
    }
});