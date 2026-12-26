
const opening = document.querySelector("#opening");
const doorScene = document.querySelector("#door-scene");
const enterButton = document.querySelector("#enter-button");
const doorMessage = document.querySelector("#door-message");
const birthdayPage = document.querySelector("#birthday-page");
const spiderEmblem = document.querySelector(".letter-decoration");

const message = "Você não deveria ter chegado até aqui...";

// Modo de pré-visualização
const params = new URLSearchParams(window.location.search);
const previewMode = params.get("preview") === "aniversario";

if (previewMode) {
    opening.classList.add("hidden");
    doorScene.classList.add("hidden");
    birthdayPage.classList.remove("hidden");
} else {
    // Transição da coruja para a porta
    setTimeout(() => {
        opening.classList.add("hidden");
        doorScene.classList.remove("hidden");
    }, 12000);
}

// Escreve a mensagem gradualmente
function typeMessage(text, element) {
    element.textContent = "";
    let index = 0;

    const typing = setInterval(() => {
        element.textContent += text[index];
        index++;

        if (index >= text.length) {
            clearInterval(typing);
        }
    }, 75);
}

// Abertura da passagem
enterButton.addEventListener("click", () => {
    enterButton.disabled = true;
    enterButton.style.opacity = "0";

    setTimeout(() => {
        enterButton.classList.add("hidden");
        doorScene.classList.add("door-opening");

        setTimeout(() => {
            doorScene.classList.add("door-dark");
            doorMessage.classList.remove("hidden");

            requestAnimationFrame(() => {
                doorMessage.classList.add("visible");
                typeMessage(message, doorMessage);

                setTimeout(() => {
                    doorScene.classList.add("hidden");
                    birthdayPage.classList.remove("hidden");
                }, message.length * 75 + 1800);
            });
        }, 3000);

    }, 1200);
});
// INVENTÁRIO — SISTEMA DE DESCOBERTAS

const inventoryAccess = document.querySelector("#inventory-access");
const inventoryPanel = document.querySelector("#inventory-panel");
const inventoryClose = document.querySelector("#inventory-close");
const inventoryGrid = document.querySelector("#inventory-grid");
const inventoryCounter = document.querySelector("#inventory-counter");
const evidenceDetails = document.querySelector("#evidence-details");

const INVENTORY_KEY = "lud-inventory-unlocked";
const EVIDENCE_KEY = "lud-evidence";

let inventoryUnlocked = localStorage.getItem(INVENTORY_KEY) === "true";
let evidence = {};

try {
    evidence = JSON.parse(localStorage.getItem(EVIDENCE_KEY)) || {};
} catch {
    evidence = {};
}
// ATUALIZAÇÃO DA RECOMPENSA DO GAARA
if (evidence[3]?.name === "Areia de Gaara") {
    evidence[3] = {
        name: "Fragmento da Defesa Absoluta",
        description: "Um fragmento simbólico conquistado após resolver os três enigmas de Gaara. Representa proteção, superação e o legado do Quinto Kazekage.",
        symbol: "愛"
    };

    localStorage.setItem(EVIDENCE_KEY, JSON.stringify(evidence));
}
function showEvidence(item) {
    evidenceDetails.innerHTML = "";

    const label = document.createElement("span");
    label.className = "evidence-file-label";
    label.textContent = "ARQUIVO CONFIDENCIAL";

    const symbol = document.createElement("div");
    symbol.className = "evidence-symbol";

    if (item.symbol?.startsWith("/")) {
        const img = document.createElement("img");
        img.src = item.symbol;
        img.alt = item.name;
        img.className = "evidence-detail-image";
        symbol.appendChild(img);
    } else {
        symbol.textContent = item.symbol || "✦";
    }

    const title = document.createElement("h3");
    title.textContent = item.name;

    const description = document.createElement("p");
    description.textContent = item.description;

    evidenceDetails.append(label, symbol, title, description);
}

function renderInventory() {
    inventoryGrid.innerHTML = "";

    for (let i = 1; i <= 36; i++) {
        const item = evidence[i];
        const slot = document.createElement("button");

        slot.type = "button";
        slot.classList.add("evidence-slot");

        if (item) {
            slot.classList.add("unlocked");
            if (item.symbol?.startsWith("/")) {
    const img = document.createElement("img");
    img.src = item.symbol;
    img.alt = item.name;
    img.style.width = "65%";
    img.style.height = "65%";
    img.style.objectFit = "contain";
    slot.appendChild(img);
} else {
    slot.textContent = item.symbol || "✦";
}
            slot.setAttribute("aria-label", item.name);

            slot.addEventListener("click", () => {
                showEvidence(item);
            });
        } else {
            slot.textContent = "?";
            slot.disabled = true;
            slot.setAttribute("aria-label", `Espaço ${i} vazio`);
        }

        inventoryGrid.appendChild(slot);
    }

    const totalEvidence = Object.keys(evidence).length;
inventoryCounter.textContent = `${totalEvidence} / 36`;

const progressFill = document.querySelector("#inventory-progress-fill");
progressFill.style.width = `${(totalEvidence / 36) * 100}%`;
}

function updateInventoryAccess() {
    const icon = inventoryAccess.querySelector(".inventory-icon");
    const status = inventoryAccess.querySelector(".inventory-status");
    const description = inventoryAccess.querySelector(".inventory-text small");

    if (inventoryUnlocked) {
        inventoryAccess.classList.remove("locked");
        icon.textContent = "📁";
        status.textContent = "DISPONÍVEL";
        description.textContent = "Consultar descobertas";
    } else {
        inventoryAccess.classList.add("locked");
        icon.textContent = "🔒";
        status.textContent = "BLOQUEADO";
        description.textContent = "Arquivo de descobertas";
    }
}

// Abre o inventário
inventoryAccess.addEventListener("click", () => {
    if (!inventoryUnlocked) {
        inventoryAccess.querySelector(".inventory-text small").textContent =
            "Encontre o primeiro segredo para liberar.";
        return;
    }

    inventoryPanel.classList.remove("hidden");
    inventoryPanel.scrollIntoView({ behavior: "smooth" });
});

// Fecha o inventário
inventoryClose.addEventListener("click", () => {
    inventoryPanel.classList.add("hidden");
    inventoryAccess.scrollIntoView({ behavior: "smooth" });
});

// Desbloqueia o inventário
window.unlockInventory = function () {
    inventoryUnlocked = true;
    localStorage.setItem(INVENTORY_KEY, "true");
    updateInventoryAccess();
};

// Registra uma descoberta
window.registerEvidence = function (id, name, description, symbol = "✦") {
    if (!Number.isInteger(id) || id < 1 || id > 36) return;

    evidence[id] = { name, description, symbol };

localStorage.setItem(EVIDENCE_KEY, JSON.stringify(evidence));
renderInventory();

const newSlot = inventoryGrid.children[id - 1];

if (newSlot) {
    newSlot.classList.add("new-evidence");
}
};

// Inicialização
updateInventoryAccess();
renderInventory();


// SEGREDO DA CORUJA — FELIPE NETO

const owlSecret = document.querySelector("#owl-secret");
const owlSecretMessage = document.querySelector("#owl-secret-message");

let owlClicks = 0;
let owlDiscovered = localStorage.getItem("lud-owl-discovered") === "true";

function showOwlMessage(message) {
    owlSecretMessage.textContent = message;
    owlSecretMessage.classList.remove("hidden");
}

if (owlSecret && owlSecretMessage) {
    owlSecret.addEventListener("click", () => {
        if (owlDiscovered) {
            showOwlMessage(
                "🦉 CARACA, MEU! Você desbloqueou o segredo! O Felipe Neto ficaria orgulhoso dessa investigação! 😂"
            );
            return;
        }

        owlClicks++;

        if (owlClicks === 2) {
            showOwlMessage(
                "🦉 Ei! Você de novo? Tá querendo descobrir alguma coisa, hein?"
            );
        }

        if (owlClicks >= 3) {
            owlDiscovered = true;

            localStorage.setItem("lud-owl-discovered", "true");

            window.unlockInventory();

            window.registerEvidence(
                1,
                "A Coruja Misteriosa",
                "A primeira observadora desta investigação. Ela estava aqui desde o começo, esperando ser encontrada.",
                `${import.meta.env.BASE_URL}images/optimized/coruja.webp`
            );

            showOwlMessage(
                "🦉 CARACA, MEU! Você desbloqueou o segredo! O Felipe Neto ficaria orgulhoso dessa investigação! 😂"
            );
        }
    });

    if (owlDiscovered) {
        showOwlMessage(
            "🦉 CARACA, MEU! Você desbloqueou o segredo! O Felipe Neto ficaria orgulhoso dessa investigação! 😂"
        );
    }
}
// SEGREDO DO CADERNO MISTERIOSO

const deathnoteSecret = document.querySelector("#deathnote-secret");
const deathnoteScene = document.querySelector("#deathnote-scene");
const deathnoteBook = document.querySelector("#deathnote-book");
const deathnoteExit = document.querySelector("#deathnote-exit");

if (deathnoteSecret && deathnoteScene && deathnoteBook) {
    deathnoteSecret.addEventListener("click", () => {
        deathnoteScene.classList.remove("hidden");
        deathnoteSecret.classList.add("hidden");

        deathnoteBook.classList.remove("fallen");

requestAnimationFrame(() => {
    requestAnimationFrame(() => {
        deathnoteBook.classList.add("fallen");
    });
});

    });

    deathnoteExit.addEventListener("click", () => {
        deathnoteScene.classList.add("hidden");
        deathnoteSecret.classList.remove("hidden");
        deathnoteBook.classList.remove("fallen");
    });
}

// ABERTURA DO DEATH NOTE

const deathnoteOpenButton = document.querySelector("#deathnote-open");
const deathnotePage = document.querySelector("#deathnote-page");

if (deathnoteOpenButton && deathnoteBook && deathnotePage) {
    deathnoteOpenButton.addEventListener("click", () => {
        if (deathnoteBook.classList.contains("opened")) return;

        deathnoteBook.classList.add("opened");
        deathnoteOpenButton.classList.add("hidden");

        setTimeout(() => {
            deathnotePage.classList.add("revealed");

            document.querySelector("#deathnote-scene-message").textContent =
                "Uma nova página foi revelada...";

            if (!localStorage.getItem("lud-deathnote-discovered")) {
                localStorage.setItem("lud-deathnote-discovered", "true");
            }

            window.unlockInventory();

            window.registerEvidence(
                2,
                "O Death Note",
                "Um caderno misterioso contendo uma mensagem assinada por Kira. Esta descoberta pode revelar algo importante sobre a investigação.",
                `${import.meta.env.BASE_URL}images/optimized/death-note-clean.webp`
            );
        }, 450);
    });
}


// INTERAÇÃO DAS PÁGINAS DO DEATH NOTE

const deathnoteNameInput = document.querySelector("#deathnote-name");
const deathnoteConfirmButton = document.querySelector("#deathnote-confirm");
const deathnoteFirstPage = document.querySelector("#deathnote-first-page");
const deathnoteSecondPage = document.querySelector("#deathnote-second-page");
const deathnoteResponse = document.querySelector("#deathnote-response");

if (
    deathnoteNameInput &&
    deathnoteConfirmButton &&
    deathnoteFirstPage &&
    deathnoteSecondPage &&
    deathnoteResponse
) {
    deathnoteConfirmButton.addEventListener("click", () => {
        const name = deathnoteNameInput.value.trim();

        if (!name) {
            deathnoteNameInput.focus();
            deathnoteResponse.textContent = "";
            return;
        }

        deathnoteResponse.textContent =
            `Interessante... ${name}. Você encontrou o caderno, mas não descobriu todos os meus segredos. A investigação continua.`;

        deathnoteFirstPage.classList.add("hidden");
        deathnoteSecondPage.classList.remove("hidden");

        document.querySelector("#deathnote-scene-message").textContent =
            "Uma mensagem de Kira foi revelada...";
    });
}

// REVELAÇÃO FINAL DO DEATH NOTE

const deathnoteInvestigate = document.querySelector("#deathnote-investigate");
const deathnoteThirdPage = document.querySelector("#deathnote-third-page");
const spiderClueTwo = deathnoteThirdPage?.querySelector("p:last-child");

if (deathnoteInvestigate && deathnoteThirdPage && deathnoteSecondPage) {
    deathnoteInvestigate.addEventListener("click", () => {
        deathnoteSecondPage.classList.add("hidden");
        deathnoteThirdPage.classList.remove("hidden");

        document.querySelector("#deathnote-scene-message").textContent =
            "ARQUIVO FINAL DESBLOQUEADO...";

        if (spiderClueTwo) {
            spiderClueTwo.classList.add("spider-clue");
            spiderClueTwo.setAttribute("role", "button");
            spiderClueTwo.setAttribute("tabindex", "0");
            spiderClueTwo.setAttribute("aria-label", "Investigar segunda pista");

            spiderClueTwo.addEventListener("click", () => {
                if (localStorage.getItem("lud-spider-clue-2")) return;

                localStorage.setItem("lud-spider-clue-2", "true");

                alert("🕷 SEGUNDA PISTA ENCONTRADA!\n\nAté mesmo Kira deixou escapar um segredo...");
            });
        }
    });
}
// DESAFIO DA DEFESA ABSOLUTA — GAARA

const gaaraSecret = document.querySelector("#gaara-secret");
const gaaraScene = document.querySelector("#gaara-scene");
const gaaraExit = document.querySelector("#gaara-exit");
const gaaraOptions = document.querySelectorAll(".gaara-option");
const gaaraProgress = document.querySelector("#gaara-progress");
const gaaraQuestionTitle = document.querySelector("#gaara-question-title");
const gaaraQuestion = document.querySelector("#gaara-question");
const gaaraFeedback = document.querySelector("#gaara-feedback");
const gaaraNext = document.querySelector("#gaara-next");
const gaaraChallenge = document.querySelector("#gaara-challenge");
const gaaraResult = document.querySelector("#gaara-result");
const gaaraSpiderClue = gaaraResult?.querySelector("h3");

const gaaraRiddles = [
    {
        title: "ENIGMA 01 — O PODER DO KAZEKAGE",
        question: "Qual é a principal função da areia automática de Gaara?",
        options: [
            "A) Atacar qualquer pessoa",
            "B) Proteger Gaara automaticamente",
            "C) Criar tempestades"
        ],
        answer: "b",
        hint: "Pense no motivo pelo qual Gaara quase nunca precisa se defender sozinho.",
        success: "Correto! A areia protege Gaara mesmo sem uma ordem consciente."
    },
    {
        title: "ENIGMA 02 — A DEFESA PERFEITA",
        question: "Uma pessoa está em perigo e há pouco tempo para agir. Qual estratégia combina melhor com a defesa de Gaara?",
        options: [
            "A) Criar uma barreira de areia ao redor dela",
            "B) Abandonar a pessoa para atacar o inimigo",
            "C) Espalhar areia sem direção"
        ],
        answer: "a",
        hint: "A melhor defesa é aquela que mantém a pessoa protegida.",
        success: "Muito bem! Uma barreira pode proteger alguém sem precisar atacar."
    },
    {
        title: "ENIGMA 03 — O LEGADO DO KAZEKAGE",
        question: "Gaara já foi temido e isolado. O que mais representa sua transformação?",
        options: [
            "A) Seu desejo de ser o mais poderoso",
            "B) Sua vontade de nunca confiar em ninguém",
            "C) Sua decisão de proteger e cuidar de sua vila"
        ],
        answer: "c",
        hint: "Lembre-se de como Gaara mudou depois de conhecer Naruto.",
        success: "Excelente! Gaara encontrou um novo propósito: proteger sua vila."
    }
];

let gaaraStep = 0;

function gaaraShowRiddle() {
    const riddle = gaaraRiddles[gaaraStep];

    gaaraProgress.textContent = `ETAPA ${gaaraStep + 1} DE 3`;
    gaaraQuestionTitle.textContent = riddle.title;
    gaaraQuestion.textContent = riddle.question;
    gaaraFeedback.textContent = "";
    gaaraNext.classList.add("hidden");

    gaaraOptions.forEach((button, index) => {
        button.disabled = false;
        button.dataset.answer = ["a", "b", "c"][index];
        button.textContent = riddle.options[index];
        button.classList.remove("correct");
    });
}

if (gaaraSecret && gaaraScene) {
    gaaraSecret.addEventListener("click", () => {
        gaaraScene.classList.remove("hidden");
    });
}

if (gaaraExit) {
    gaaraExit.addEventListener("click", () => {
        gaaraScene.classList.add("hidden");
    });
}

gaaraOptions.forEach(button => {
    button.addEventListener("click", () => {
        const riddle = gaaraRiddles[gaaraStep];

        gaaraOptions.forEach(option => {
            option.disabled = true;
        });

        if (button.dataset.answer === riddle.answer) {
            button.classList.add("correct");
            gaaraFeedback.textContent = riddle.success;
            gaaraNext.classList.remove("hidden");
        } else {
            gaaraFeedback.textContent =
                "A areia não reconheceu essa resposta. Tente novamente!";
            
            gaaraOptions.forEach(option => {
                option.disabled = false;
            });
        }
    });
});

if (gaaraNext) {
    gaaraNext.addEventListener("click", () => {
        gaaraStep++;

        if (gaaraStep < gaaraRiddles.length) {
            gaaraShowRiddle();
        } else {
            gaaraChallenge.classList.add("hidden");
            gaaraResult.classList.remove("hidden");
            if (gaaraSpiderClue) {
    gaaraSpiderClue.classList.add("spider-clue");
    gaaraSpiderClue.setAttribute("role", "button");
    gaaraSpiderClue.setAttribute("tabindex", "0");
    gaaraSpiderClue.setAttribute("aria-label", "Investigar terceira pista");

    gaaraSpiderClue.addEventListener("click", () => {
        if (localStorage.getItem("lud-spider-clue-3")) return;

        localStorage.setItem("lud-spider-clue-3", "true");

        alert("🕷 TERCEIRA PISTA ENCONTRADA!\n\nVocê reuniu as três pistas do Sentido-Aranha!");

        const clues = [
            "lud-spider-clue-1",
            "lud-spider-clue-2",
            "lud-spider-clue-3"
        ];

        if (clues.every(key => localStorage.getItem(key) === "true")) {
            window.registerEvidence(
                5,
                "Protetora do Multiverso",
                "Título exclusivo conquistado por Ludmilla após encontrar as três pistas do Homem-Aranha. Seu Sentido-Aranha está completo!",
                "🕷"
            );

            alert("🏆 MISSÃO CONCLUÍDA!\n\nPROTETORA DO MULTIVERSO\n\nVocê encontrou todos os símbolos!");
        }
    });
}
            gaaraProgress.textContent = "MISSÃO CONCLUÍDA";

            window.unlockInventory();

            if (!localStorage.getItem("lud-gaara-discovered")) {
                localStorage.setItem("lud-gaara-discovered", "true");

                window.registerEvidence(
                    3,
                    "Fragmento da Defesa Absoluta",
                    "Um fragmento simbólico conquistado após resolver os três enigmas de Gaara. Representa proteção, superação e o legado do Quinto Kazekage.",
                    "愛"
                );
            }
        }
    });
}

gaaraShowRiddle();


// EXAME HUNTER — LICENÇA DA LUDMILLA

const hunterSecret = document.querySelector("#hunter-secret");
const hunterScene = document.querySelector("#hunter-scene");
const hunterExit = document.querySelector("#hunter-exit");
const hunterProgress = document.querySelector("#hunter-progress");
const hunterTitle = document.querySelector("#hunter-question-title");
const hunterQuestion = document.querySelector("#hunter-question");
const hunterOptions = document.querySelector("#hunter-options");
const hunterFeedback = document.querySelector("#hunter-feedback");
const hunterNext = document.querySelector("#hunter-next");
const hunterChallenge = document.querySelector("#hunter-challenge");
const hunterResult = document.querySelector("#hunter-result");

const hunterQuestions = [
    {
        title: "DESAFIO 01 — O CRIADOR",
        question: "Quem criou Hunter × Hunter?",
        options: [
            "A) Masashi Kishimoto",
            "B) Yoshihiro Togashi",
            "C) Eiichiro Oda"
        ],
        answer: 1
    },
    {
        title: "DESAFIO 02 — O NEN",
        question: "Qual é o tipo de Nen natural de Gon?",
        options: [
            "A) Reforço",
            "B) Materialização",
            "C) Manipulação"
        ],
        answer: 0
    },
    {
        title: "DESAFIO 03 — O EXAME",
        question: "O que a licença Hunter representa?",
        options: [
            "A) Ser o líder de todos os Hunters",
            "B) Ter acesso às habilidades do Nen automaticamente",
            "C) O reconhecimento oficial como Hunter"
        ],
        answer: 2
    }
];

let hunterStep = 0;

function hunterShowQuestion() {
    const question = hunterQuestions[hunterStep];

    hunterProgress.textContent = `DESAFIO ${hunterStep + 1} DE 3`;
    hunterTitle.textContent = question.title;
    hunterQuestion.textContent = question.question;
    hunterFeedback.textContent = "";
    hunterNext.classList.add("hidden");
    hunterOptions.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "hunter-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            if (index === question.answer) {
                hunterFeedback.textContent = "Resposta correta! Desafio concluído.";
                hunterOptions.querySelectorAll("button").forEach(item => {
                    item.disabled = true;
                });
                button.classList.add("correct");
                hunterNext.classList.remove("hidden");
            } else {
                hunterFeedback.textContent = "Resposta incorreta! Tente novamente.";
            }
        });

        hunterOptions.appendChild(button);
    });
}

if (hunterSecret && hunterScene) {
    hunterSecret.addEventListener("click", () => {
        hunterScene.classList.remove("hidden");
    });
}

if (hunterExit) {
    hunterExit.addEventListener("click", () => {
        hunterScene.classList.add("hidden");
    });
}

if (hunterNext) {
    hunterNext.addEventListener("click", () => {
        hunterStep++;

        if (hunterStep < hunterQuestions.length) {
            hunterShowQuestion();
        } else {
            hunterChallenge.classList.add("hidden");
            hunterResult.classList.remove("hidden");
            hunterProgress.textContent = "EXAME CONCLUÍDO";

            window.unlockInventory();

            if (!localStorage.getItem("lud-hunter-discovered")) {
                localStorage.setItem("lud-hunter-discovered", "true");

                window.registerEvidence(
                    4,
                    "Licença Hunter — Ludmilla",
                    "Licença oficial conquistada após superar os três desafios da Associação Hunter.",
                    "✦"
                );
            }
        }
    });
}

hunterShowQuestion();
// SPIDER-MAN — SENTIDO-ARANHA

if (spiderEmblem) {
    spiderEmblem.setAttribute("role", "button");
    spiderEmblem.setAttribute("tabindex", "0");
    spiderEmblem.setAttribute("aria-label", "Investigar emblema misterioso");

    spiderEmblem.addEventListener("click", () => {
        spiderEmblem.classList.remove("spider-sense");

        void spiderEmblem.offsetWidth;

        spiderEmblem.classList.add("spider-sense");

        setTimeout(() => {
            spiderEmblem.classList.remove("spider-sense");

            if (!localStorage.getItem("lud-spider-discovered")) {
                localStorage.setItem("lud-spider-discovered", "true");

                window.unlockInventory();

                window.registerEvidence(
                    5,
                    "Sentido-Aranha",
                    "Um emblema misterioso revelou uma nova habilidade. A investigação do Homem-Aranha começou.",
                    "🕷"
                );
            }
        }, 2500);
    });
}
// SPIDER-MAN — PRIMEIRA PISTA

const spiderClueOne = document.querySelector(".art-moon");

if (spiderClueOne) {
    spiderClueOne.classList.add("spider-clue");

    spiderClueOne.setAttribute("role", "button");
    spiderClueOne.setAttribute("tabindex", "0");
    spiderClueOne.setAttribute("aria-label", "Investigar símbolo misterioso");

    spiderClueOne.addEventListener("click", () => {
        if (localStorage.getItem("lud-spider-clue-1")) return;

        localStorage.setItem("lud-spider-clue-1", "true");

        spiderClueOne.classList.add("spider-clue-found");

        alert("🕷 PRIMEIRA PISTA ENCONTRADA!\n\nO sentido-aranha detectou algo...");
    });
}
// PALMEIRAS — PRIMEIRA PISTA

const palmeirasClueOne = document.querySelector(".art-rose");

if (palmeirasClueOne) {
    palmeirasClueOne.classList.add("palmeiras-clue");

    palmeirasClueOne.setAttribute("role", "button");
    palmeirasClueOne.setAttribute("tabindex", "0");
    palmeirasClueOne.setAttribute("aria-label", "Investigar símbolo verde");

    palmeirasClueOne.addEventListener("click", () => {
        if (localStorage.getItem("lud-palmeiras-clue-1")) return;

        localStorage.setItem("lud-palmeiras-clue-1", "true");

        alert(
            "💚 PRIMEIRA PISTA ENCONTRADA!\n\n" +
            "Uma história de glórias começou em 1914...\n" +
            "Mas qual é o próximo segredo?"
        );
    });
}

const palmeirasSignature = document.querySelector(".letter-signature");

if (palmeirasSignature) {
    palmeirasSignature.classList.add("palmeiras-clue");

    palmeirasSignature.addEventListener("click", () => {
        if (localStorage.getItem("lud-palmeiras-clue-2") === "true") return;

        localStorage.setItem("lud-palmeiras-clue-2", "true");
        alert("Pista 2/3: a primeira página da história alviverde foi escrita em 1914.");
    });
}

// PALMEIRAS — TERCEIRA PISTA E DESAFIO FINAL
const palmeirasTitle = inventoryAccess.querySelector(".inventory-text strong");
const palmeirasPanel = document.createElement("div");
palmeirasPanel.style.cssText = "padding:12px; text-align:center;";
inventoryAccess.insertAdjacentElement("afterend", palmeirasPanel);

function updatePalmeirasPanel() {
    const ready = [1, 2].every(n =>
        localStorage.getItem(`lud-palmeiras-clue-${n}`) === "true"
    );
    const done = localStorage.getItem("lud-palmeiras-discovered") === "true";
    palmeirasTitle?.classList.toggle("palmeiras-final-clue", ready && !done);
    palmeirasPanel.hidden = !ready || done;
}

palmeirasPanel.innerHTML = `
    <button type="button" id="palmeiras-start">Desafio Alviverde</button>
    <form hidden>
        <p>Qual é o nome do estádio do Palmeiras?</p>
        <input aria-label="Resposta" required>
        <button type="submit">Responder</button>
        <p role="status"></p>
    </form>
`;
const palmeirasForm = palmeirasPanel.querySelector("form");
const palmeirasFeedback = palmeirasForm.querySelector("[role=status]");

palmeirasPanel.querySelector("#palmeiras-start").addEventListener("click", () => {
    palmeirasForm.hidden = false;
    palmeirasForm.querySelector("input").focus();
});

palmeirasForm.addEventListener("submit", event => {
    event.preventDefault();
    const answer = palmeirasForm.querySelector("input").value.trim()
        .toLowerCase().replace(/\\s+/g, " ");
    if (answer !== "allianz parque") {
        palmeirasFeedback.textContent = "Ainda não! Dica: começa com A.";
        return;
    }
    window.unlockInventory();
    window.registerEvidence(6, "Operação Alviverde",
        "Recompensa por concluir o desafio do Palmeiras.", "🟢");
    localStorage.setItem("lud-palmeiras-clue-3", "true");
    localStorage.setItem("lud-palmeiras-discovered", "true");
    updatePalmeirasPanel();
    alert("Missão concluída! Item 6 desbloqueado.");
});

palmeirasTitle?.addEventListener("click", updatePalmeirasPanel);
document.querySelector(".art-rose")?.addEventListener("click", updatePalmeirasPanel);
document.querySelector(".letter-signature")?.addEventListener("click", updatePalmeirasPanel);
updatePalmeirasPanel();


// OPERAÇÃO DO PLANALTO
const planaltoButton = document.createElement("button");
planaltoButton.type = "button";
planaltoButton.className = "planalto-button";
planaltoButton.textContent = "★";
planaltoButton.setAttribute("aria-label", "Operação do Planalto");
planaltoButton.title = "Operação do Planalto";
inventoryAccess.insertAdjacentElement("afterend", planaltoButton);

const planaltoDialog = document.createElement("dialog");
planaltoDialog.className = "planalto-dialog";
planaltoDialog.innerHTML = `
    <img src="${import.meta.env.BASE_URL}images/optimized/lula.webp" alt="Luiz Inácio Lula da Silva">
    <h2>Operação do Planalto</h2>
    <p>Missão cumprida. O selo do Planalto é seu!</p>
    <small>Foto: Ricardo Stuckert ·
        <a href="https://creativecommons.org/licenses/by/2.0/"
           target="_blank" rel="noopener noreferrer">CC BY 2.0</a>
    </small>
    <button type="button">Fechar</button>
`;
document.body.appendChild(planaltoDialog);

planaltoButton.addEventListener("click", () => {
    planaltoDialog.showModal();
    if (localStorage.getItem("lud-planalto-discovered") !== "true") {
        window.unlockInventory();
        window.registerEvidence(
            7,
            "Selo do Planalto",
            "Uma lembrança da Operação do Planalto.",
            "★"
        );
        localStorage.setItem("lud-planalto-discovered", "true");
    }
});

planaltoDialog.querySelector("button").addEventListener("click", () => {
    planaltoDialog.close();
});
