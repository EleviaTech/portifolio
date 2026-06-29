const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const leadForm = document.querySelector("[data-lead-form]");
const formFeedback = document.querySelector("[data-form-feedback]");
const assistantToggle = document.querySelector("[data-assistant-toggle]");
const assistantClose = document.querySelector("[data-assistant-close]");
const assistantWidget = document.querySelector("[data-assistant-widget]");
const assistantMessages = document.querySelector("[data-assistant-messages]");
const assistantForm = document.querySelector("[data-assistant-form]");

const assistantAnswers = {
  avaliacao:
    "A avaliação dura em média 45 minutos. A equipe faz anamnese, fotos técnicas e indica um plano de tratamento de acordo com sua pele, rotina e objetivo.",
  valores:
    "Os valores variam conforme a tecnologia, área tratada e número de sessões. Na demo, os protocolos começam em R$ 390 e os planos combinados são definidos após avaliação.",
  dor:
    "A maioria dos protocolos é pouco desconfortável. Quando necessário, usamos preparo específico e ajustamos intensidade para manter segurança e conforto.",
  resultados:
    "Alguns efeitos aparecem nos primeiros dias, como glow e hidratação. Firmeza, textura e manchas costumam evoluir progressivamente nas semanas seguintes.",
  agenda:
    "Atendemos de segunda a sábado, das 8h às 20h. Para agendar, use o botão de WhatsApp ou preencha o formulário no final da página.",
  preparo:
    "Antes da avaliação, evite procedimentos agressivos na pele e traga informações sobre alergias, medicamentos e tratamentos recentes.",
};

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 18);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuToggle?.addEventListener("click", () => {
  const isOpen = mobileNav?.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", Boolean(isOpen));
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

leadForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(leadForm);
  const nome = String(formData.get("nome") || "").trim().split(" ")[0] || "Pronto";
  formFeedback.textContent = `${nome}, sua solicitação foi registrada para esta demo.`;
  leadForm.reset();
});

const openAssistant = () => {
  assistantWidget?.classList.add("is-open");
  assistantToggle?.setAttribute("aria-expanded", "true");
};

const closeAssistant = () => {
  assistantWidget?.classList.remove("is-open");
  assistantToggle?.setAttribute("aria-expanded", "false");
};

const addAssistantMessage = (text, type = "bot") => {
  if (!assistantMessages) return;
  const message = document.createElement("div");
  message.className = `assistant-message ${type}`;
  message.textContent = text;
  assistantMessages.appendChild(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
};

const findAssistantAnswer = (question) => {
  const normalized = question.toLowerCase();

  if (normalized.includes("valor") || normalized.includes("preco") || normalized.includes("preço")) {
    return assistantAnswers.valores;
  }

  if (normalized.includes("dor") || normalized.includes("doi") || normalized.includes("dói")) {
    return assistantAnswers.dor;
  }

  if (normalized.includes("resultado") || normalized.includes("tempo") || normalized.includes("quando")) {
    return assistantAnswers.resultados;
  }

  if (normalized.includes("agenda") || normalized.includes("horario") || normalized.includes("horário")) {
    return assistantAnswers.agenda;
  }

  if (normalized.includes("preparo") || normalized.includes("antes") || normalized.includes("levar")) {
    return assistantAnswers.preparo;
  }

  if (normalized.includes("avaliacao") || normalized.includes("avaliação") || normalized.includes("consulta")) {
    return assistantAnswers.avaliacao;
  }

  return "Posso ajudar com avaliação, valores, dor, resultados, preparo e horários. Para uma resposta personalizada, chame a equipe pelo WhatsApp.";
};

assistantToggle?.addEventListener("click", () => {
  if (assistantWidget?.classList.contains("is-open")) {
    closeAssistant();
  } else {
    openAssistant();
  }
});

assistantClose?.addEventListener("click", closeAssistant);

assistantWidget?.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.getAttribute("data-question");
    const question = button.textContent || "Pergunta";
    addAssistantMessage(question, "user");
    addAssistantMessage(assistantAnswers[key] || findAssistantAnswer(question), "bot");
  });
});

assistantForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = assistantForm.elements.pergunta;
  const question = String(input.value || "").trim();

  if (!question) return;

  addAssistantMessage(question, "user");
  addAssistantMessage(findAssistantAnswer(question), "bot");
  input.value = "";
});

if (window.lucide) {
  window.lucide.createIcons();
}
