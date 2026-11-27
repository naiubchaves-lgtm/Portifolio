const cracha = document.querySelector(".cracha");

cracha.addEventListener("click", function () {
    cracha.classList.add("peteleco");
});

cracha.addEventListener("animationend", function () {
    cracha.classList.remove("peteleco");
});

const secoes = document.querySelectorAll("section");

const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
        }
    });
}, {
    threshold: 0.1
});

secoes.forEach(function (secao) {
    observador.observe(secao);
});

const vigiaMenu = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            document.querySelectorAll(".menu a").forEach(function (link) {
                link.classList.remove("ativo");
            });

            const link = document.querySelector('.menu a[href="#' + entrada.target.id + '"]');
            link.classList.add("ativo");
        }
    });
}, {
    rootMargin: "-50% 0px -50% 0px"
});

secoes.forEach(function (secao) {
    vigiaMenu.observe(secao);
});

const texto = "olá, eu sou";
const alvo = document.querySelector(".digitando");
let posicao = 0;

function digitar() {
    alvo.textContent = texto.slice(0, posicao);
    posicao++;

    if (posicao <= texto.length) {
        setTimeout(digitar, 100);
    }
}

const poucoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (poucoMovimento) {
    alvo.textContent = texto;
} else {
    setTimeout(digitar, 600);
}

const canvas = document.querySelector(".chuva");
const pincel = canvas.getContext("2d");

const corChuva = getComputedStyle(document.documentElement).getPropertyValue("--pulse").trim();

const letras = "Naiub";
const tamanho = 16;
let gotas = [];
let chuvaNaTela = true;

function ajustarTamanho() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const colunas = Math.floor(canvas.width / tamanho);
    gotas = [];

    for (let i = 0; i < colunas; i++) {
        gotas[i] = 0;
    }
}

function chover() {
    if (!chuvaNaTela) {
        return;
    }

    pincel.fillStyle = "rgba(3, 4, 7, 0.1)";
    pincel.fillRect(0, 0, canvas.width, canvas.height);

    pincel.fillStyle = corChuva;
    pincel.font = tamanho + "px JetBrains Mono";

    for (let i = 0; i < gotas.length; i++) {
        const letra = letras[Math.floor(Math.random() * letras.length)];
        pincel.fillText(letra, i * tamanho, gotas[i] * tamanho);

        if (gotas[i] * tamanho > canvas.height && Math.random() > 0.95) {
            gotas[i] = 0;
        }

        gotas[i]++;
    }
}

const vigiaChuva = new IntersectionObserver(function (entradas) {
    chuvaNaTela = entradas[0].isIntersecting;
});

vigiaChuva.observe(document.querySelector("#inicio"));

if (!poucoMovimento) {
    ajustarTamanho();
    window.addEventListener("resize", ajustarTamanho);
    setInterval(chover, 50);
}

const botaoMais = document.querySelector(".botao-mais");
const historia = document.querySelector(".historia-texto");

botaoMais.addEventListener("click", function () {
    const aberta = historia.classList.toggle("aberta");

    if (aberta) {
        botaoMais.textContent = "Mostrar menos";
    } else {
        botaoMais.textContent = "Saiba mais";
    }

    botaoMais.setAttribute("aria-expanded", aberta );
});