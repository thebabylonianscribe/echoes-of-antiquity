(function () {
  "use strict";

  const $ = id => document.getElementById(id);

  const title = $("challenge-title");
  const options = $("challenge-options");
  const feedback = $("challenge-feedback");
  const next = $("challenge-next");
  const counter = $("question-counter");
  const fill = $("challenge-progress-fill");
  const panel = $("challenge");
  const result = $("challenge-result");

  if (!title || !options || !next) return;

  // Questions reference the central Explorer records by ID.
  const questionConfig = [
    {
      target: "U+12217",
      type: "reading",
      options: ["U+12217", "U+12337", "U+122BA"]
    },
    {
      target: "U+12337",
      type: "meaning",
      options: ["U+12000", "U+12337", "U+12217"]
    },
    {
      target: "U+122BA",
      type: "meaning",
      options: ["U+122BA", "U+12000", "U+12337"]
    },
    {
      target: "U+12000",
      type: "reading-meaning",
      options: ["U+12217", "U+122BA", "U+12000"]
    }
  ];

  let questions = [];
  let current = 0;
  let score = 0;
  let answered = false;

  function buildQuestions() {
    const getSign = id => window.CuneiformLearning.getSign(id);

    return questionConfig.map(config => {
      const target = getSign(config.target);

      if (!target) {
        throw new Error(`Missing cuneiform record: ${config.target}`);
      }

      const choices = config.options.map(id => {
        const sign = getSign(id);

        if (!sign) {
          throw new Error(`Missing cuneiform record: ${id}`);
        }

        return {
          id,
          unicode: sign.unicode
        };
      });

      let question;

      if (config.type === "reading") {
        question = `Which sign is read ${target.name}?`;
      } else if (config.type === "meaning") {
        question = `Which sign is associated with ${target.glosses.slice(0, 2).join(" or ")}?`;
      } else {
        question = `Which sign is read ${target.readings[0].toUpperCase()} and glossed as ${target.glosses[0]}?`;
      }

      const explanation =
        `${target.unicode} is ${target.name}, read ${target.readings.join(" or ")}, ` +
        `with introductory glosses including ${target.glosses.join(" and ")}. ` +
        target.note;

      return {
        question,
        options: choices,
        answer: config.options.indexOf(config.target),
        explanation
      };
    });
  }

  function render() {
    const q = questions[current];
    answered = false;

    counter.textContent = `Question ${current + 1} of ${questions.length}`;
    fill.style.width = `${current / questions.length * 100}%`;

    title.textContent = q.question;
    feedback.textContent = "Choose the matching cuneiform sign.";
    feedback.className = "challenge-feedback";

    next.disabled = true;
    next.textContent = current === questions.length - 1
      ? "See my result →"
      : "Next question →";

    options.replaceChildren();

    q.options.forEach((sign, i) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "challenge-option sign-option";
      button.textContent = sign.unicode;
      button.lang = "sux";
      button.setAttribute("aria-label", `Cuneiform option ${i + 1}`);

      button.addEventListener("click", () => {
        if (answered) return;

        answered = true;

        const correct = i === q.answer;
        if (correct) score++;

        [...options.children].forEach((element, index) => {
          element.disabled = true;

          if (index === q.answer) {
            element.classList.add("is-correct");
          } else if (index === i) {
            element.classList.add("is-incorrect");
          }
        });

        feedback.textContent =
          `${correct ? "Correct. " : "Not quite. "}${q.explanation}`;

        feedback.classList.add(
          correct ? "is-correct" : "is-incorrect"
        );

        next.disabled = false;
      });

      options.appendChild(button);
    });
  }

  function finish() {
    panel.hidden = true;
    result.hidden = false;
    fill.style.width = "100%";

    $("result-title").textContent =
      score === questions.length
        ? "Excellent work."
        : score >= 2
          ? "Good work."
          : "Keep exploring.";

    $("result-score").textContent =
      `${score} out of ${questions.length} correct`;

    $("result-message").textContent =
      "You identified individual sign values using the vocabulary guide. Remember: real cuneiform texts require attention to language, grammar, period and context.";

    result.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  next.addEventListener("click", () => {
    if (!answered) return;

    if (current === questions.length - 1) {
      finish();
    } else {
      current++;
      render();
    }
  });

  $("challenge-restart").addEventListener("click", () => {
    current = 0;
    score = 0;
    result.hidden = true;
    panel.hidden = false;

    render();

    panel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // Wait until the Explorer datasets are available.
  if (!window.CuneiformLearning) {
    feedback.textContent = "Cuneiform Learning could not be initialized. Please reload the page.";
    next.disabled = true;
    return;
  }

  window.CuneiformLearning.ready.then(data => {
    if (!data) {
      feedback.textContent = "Cuneiform data could not be loaded. Please reload the page.";
      next.disabled = true;
      return;
    }

    try {
      questions = buildQuestions();
      render();
    } catch (error) {
      console.error("Ancient Message Challenge:", error);
      feedback.textContent = "Some cuneiform records are unavailable.";
      next.disabled = true;
    }
  });
})();
