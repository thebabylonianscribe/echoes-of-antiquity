(function () {
  "use strict";
  const questions = [
    { question: "Which sign is read LUGAL?", options: ["𒈗", "𒌷", "𒊺"], answer: 0, explanation: "𒈗 is LUGAL, commonly glossed as king or ruler." },
    { question: "Which sign can mean city or town?", options: ["𒀀", "𒌷", "𒈗"], answer: 1, explanation: "𒌷 is URU, with introductory meanings including city and town." },
    { question: "Which sign is associated with barley or grain?", options: ["𒊺", "𒀀", "𒌷"], answer: 0, explanation: "𒊺 is ŠE, commonly associated with barley or grain." },
    { question: "Which sign is read A and glossed as water?", options: ["𒈗", "𒊺", "𒀀"], answer: 2, explanation: "𒀀 is A, with the introductory gloss water." }
  ];
  const $ = id => document.getElementById(id);
  const title = $("challenge-title"), options = $("challenge-options"), feedback = $("challenge-feedback"), next = $("challenge-next"), counter = $("question-counter"), fill = $("challenge-progress-fill"), panel = $("challenge"), result = $("challenge-result");
  if (!title || !options || !next) return;
  let current = 0, score = 0, answered = false;
  function render() {
    const q = questions[current]; answered = false;
    counter.textContent = `Question ${current + 1} of ${questions.length}`;
    fill.style.width = `${current / questions.length * 100}%`;
    title.textContent = q.question; feedback.textContent = "Choose the matching cuneiform sign."; feedback.className = "challenge-feedback";
    next.disabled = true; next.textContent = current === questions.length - 1 ? "See my result →" : "Next question →"; options.replaceChildren();
    q.options.forEach((sign, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "challenge-option sign-option"; b.textContent = sign; b.lang = "sux"; b.setAttribute("aria-label", `Cuneiform option ${i + 1}`);
      b.addEventListener("click", () => {
        if (answered) return; answered = true; const correct = i === q.answer; if (correct) score++;
        [...options.children].forEach((el, j) => { el.disabled = true; if (j === q.answer) el.classList.add("is-correct"); else if (j === i) el.classList.add("is-incorrect"); });
        feedback.textContent = `${correct ? "Correct. " : "Not quite. "}${q.explanation}`; feedback.classList.add(correct ? "is-correct" : "is-incorrect"); next.disabled = false;
      }); options.appendChild(b);
    });
  }
  function finish() {
    panel.hidden = true; result.hidden = false; fill.style.width = "100%";
    $("result-title").textContent = score === questions.length ? "Excellent work." : score >= 2 ? "Good work." : "Keep exploring.";
    $("result-score").textContent = `${score} out of ${questions.length} correct`;
    $("result-message").textContent = "You identified individual sign values using the vocabulary guide. Remember: real cuneiform texts require attention to language, grammar, period and context.";
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  next.addEventListener("click", () => { if (!answered) return; if (current === questions.length - 1) finish(); else { current++; render(); } });
  $("challenge-restart").addEventListener("click", () => { current = 0; score = 0; result.hidden = true; panel.hidden = false; render(); panel.scrollIntoView({ behavior: "smooth", block: "start" }); });
  render();
})();
