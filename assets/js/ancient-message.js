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

  if (!title || !options || !next || !panel || !result) return;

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

  function getPrimaryReading(sign) {
    return sign.readings?.find(item =>
      item.language === "Sumerian" &&
      item.type === "logographic"
    ) || sign.readings?.find(item =>
      item.language === "Sumerian"
    ) || sign.readings?.[0];
  }

  function getPrimaryMeanings(sign) {
    const reading = getPrimaryReading(sign);
    return reading?.meanings || [];
  }

  function getSignName(sign) {
    return sign.names?.conventional?.[0] ||
      sign.names?.unicode ||
      sign.id;
  }

  function getResearchNotes(record) {
    return record?.verification_notes || [];
  }

  function buildExplanation(sign, record) {
    const reading = getPrimaryReading(sign);
    const meanings = getPrimaryMeanings(sign);

    let text =
      `${sign.unicode} ${getSignName(sign)}: ` +
      `the introductory lexical reading is ${reading?.form || "not specified"}.`;

    if (meanings.length) {
      text += ` Its introductory meanings include ${meanings.join(", ")}.`;
    }

    const note = reading?.note;
    if (note) {
      text += ` ${note}`;
    }

    const researchNotes = getResearchNotes(record);
    if (researchNotes.length) {
      text += ` Research note: ${researchNotes[0]}`;
    }

    return text;
  }

  function buildQuestions(signs, research) {
    const getSign = id => signs.find(sign => sign.id === id);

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
          unicode: sign.unicode,
          name: getSignName(sign)
        };
      });

      const reading = getPrimaryReading(target);
      const meanings = getPrimaryMeanings(target);
      const primaryMeaning = meanings[0] || "its introductory value";

      let question;

      if (config.type === "reading") {
        question = `Which sign has the introductory reading ${reading?.form || getSignName(target)}?`;
      } else if (config.type === "meaning") {
        question = `Which sign has the introductory meaning “${primaryMeaning}”?`;
      } else {
        question =
          `Which sign has the introductory reading ${reading?.form || getSignName(target)} ` +
          `and the meaning “${primaryMeaning}”?`;
      }

      return {
        question,
        options: choices,
        answer: config.options.indexOf(config.target),
        explanation: buildExplanation(
          target,
          research[config.target]
        )
      };
    });
  }

  function render() {
    const question = questions[current];
    answered = false;

    counter.textContent =
      `Question ${current + 1} of ${questions.length}`;

    fill.style.width =
      `${current / questions.length * 100}%`;

    title.textContent = question.question;
    feedback.textContent =
      "Choose the matching cuneiform sign.";
    feedback.className = "challenge-feedback";

    next.disabled = true;
    next.textContent =
      current === questions.length - 1
        ? "See my result →"
        : "Next question →";

    options.replaceChildren();

    question.options.forEach((sign, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "challenge-option sign-option";
      button.textContent = sign.unicode;
      button.lang = "sux";
      button.setAttribute(
        "aria-label",
        `Option ${index + 1}: ${sign.name}`
      );

      button.addEventListener("click", () => {
        if (answered) return;

        answered = true;

        const correct = index === question.answer;
        if (correct) score++;

        [...options.children].forEach((element, optionIndex) => {
          element.disabled = true;

          if (optionIndex === question.answer) {
            element.classList.add("is-correct");
          } else if (optionIndex === index) {
            element.classList.add("is-incorrect");
          }
        });

        feedback.textContent =
          `${correct ? "Correct. " : "Not quite. "}` +
          question.explanation;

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
      "You identified introductory lexical values for four Sumerian signs. Remember that cuneiform signs can have multiple readings and functions. Their interpretation depends on language, period, grammar and context.";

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

  const restart = $("challenge-restart");

  if (restart) {
    restart.addEventListener("click", () => {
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
  }

  async function loadData() {
    const base = window.SITE_BASEURL || "";

    const [signResponse, researchResponse] = await Promise.all([
      fetch(`${base}/data/sumerian-signs.json`),
      fetch(`${base}/data/cuneiform-research.json`)
    ]);

    if (!signResponse.ok || !researchResponse.ok) {
      throw new Error("Cuneiform datasets could not be loaded.");
    }

    const [signs, researchData] = await Promise.all([
      signResponse.json(),
      researchResponse.json()
    ]);

    const research = Object.fromEntries(
      (researchData.records || []).map(record => [
        record.sign_id,
        record
      ])
    );

    questions = buildQuestions(signs, research);
    render();
  }

  next.disabled = true;
  feedback.textContent = "Loading the cuneiform learning data…";

  loadData().catch(error => {
    console.error("Ancient Message Challenge:", error);
    feedback.textContent =
      "Cuneiform data could not be loaded. Please reload the page.";
    next.disabled = true;
  });
})();
