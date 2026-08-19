const CONFIG = {
  monograma: "IF",

  nomeAniversariante: "Isabelle Ferreira",

  dataTexto: "19 de setembro de 2026, às 18:30h - Confirmar até dia 5 de setembro",

  dataContagem: "2026-09-19T18:30:00",

  localTexto: "MIXI-HOUSE ESPAÇO PARA FESTAS — R. Vinte e Oito, 49 - Jequitibá, Vespasiano - MG, 33203-513",

  instagramUsuario: "@xviisabelle",

  whatsappNumero: "5531972245473",
  whatsappMensagem: "Olá, confirmo minha presença para o aniversário da Isabelle Ferreira. Informe seu nome completo abaixo:",

  linkLocalizacao: "https://maps.app.goo.gl/Se9t3G4SZhGqGZzk8?g_st=ic",

  sugestoesPresente: [
    "Calçados 37",
    "Blusas M",
    "Calças e shorts 37",
    "Perfumes ",
    "Vestidos ",
    "Caso queira presentear com dinheiro: 31972245473",
  ],
};


document.addEventListener("DOMContentLoaded", () => {
  populateContent();
  setupEnvelope();
  setupGiftsModal();
  startCountdown();
});

/* ---------- Preenche o conteúdo com o CONFIG ---------- */
function populateContent() {
  document.getElementById("monogramText").textContent = CONFIG.monograma;
  document.getElementById("guestName").textContent = CONFIG.nomeAniversariante;
  document.getElementById("dateValue").textContent = CONFIG.dataTexto;
  document.getElementById("locationValue").textContent = CONFIG.localTexto;

  const igHandle = CONFIG.instagramUsuario.replace(/^@/, "");
  document.getElementById("btnInstagram").href = `https://instagram.com/${igHandle}`;

  const waText = encodeURIComponent(CONFIG.whatsappMensagem);
  document.getElementById("btnWhatsapp").href = `https://wa.me/${CONFIG.whatsappNumero}?text=${waText}`;

  document.getElementById("btnLocation").href = CONFIG.linkLocalizacao;

  const giftList = document.getElementById("giftList");
  giftList.innerHTML = "";
  CONFIG.sugestoesPresente.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    giftList.appendChild(li);
  });

  document.title = `Convite de 15 anos — ${CONFIG.nomeAniversariante}`;
}

/* ---------- Abrir envelope e ir para o convite ---------- */
function setupEnvelope() {
  const envelope = document.getElementById("envelope");
  const envelopeScreen = document.getElementById("envelope-screen");
  const inviteScreen = document.getElementById("invite-screen");
  let opened = false;

  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    envelope.classList.add("is-open");

    // aguarda a aba abrir e a carta sair por completo antes de trocar de tela
    setTimeout(() => {
      envelopeScreen.classList.remove("active");
      inviteScreen.classList.add("active");
    }, 1500);
  });

  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      envelope.click();
    }
  });
}

/* ---------- Modal de sugestões de presente ---------- */
function setupGiftsModal() {
  const modal = document.getElementById("giftsModal");
  const openBtn = document.getElementById("btnGifts");

  openBtn.addEventListener("click", () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  modal.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
}

/* ---------- Contagem regressiva ---------- */
function startCountdown() {
  const target = new Date(CONFIG.dataContagem).getTime();
  const els = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    minutes: document.getElementById("cd-minutes"),
    seconds: document.getElementById("cd-seconds"),
  };
  const countdownBox = document.getElementById("countdown");

  if (isNaN(target)) {
    countdownBox.style.display = "none";
    return;
  }

  function tick() {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      els.days.textContent = "00";
      els.hours.textContent = "00";
      els.minutes.textContent = "00";
      els.seconds.textContent = "00";
      clearInterval(timer);
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    els.days.textContent = String(d).padStart(2, "0");
    els.hours.textContent = String(h).padStart(2, "0");
    els.minutes.textContent = String(m).padStart(2, "0");
    els.seconds.textContent = String(s).padStart(2, "0");
  }

  tick();
  const timer = setInterval(tick, 1000);
}
