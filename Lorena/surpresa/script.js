const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const app = document.getElementById("app");

let lastMoveTime = 0;

// Função para fazer o botão NÃO fugir pela tela
function moveNoButton(e) {
    if (e) {
        if (e.cancelable) {
            e.preventDefault();
        }
        e.stopPropagation();
    }

    const now = Date.now();
    if (now - lastMoveTime < 120) return;
    lastMoveTime = now;

    noBtn.style.position = "fixed";
    noBtn.style.zIndex = "9999";
    noBtn.style.maxWidth = "none";
    noBtn.style.whiteSpace = "nowrap";

    const btnWidth = noBtn.offsetWidth || 90;
    const btnHeight = noBtn.offsetHeight || 44;
    const margin = 12;

    const maxX = Math.max(margin, window.innerWidth - btnWidth - margin);
    const maxY = Math.max(margin, window.innerHeight - btnHeight - margin);

    const x = margin + Math.random() * Math.max(0, maxX - margin);
    const y = margin + Math.random() * Math.max(0, maxY - margin);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

// Foge ao encostar/tocar no celular, passar o mouse ou tentar clicar
noBtn.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.pointerType === "pen") {
        moveNoButton(e);
    }
}, { passive: false });

noBtn.addEventListener("touchstart", moveNoButton, { passive: false });
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

// Botão SIM abre a segunda tela
yesBtn.addEventListener("click", () => {
    if (noBtn) noBtn.remove();

    app.innerHTML = `
        <header class="window-header">
            <div class="circles">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <h2>LOVE ♥</h2>
            <div class="close-box">×</div>
        </header>

        <div class="window-decoration">
            · ♥ - ♥ - ♥ - ♥ - ♥ ·
        </div>

        <section class="content second-screen">
            <h1>Eu sabia! <span class="pixel-heart">♥</span></h1>

            <p class="question">
                Preparei uma cartinha especial<br>
                para você, Lorena!
            </p>

            <div class="envelope" id="envelope" title="Clique para abrir">
                💌
            </div>

            <button id="openLetter">
                ABRIR CARTA ♡
            </button>

            <div id="letter" class="letter">
                <h2>Para Lorena 💙</h2>
                <p id="letterText">Esse é o nosso primeiro Natal e Ano Novo juntos! Mas eu quero que o meu amor saiba que a gente vai comemorar ainda mais essas datas — não só Natal e Ano Novo, mas também aniversários e pequenas conquistas juntos! Para todo o sempre. Eu te amo, Lorena Maria Matos. 💙</p>
            </div>
        </section>
    `;

    const openBtn = document.getElementById("openLetter");
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letter");
    const letterText = document.getElementById("letterText");

    const fullText = letterText.textContent.trim().replace(/\s+/g, " ");
    let isOpening = false;

    function typeWriter(text, element, speed = 45) {
        element.textContent = "";
        let index = 0;

        function typeNextChar() {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(typeNextChar, speed);
            }
        }

        typeNextChar();
    }

    function revealLetter() {
        if (isOpening) return;
        isOpening = true;

        letter.classList.add("show");
        openBtn.style.display = "none";
        envelope.style.animation = "none";
        heartShower(24);
        typeWriter(fullText, letterText, 45);
    }

    openBtn.addEventListener("click", revealLetter);
    envelope.addEventListener("click", revealLetter);
});

// Corações flutuando
const hearts = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.innerHTML = "♥";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (16 + Math.random() * 18) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

// Chuva de corações extras ao abrir a cartinha
function heartShower(count = 24) {
    for (let i = 0; i < count; i++) {
        setTimeout(createHeart, i * 70);
    }
}

setInterval(createHeart, 500);