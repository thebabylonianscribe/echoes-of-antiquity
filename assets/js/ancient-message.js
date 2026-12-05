(function () {
  "use strict";

  const questions = [
    {
      question: "What was delivered to the storehouse?",
      options: ["Barley", "Copper", "Wool"],
      answer: 0,
      explanation: "The record says that 30 measures of barley arrived from the fields."
    },
    {
      question: "How much barley did the storehouse receive?",
      options: ["10 measures", "20 measures", "30 measures"],
      answer: 2,
      explanation: "The recorded delivery was 30 measures."
    },
    {
      question: "How much barley was issued to workers?",
      options: ["5 measures", "10 measures", "30 measures"],
      answer: 1,
      explanation: "The record states that 10 measures were issued to workers."
    },
    {
      question: "How much barley remained in storage?",
      options: ["10 measures", "20 measures", "30 measures"],
      answer: 1,
      explanation: "30 arrived and 10 were issued, leaving 20 measures."
    },
    {
      question: "What kind of information does this record preserve?",
      options: ["A royal poem", "An account of goods and distribution", "A battle narrative"],
      answer: 1,
      explanation: "It is an administrative-style account of a delivery and the distribution of goods."
    }
  ];

  const questionTitle = document.getElementById("challenge-title");
  const optionsContainer = document.getElementById("challenge-options");
  const feedback = document.getElementById("challenge-feedback");
  const nextButton = document.getElementById("challenge-next");
  const counter = document.getElementById("question-counter");
  const progressFill = document.getElementById("challenge-progress-fill");
  const panel = document.getElementById("challenge");
  const result = document.getElementById("challenge-result");
  const resultTitle = document.getElementById("result-title");
  const resultScore = document.getElementById("result-score");
  const resultMessage = document.getElementById("result-message");
  const restartButton = document.getElementById("challenge-restart");

  if (!questionTitle || !optionsContainer || !nextButton) return;

  let current = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const item = questions[current];
    answered = false;
    counter.textContent = "Question " + (current + 1) + " of " + questions.length;
    progressFill.style.width = (current / questions.length * 100) + "%";
    questionTitle.textContent = item.question;
    feedback.textContent = "Choose the answer supported by the record.";
    feedback.className = "challenge-feedback";
    nextButton.disabled = true;
    nextButton.textContent = current === questions.length - 1 ? "See my result →" : "Next question →";
    optionsContainer.replaceChildren();

    item.options.forEach(function (option, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "challenge-option";
      button.textContent = option;
      button.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        const correct = index === item.answer;
        if (correct) score += 1;

        Array.from(optionsContainer.children).forEach(function (choice, choiceIndex) {
          choice.disabled = true;
          if (choiceIndex === item.answer) choice.classList.add("is-correct");
          else if (choiceIndex === index) choice.classList.add("is-incorrect");
        });

        feedback.textContent = (correct ? "Correct. " : "Not quite. ") + item.explanation;
        feedback.classList.add(correct ? "is-correct" : "is-incorrect");
        nextButton.disabled = false;
      });
      optionsContainer.appendChild(button);
    });
  }

  function showResult() {
    panel.hidden = true;
    result.hidden = false;
    progressFill.style.width = "100%";
    resultTitle.textContent = score === questions.length ? "Excellent work." : score >= 3 ? "Good work." : "Keep exploring.";
    resultScore.textContent = score + " out of " + questions.length + " correct";
    resultMessage.textContent = score === questions.length
      ? "You interpreted every detail correctly. You are reading the record like a careful administrator."
      : "Review the record and try again. Historical interpretation often begins by checking quantities, context and what the evidence actually says.";
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  nextButton.addEventListener("click", function () {
    if (!answered) return;
    if (current === questions.length - 1) {
      showResult();
    } else {
      current += 1;
      renderQuestion();
    }
  });

  restartButton.addEventListener("click", function () {
    current = 0;
    score = 0;
    result.hidden = true;
    panel.hidden = false;
    renderQuestion();
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderQuestion();
})();