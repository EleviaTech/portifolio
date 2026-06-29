const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const bookingForm = document.querySelector("[data-booking-form]");
const bookingFeedback = document.querySelector("[data-booking-feedback]");
const assistantToggle = document.querySelector("[data-assistant-toggle]");
const assistantPanel = document.querySelector("[data-assistant-panel]");
const assistantClose = document.querySelector("[data-assistant-close]");
const assistantMessages = document.querySelector("[data-assistant-messages]");
const assistantForm = document.querySelector("[data-assistant-form]");
const phone = "5511999990000";

const whatsappLink = (message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const setHeaderState = () => header?.classList.toggle("is-scrolled", window.scrollY > 16);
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

document.querySelectorAll("[data-service-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    const service = button.dataset.serviceJump;
    const card = document.querySelector(`[data-service-card="${service}"]`);
    card?.scrollIntoView({ behavior: "smooth", block: "center" });
    document.querySelectorAll("[data-service-card]").forEach((item) => item.classList.remove("is-focused"));
    card?.classList.add("is-focused");
    window.setTimeout(() => card?.classList.remove("is-focused"), 1400);
  });
});

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const servico = data.get("servico");
  const profissional = data.get("profissional");
  const horario = data.get("horario");
  const message = `Oi, vim pelo site do Studio Lumina e quero agendar: ${servico}. Preferência: ${profissional}. Melhor janela: ${horario}.`;
  bookingFeedback.innerHTML = `Mensagem pronta. <a href="${whatsappLink(message)}" target="_blank" rel="noopener">Abrir WhatsApp</a>`;
});

const answers = {
  corte: "Para corte, a melhor escolha é o Corte assinatura: começa com leitura de formato, rotina e finalização desejada. Quer algo prático para o dia a dia ou uma mudança mais marcante?",
  cor: "Para iluminar, o ideal é fazer uma consulta de cor antes. Assim a equipe avalia histórico, tom atual e saúde do fio para evitar dano e ajustar expectativa.",
  tratamento: "Se o cabelo está danificado, a sugestão é começar pelo Cronograma Lumina. Ele separa hidratação, nutrição e reconstrução conforme a necessidade do fio.",
  agenda: "Você pode usar a agenda guiada da página ou chamar no WhatsApp. A mensagem já vai com serviço, profissional e melhor horário.",
};

const addAssistantMessage = (text, type = "bot") => {
  const message = document.createElement("div");
  message.className = `assistant-message ${type}`;
  message.textContent = text;
  assistantMessages?.appendChild(message);
  if (assistantMessages) assistantMessages.scrollTop = assistantMessages.scrollHeight;
};

const answerFor = (text) => {
  const normalized = text.toLowerCase();
  if (normalized.includes("corte") || normalized.includes("cortar")) return answers.corte;
  if (normalized.includes("luz") || normalized.includes("mecha") || normalized.includes("cor") || normalized.includes("iluminar")) return answers.cor;
  if (normalized.includes("danificado") || normalized.includes("tratamento") || normalized.includes("hidrata")) return answers.tratamento;
  if (normalized.includes("agenda") || normalized.includes("horário") || normalized.includes("horario") || normalized.includes("marcar")) return answers.agenda;
  return "Me fala se você quer corte, cor, tratamento ou produção para evento. Assim eu te direciono para o melhor serviço e preparo.";
};

assistantToggle?.addEventListener("click", () => {
  const isOpen = assistantPanel?.classList.toggle("is-open");
  assistantToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

assistantClose?.addEventListener("click", () => {
  assistantPanel?.classList.remove("is-open");
  assistantToggle?.setAttribute("aria-expanded", "false");
});

assistantPanel?.querySelectorAll("[data-chat]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.chat;
    addAssistantMessage(button.textContent || "Pergunta", "user");
    addAssistantMessage(answers[key] || answerFor(button.textContent || ""), "bot");
  });
});

assistantForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = assistantForm.elements.message;
  const text = String(input.value || "").trim();
  if (!text) return;
  addAssistantMessage(text, "user");
  addAssistantMessage(answerFor(text), "bot");
  input.value = "";
});

if (window.lucide) {
  window.lucide.createIcons();
}
