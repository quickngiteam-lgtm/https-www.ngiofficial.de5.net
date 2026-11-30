(() => {
  const launcher = document.querySelector(".ngi-whatsapp-help");
  if (!launcher) return;

  const root = new URL(".", document.currentScript.src);
  const whatsapp = launcher.href;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("support-chat.css?v=3", root);
  stylesheet.addEventListener("load", start, { once: true });
  document.head.append(stylesheet);

  function start() {
    const membership = ["Open the Membership Form", "membership/#membership-title"];
    const ufaq = ["View the UFAQ opportunity", "apply-for-ufaq-project-voluntarily/"];
    const contact = ["Choose Talk to a Live Agent above to reach the NGI team, or email ngiactivities@outlook.com."];
    const clarify = ["Do you mean NGI membership or the UFAQ volunteer programme?"];

    // Public facts only. Chat never reads page HTML, configuration, or submissions at runtime.
    const publicPages = [
      {
        match: /\b(donat\w*|contribut\w*|fundraising|fund rais\w*|financial transparency|chanda|atiya)\b|عطیہ|चंदा/u,
        reply: ["The NGI homepage says contributions support grassroots programmes and describes its commitment to financial transparency. For official contribution instructions, choose Talk to a Live Agent.", ["Visit the NGI homepage", "./"]]
      },
      {
        match: /\b(girls? education|girls? (can |should )?(go to school|learn)|educat\w* (a )?girls?|girls? schooling|larkiy\w* ki taleem)\b|لڑکیوں کی تعلیم|लड़कियों की शिक्षा/u,
        reply: ["NGI’s girls’ education campaign calls for safe, inclusive, quality learning and for removing barriers that keep girls from education in Pakistan.", ["Read the girls’ education campaign", "./#girls-education-title"]]
      },
      {
        match: /\b(visions?|missions?|goals?|guiding principles|maqsad|maqsat)\b|مقصد|उद्देश्य/u,
        reply: ["NGI’s vision is an educated, empowered, inclusive and socially responsible society. Its mission is to empower youth through education, awareness, leadership development, critical thinking, community engagement and collaboration.", ["Read Vision & Mission", "vision-mission/"]]
      },
      {
        match: /\b(founder|president|secretary|program(?:me)? director|media coordinator|leadership|core team|founding team|who leads|who runs|sadar)\b|قیادت|नेतृत्व/u,
        reply: ["NGI’s Founding Leadership page lists the core team and their public roles.", ["See NGI Founding Leadership", "leadership/"]]
      },
      {
        match: /\b(where is ngi|where .* based|based in|location|mirpurkhas|mirpur khas|headquarters|ngi kahan|ngi kaha)\b|کہاں|कहाँ/u,
        reply: ["NGI is based in Mirpurkhas, Sindh, Pakistan, and works with both rural and urban youth.", ["Read About NGI", "about/"]]
      },
      {
        match: /\b(registered ngo|legal status|registered organi[sz]ation|how (does ngi|do you) work|how we work|collaborat\w*|partnerships?|partners?)\b|شراکت|साझेदारी/u,
        reply: ["NGI is an independent, student-led initiative. It collaborates with NGOs registered in Pakistan on youth and community programmes. Those partnerships do not mean NGI itself is a registered NGO.", ["Read how NGI works", "about/"]]
      },
      {
        match: /\b(ufaq|ufak|ufaaq)\b.*\b(themes?|focus|topics?|activities|areas?)\b|\b(themes?|focus|topics?|activities|areas?)\b.*\b(ufaq|ufak|ufaaq)\b/u,
        reply: ["UFAQ lists four themes: Social Awareness, Peace and Civic Education, Human Rights, and Democracy and Youth Participation.", ufaq]
      }
    ];
    const publicRoles = [
      [/\bvice president\b/, "Muhammad Ayoub", "Vice President"],
      [/\bjoint secretary\b/, "Muhammad Junaid", "Joint Secretary"],
      [/\bgeneral secretary\b/, "Farooq Ahmed", "General Secretary"],
      [/\bprogram(?:me)? director\b/, "Ikhlaque Ahmed", "Program Director"],
      [/\bmedia coordinator\b/, "Mehak Kumbhar", "Media Coordinator"],
      [/\b(founder|president|who leads ngi|who runs ngi)\b/, "Zain Ul Abdin", "Founder and President"]
    ];
    const privateRequest = /\b(passwords?|passcodes?|api keys?|access tokens?|secret keys?|private keys?|credentials?|source code|server config|backend (config|settings)|internal (records?|data|logs?|files?)|applicant (list|records?|data)|form submissions|submitted (forms|data|records?)|database|admin (panel|login|password)|personal (records?|data|details|phone|email)|bank (account|details)|cnic|national id)\b|پاس ورڈ|شناختی کارڈ|पासवर्ड|आधार/u;

    const answers = {
      membership: {
        apply: ["Open the Membership Application Form, fill in the required fields, accept the notice and declarations, then submit it for review.", membership],
        requirements: ["The form asks for your name, email, Pakistani mobile number, district, city, education, area of interest and reason for joining. It also requires accepting the notice and confirming consent and accuracy.", membership],
        pay: ["NGI membership is voluntary. NGI currently provides no salary, stipend, honorarium or financial benefits, and membership does not guarantee employment.", membership],
        status: ["After submission, save your application reference number. The NGI team reviews applications and contacts applicants about next steps. For a specific application, choose Talk to a Live Agent.", membership],
        cv: ["The Membership Application Form has no CV upload field. The membership notice says interested individuals may submit a CV for consideration. Ask the NGI team how to share it.", membership]
      },
      ufaq: {
        apply: ["Open the UFAQ opportunity page and choose Apply. Complete the volunteer form and submit it for the team to review.", ufaq],
        about: ["UFAQ is a youth-led programme by Amarta Peace Foundation, implemented in partnership with NGI.", ufaq],
        requirements: ["The UFAQ form requires a CV and emergency contact details. Applicants under 18 also need parent or guardian consent.", ufaq],
        pay: ["UFAQ participation is voluntary and does not entitle volunteers to salary, stipend, travel allowance or other compensation. Any benefit must be in the written programme policy or agreement.", ufaq],
        status: ["The UFAQ team reviews submissions and contacts applicants on the WhatsApp number or email they provided. For an update about your own application, choose Talk to a Live Agent.", ufaq],
        cv: ["The UFAQ form requires a CV or résumé up to 500 KB. Accepted formats are PDF, DOC, DOCX, JPG and PNG.", ufaq],
        age: ["UFAQ applicants under 18 need parent or guardian consent. See the UFAQ application form for the guardian details it asks for.", ufaq]
      }
    };
    const topics = [
      { question: "How do I join NGI Membership?", area: "membership", reply: answers.membership.apply },
      { question: "How can I volunteer with UFAQ?", area: "ufaq", reply: answers.ufaq.apply },
      { question: "What details do I need for membership?", area: "membership", reply: answers.membership.requirements },
      { question: "Is NGI membership paid?", area: "membership", reply: answers.membership.pay }
    ];
    const areaWords = {
      membership: ["membership", "member", "members", "membship", "rukniyat", "رکنیت", "सदस्यता"],
      ufaq: ["ufaq", "ufak", "ufaqh", "ufaaq", "volunteer", "volunteering", "volunteers", "razakar", "رضاکار", "वालंटियर"]
    };
    const intents = {
      fee: /\b(fees?|charges?|costs?|free|muft|paisa dena|paise dene)\b|فیس|फीस|शुल्क/u,
      deadline: /\b(deadline|last date|closing date|kab tak|aakhri tareekh|last day|close date)\b|آخری تاریخ|अंतिम तारीख/u,
      status: /\b(status|reference|tracking|track|response|next steps|after submi\w*|submitted|already applied|confirmation|reply kab|jawab kab)\b|حیثیت|स्थिति/u,
      pay: /\b(paid|pay|payment|salary|stipend|allowance|compensation|wage|tankha[h]?|tankhwah|muawza|honorarium|benefits?|job|employment|paise mil|paisa mil)\b|تنخواہ|وظیفہ|वेतन|सैलरी/u,
      cv: /\b(cv|resume|résumé|500 kb|file size)\b|سی وی|रिज्यूमे/u,
      age: /\b(age|under 18|minor|guardian|parent|umar)\b|عمر|उम्र/u,
      requirements: /\b(requirements?|required|eligible|eligibility|documents?|criteria|details|zaroori|kya chahiye|kaun apply|kon apply)\b|ضروری|दस्तावेज़|पात्रता/u,
      apply: /\b(join\w*|apply\w*|applications?|submit|register\w*|registration|sign up|form|kaise|kesay|kese|kaisay|kaysay)\b|درخواست|شامل|आवेदन|जुड़/u
    };
    let lastArea;

    function nearWord(word, expected) {
      if (word === expected) return true;
      if (expected.length < 6 || !/^[a-z]+$/.test(word) || Math.abs(word.length - expected.length) > 1) return false;
      let index = 0;
      while (word[index] === expected[index]) index++;
      if (word.length === expected.length) {
        return word.slice(index + 1) === expected.slice(index + 1) ||
          (word[index] === expected[index + 1] && word[index + 1] === expected[index] &&
            word.slice(index + 2) === expected.slice(index + 2));
      }
      const longer = word.length > expected.length ? word : expected;
      const shorter = word.length > expected.length ? expected : word;
      return longer.slice(index + 1) === shorter.slice(index);
    }

    function findReply(question) {
      const text = question.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
      if (privateRequest.test(text)) {
        return ["This chat shares approved public information only. It can’t access private records, credentials, or form submissions. For help, choose Talk to a Live Agent."];
      }
      const words = text.split(" ");
      const areas = Object.entries(areaWords).filter(([, terms]) =>
        words.some(word => terms.some(term => nearWord(word, term)))
      ).map(([area]) => area);
      if (/^(hi|hello|hey|salam|assalam o alaikum|السلام علیکم|नमस्ते)$/u.test(text)) {
        return ["Hello! I can help with NGI membership, UFAQ volunteering, and application questions."];
      }
      if (/\b(privacy|data use|data usage|who can see|how (do you|does ngi) use my (data|information))\b|رازداری|गोपनीयता/u.test(text)) {
        if (areas.length > 1) return clarify;
        if (areas[0] === "ufaq") return ["The public UFAQ notice says application information is used for volunteer selection, communication and programme records. Access is limited to authorized NGI team members and, where needed, Amarta Peace Foundation.", ufaq];
        if (areas[0] === "membership") return ["The Membership Form says NGI uses the information to review your application and contact you about membership.", membership];
        return clarify;
      }
      const role = !areas.length && publicRoles.find(([match]) => match.test(text));
      if (role) return ["NGI’s Founding Leadership page lists " + role[1] + " as " + role[2] + ".", ["See NGI Founding Leadership", "leadership/"]];
      const publicReply = publicPages.find(page => page.match.test(text));
      if (publicReply && (!areas.length || publicReply.reply[1] === ufaq)) return publicReply.reply;
      if (/\b(contact|whatsapp|email|phone number|live agent|human|rabta)\b|رابطہ|संपर्क/u.test(text)) return contact;
      if (/\b(error|failed|stuck|not working|can t submit|cannot submit|submit nahi|not submitting)\b|خرابی|त्रुटि/u.test(text)) {
        return ["Check the form’s error message and the fields marked required. If it still fails, choose Talk to a Live Agent and share the error text without personal details."];
      }
      const intent = Object.keys(intents).find(key => intents[key].test(text));
      const about = /^(ngi|ufaq|ufak)$|\b(what is|about|full form|stand for|kya hai|kia hai)\b|کیا ہے|क्या है/u.test(text);
      if (areas.length > 1) return clarify;
      if (intent === "apply" && (/\bngi\b/.test(text) || (!lastArea && /^join$/.test(text))) && !areas.length) {
        areas.push("membership");
      }
      const area = areas[0] || ((intent || /^(yes|haan|han|جی|हाँ)$/u.test(text)) ? lastArea : undefined);
      if (areas[0]) lastArea = areas[0];
      if (intent === "fee" || intent === "deadline") {
        const detail = intent === "fee" ? "fee information" : "a current deadline";
        return area ? ["I don’t have confirmed " + detail + " for this application. Please check with the NGI team using Talk to a Live Agent.", area === "ufaq" ? ufaq : membership] : clarify;
      }
      if (intent && !area) return clarify;
      if (area) {
        if (intent) return answers[area][intent] || ["I don’t have confirmed information on that requirement. Please check the official form or ask the NGI team.", area === "ufaq" ? ufaq : membership];
        if (about && area === "ufaq") return answers.ufaq.about;
        if (words.length <= 2) return answers[area].apply;
      }
      if (about && /\bngi\b|این جی آئی|एनजीआई/u.test(text) && !area) {
        return ["NGI stands for Next Generation Initiative, an independent, student-led youth initiative.", ["Learn about NGI", "about/"]];
      }
      return ["I couldn’t confirm an answer to that question. Try asking about NGI programmes, our mission, leadership, Membership or UFAQ. You can also choose Talk to a Live Agent."];
    }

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

    const viewport = window.visualViewport;
    function fitViewport() {
      if (!viewport || panel.inert) return;
      const bottom = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      panel.classList.toggle("has-keyboard", bottom > 80);
      panel.style.setProperty("--ngi-chat-keyboard", bottom + "px");
      panel.style.setProperty("--ngi-chat-viewport", viewport.height + "px");
    }
    viewport?.addEventListener("resize", fitViewport);
    viewport?.addEventListener("scroll", fitViewport);

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      if (!open) toggle.focus();
      panel.inert = !open;
      panel.classList.toggle("is-open", open);
      if (open) {
        fitViewport();
        close.focus({ preventScroll: true });
      }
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
      if (suggestedTopic) lastArea = suggestedTopic.area;
      const [reply, link] = suggestedTopic?.reply || findReply(question);
      window.setTimeout(async () => {
        typing.hidden = true;
        await animateReply(reply);
        addMessage(reply, "is-assistant", link);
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
