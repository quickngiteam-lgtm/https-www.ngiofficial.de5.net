(() => {
  const launcher = document.querySelector(".ngi-whatsapp-help");
  if (!launcher) return;

  const root = new URL(".", document.currentScript.src);
  const whatsapp = launcher.href;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("support-chat.css?v=2", root);
  stylesheet.addEventListener("load", start, { once: true });
  document.head.append(stylesheet);

  function start() {
    const topics = [
      {
        question: "How do I join NGI Membership?",
        match: /\b(join|membership|member|members|register|registration|sign up)\b/,
        answer: "To join NGI, fill out the Membership Application Form and submit it for review. Membership is voluntary.",
        link: ["Open the Membership Form", "membership/#membership-title"]
      },
      {
        question: "How can I volunteer with UFAQ?",
        match: /\b(ufaq|volunteer|volunteers|volunteering|opportunity)\b/,
        answer: "Visit the UFAQ opportunity page for programme details and the volunteer application.",
        link: ["View the UFAQ opportunity", "apply-for-ufaq-project-voluntarily/"]
      },
      {
        question: "What is NGI?",
        match: /\b(ngi|about|mission|vision|initiative)\b/,
        answer: "Next Generation Initiative (NGI) is an independent, student-led initiative focused on empowering youth and transforming communities.",
        link: ["Learn about NGI", "about/"]
      },
      {
        question: "How do I contact the NGI team?",
        match: /\b(contact|support|whatsapp|email|phone|team|agent|human|rabta)\b/,
        answer: "Choose Talk to a Live Agent above to contact the NGI team, or email ngiactivities@outlook.com."
      }
    ];
    const toggle = document.createElement("button");
    toggle.className = launcher.className + " ngi-chat-toggle";
    toggle.type = "button";
    toggle.innerHTML = `
      <svg class="ngi-chat-icon" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
        <path d="M7 21v-4a13 13 0 0 1 26 0v9c0 5-3 8-8 8h-3" fill="none" stroke="#174975" stroke-width="2.7" stroke-linecap="round"/>
        <rect x="3" y="16" width="7" height="10" rx="3.5" fill="#4287de"/>
        <rect x="30" y="16" width="7" height="10" rx="3.5" fill="#6654cd"/>
        <rect x="8" y="10" width="24" height="20" rx="10" fill="#dce9f8"/>
        <rect x="11" y="14" width="18" height="12" rx="6" fill="#103e72"/>
        <circle cx="17" cy="20" r="1.8" fill="#74b8ff"/>
        <circle cx="23" cy="20" r="1.8" fill="#b0a3ff"/>
        <rect x="17" y="31" width="8" height="6" rx="3" fill="#174975"/>
      </svg>
      Chat With Us`;
    toggle.setAttribute("aria-controls", "ngi-support-chat");
    toggle.setAttribute("aria-expanded", "false");

    const panel = document.createElement("section");
    panel.id = "ngi-support-chat";
    panel.className = "ngi-chat";
    panel.inert = true;
    panel.setAttribute("aria-labelledby", "ngi-chat-title");
    panel.innerHTML = `
      <header class="ngi-chat-header">
        <h2 id="ngi-chat-title">NGI AI Assistant</h2>
        <button type="button" class="ngi-chat-close" aria-label="Close support chat">×</button>
      </header>
      <a class="ngi-chat-human" target="_blank" rel="noopener noreferrer">Talk to a Live Agent</a>
      <div class="ngi-chat-log" role="log" aria-label="Chat messages" aria-live="polite"></div>
      <div class="ngi-chat-typing" role="status" hidden><span aria-hidden="true"><i></i><i></i><i></i></span> Typing…</div>
      <div class="ngi-chat-suggestions" role="group" aria-label="Suggested questions"></div>
      <form class="ngi-chat-form">
        <input aria-label="Your question" placeholder="Type a question…" maxlength="300" required>
        <button type="submit">Send</button>
      </form>`;

    const log = panel.querySelector(".ngi-chat-log");
    const typing = panel.querySelector(".ngi-chat-typing");
    const form = panel.querySelector("form");
    const input = form.querySelector("input");
    const send = form.querySelector("button");
    const close = panel.querySelector(".ngi-chat-close");
    const suggestions = panel.querySelector(".ngi-chat-suggestions");
    panel.querySelector(".ngi-chat-human").href = whatsapp;
    for (const topic of topics) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = topic.question;
      button.addEventListener("click", () => ask(topic.question, topic));
      suggestions.append(button);
    }
    launcher.replaceWith(toggle);
    toggle.before(panel);

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      if (!open) toggle.focus();
      panel.inert = !open;
      panel.classList.toggle("is-open", open);
      if (open) close.focus({ preventScroll: true });
    }

    function addMessage(text, className, link) {
      const message = document.createElement("p");
      message.className = "ngi-chat-message " + className;
      message.textContent = text;
      if (link) {
        const anchor = document.createElement("a");
        anchor.textContent = link[0];
        anchor.href = new URL(link[1], root);
        message.append(anchor);
      }
      log.append(message);
      log.scrollTop = log.scrollHeight;
    }

    async function animateReply(text) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const preview = document.createElement("p");
      preview.className = "ngi-chat-message is-assistant";
      preview.setAttribute("aria-hidden", "true");
      log.append(preview);
      const words = text.match(/\S+\s*/g);
      for (const word of words) {
        preview.textContent += word;
        log.scrollTop = log.scrollHeight;
        await new Promise(resolve => window.setTimeout(resolve, 65));
      }
      preview.remove();
    }

    function ask(question, suggestedTopic) {
      if (!question || send.disabled) return;
      input.value = "";
      addMessage(question, "is-user");
      typing.hidden = false;
      send.disabled = true;
      for (const button of suggestions.children) button.disabled = true;
      const normalized = question.toLowerCase().replace(/[^a-z0-9]+/g, " ");
      const topic = suggestedTopic || topics.find(item => item.match.test(normalized));
      window.setTimeout(async () => {
        typing.hidden = true;
        const reply = topic?.answer || "I can help with NGI membership, UFAQ volunteering, and contact details. For other questions, choose Talk to a Live Agent above.";
        await animateReply(reply);
        addMessage(reply, "is-assistant", topic?.link);
        send.disabled = false;
        for (const button of suggestions.children) button.disabled = false;
      }, 5000);
    }

    toggle.addEventListener("click", () => setOpen(panel.inert));
    close.addEventListener("click", () => setOpen(false));
    panel.addEventListener("keydown", event => {
      if (event.key === "Escape") setOpen(false);
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      ask(input.value.trim());
    });
  }
})();
