(() => {
  const scenarios = [
    {
      tag: "Unexpected delivery fee",
      message: "Parcel update: your delivery is waiting. Pay a small redelivery fee today at example.invalid/track or it will be returned.",
      options: [
        "Open the link quickly so the parcel is not returned.",
        "Check the order independently and contact the carrier using its official app or a known address.",
        "Reply with my address to confirm where it should go."
      ],
      answer: 1,
      explanation: "Unexpected payment demands and urgency are warning signs. Avoid the message link; check the retailer's order page or the carrier's official contact details independently."
    },
    {
      tag: "A familiar name, unusual request",
      message: "From: Team Lead — I'm tied up in a meeting. Buy several gift cards and send me the codes now; I'll explain later.",
      options: [
        "Buy them because the message uses a familiar name.",
        "Ask for the payment card number so the request can be verified.",
        "Verify the request through a separate trusted channel before doing anything."
      ],
      answer: 2,
      explanation: "Impersonation and secrecy pressure are common social-engineering clues. Verify through a known phone number or in-person contact, not by replying to the same message."
    },
    {
      tag: "A sign-in alert",
      message: "Your account will be closed in 30 minutes. Confirm your password and one-time code by replying to this email.",
      options: [
        "Never share a password or one-time code in a message; visit the service through its known app or typed address.",
        "Send only the one-time code; it expires soon anyway.",
        "Forward the code to a colleague to check whether it looks real."
      ],
      answer: 0,
      explanation: "One-time codes are meant for you to enter during a sign-in you initiated. A legitimate support agent should not ask you to disclose a password or authentication code."
    },
    {
      tag: "A file from an unknown sender",
      message: "A new contact sends an unexpected attachment called Invoice_Update.html and says to enable content to view it.",
      options: [
        "Open it on my phone because phones cannot get malware.",
        "Confirm with the supposed sender using a trusted route; do not open unexpected files or enable active content.",
        "Upload it to a public file-sharing site and ask strangers to open it."
      ],
      answer: 1,
      explanation: "Unexpected attachments can contain links or active content. Confirm the context with the sender through a separate channel and follow your organization's reporting process if applicable."
    },
    {
      tag: "A too-good-to-be-true offer",
      message: "A social post promises a guaranteed cash prize. To claim it, message your bank login and pay a processing fee today.",
      options: [
        "Share my login but change the password afterward.",
        "Pay the fee first; a real prize needs a small administration cost.",
        "Treat it as suspicious, do not share credentials or pay, and verify any promotion on the organization's official site."
      ],
      answer: 2,
      explanation: "A guaranteed prize tied to a fee, credentials, and a deadline has several strong warning signs. Do not send money or account details; verify promotions through independently found official channels."
    }
  ];
  const welcome = document.querySelector("#welcome");
  const quiz = document.querySelector("#quiz");
  const result = document.querySelector("#result");
  const options = document.querySelector("#options");
  const explanation = document.querySelector("#explanation");
  const next = document.querySelector("#next");
  let position = 0;
  let score = 0;
  let selected = -1;
  let answered = false;

  function start() {
    position = 0;
    score = 0;
    selected = -1;
    welcome.hidden = true;
    result.hidden = true;
    quiz.hidden = false;
    render();
  }
  function render() {
    const item = scenarios[position];
    document.querySelector("#question-number").textContent = `QUESTION ${position + 1} / ${scenarios.length}`;
    document.querySelector("#score").textContent = `${score} correct`;
    document.querySelector("#progress-bar").style.width = `${(position / scenarios.length) * 100}%`;
    document.querySelector("#scenario-tag").textContent = item.tag;
    document.querySelector("#scenario").textContent = item.message;
    explanation.hidden = true;
    explanation.textContent = "";
    next.disabled = true;
    next.innerHTML = "Choose an answer <span>→</span>";
    selected = -1;
    answered = false;
    options.replaceChildren(...item.options.map((text, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = String.fromCharCode(65 + index);
      const label = document.createElement("span");
      label.textContent = text;
      button.append(letter, label);
      button.addEventListener("click", () => choose(index));
      return button;
    }));
  }
  function choose(index) {
    if (answered) return;
    selected = index;
    [...options.children].forEach((button, buttonIndex) => {
      button.classList.toggle("selected", buttonIndex === index);
      button.querySelector(".letter").textContent = buttonIndex === index ? "✓" : String.fromCharCode(65 + buttonIndex);
    });
    next.disabled = false;
    next.innerHTML = "Check answer <span>→</span>";
  }
  function check() {
    if (selected < 0) return;
    if (!answered) {
      answered = true;
      const item = scenarios[position];
      if (selected === item.answer) score += 1;
      [...options.children].forEach((button, index) => {
        button.disabled = true;
        if (index === item.answer) button.classList.add("correct");
        else if (index === selected) button.classList.add("incorrect");
      });
      document.querySelector("#score").textContent = `${score} correct`;
      explanation.textContent = item.explanation;
      explanation.hidden = false;
      next.innerHTML = position === scenarios.length - 1 ? "See your result <span>→</span>" : "Next scenario <span>→</span>";
      return;
    }
    position += 1;
    if (position < scenarios.length) render();
    else showResult();
  }
  function showResult() {
    quiz.hidden = true;
    result.hidden = false;
    document.querySelector("#progress-bar").style.width = "100%";
    document.querySelector("#final-score").textContent = `${score} / ${scenarios.length}`;
    document.querySelector("#result-title").textContent = score === scenarios.length ? "A thoughtful eye." : "A good habit to build.";
    document.querySelector("#result-copy").textContent = score === scenarios.length
      ? "You spotted the safer next steps in every scenario."
      : "Spotting warning signs takes practice. Slow down, verify independently, and protect your details.";
  }
  document.querySelector("#start").addEventListener("click", start);
  document.querySelector("#restart").addEventListener("click", start);
  next.addEventListener("click", check);
})();
