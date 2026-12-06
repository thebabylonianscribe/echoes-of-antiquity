(() => {
  const questions = [
    { q: 'Where were famous Royal Game of Ur boards discovered?', options: ['In royal burials at Ur', 'Inside the Great Pyramid', 'At the palace of Knossos', 'In a Roman villa'], answer: 0, note: 'Several boards were found in royal burials at Ur in southern Mesopotamia.' },
    { q: 'How many squares does the familiar board have?', options: ['12', '20', ' thirty', '64'], answer: 1, note: 'The familiar board has twenty squares in an unusual arrangement.' },
    { q: 'What shape were the dice used in the game?', options: ['Cubes', 'Spheres', 'Tetrahedra', 'Cylinders'], answer: 2, note: 'The small dice were tetrahedral, with four corners.' },
    { q: 'What is the name given to the flower-like marked squares?', options: ['Rosettes', 'Ziggurats', 'Cartouches', 'Colophons'], answer: 0, note: 'Rosettes are distinctive designs on some squares and are important in modern rule reconstructions.' },
    { q: 'Why do modern versions describe the rules as a reconstruction?', options: ['No board has survived', 'The game was never played', 'Evidence comes from objects and a later rules tablet, and details remain debated', 'The rules were written in Greek'], answer: 2, note: 'Archaeological boards and a later Babylonian tablet provide evidence, but scholars still debate aspects of the rules.' }
  ];
  const root = document.getElementById('ur-challenge');
  if (!root) return;
  const counter = document.getElementById('ur-counter');
  const fill = document.getElementById('ur-progress-fill');
  const title = document.getElementById('ur-challenge-title');
  const options = document.getElementById('ur-options');
  const feedback = document.getElementById('ur-feedback');
  const next = document.getElementById('ur-next');
  const result = document.getElementById('ur-result');
  let index = 0, score = 0, answered = false;
  function render() {
    const item = questions[index];
    answered = false;
    counter.textContent = `Question ${index + 1} of ${questions.length}`;
    fill.style.width = `${(index / questions.length) * 100}%`;
    title.textContent = item.q;
    feedback.textContent = 'Choose the best answer.';
    feedback.className = 'challenge-feedback';
    next.disabled = true;
    next.textContent = index === questions.length - 1 ? 'See results →' : 'Next question →';
    options.replaceChildren();
    item.options.forEach((label, i) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'challenge-option'; button.textContent = label;
      button.addEventListener('click', () => choose(i, button));
      options.appendChild(button);
    });
  }
  function choose(choice, selected) {
    if (answered) return;
    answered = true;
    const item = questions[index];
    const buttons = [...options.querySelectorAll('button')];
    buttons.forEach((button, i) => { button.disabled = true; if (i === item.answer) button.classList.add('is-correct'); });
    if (choice === item.answer) { score++; feedback.textContent = `Correct. ${item.note}`; feedback.classList.add('is-correct'); }
    else { selected.classList.add('is-incorrect'); feedback.textContent = `Not quite. ${item.note}`; feedback.classList.add('is-incorrect'); }
    next.disabled = false;
    fill.style.width = `${((index + 1) / questions.length) * 100}%`;
  }
  next.addEventListener('click', () => {
    if (!answered) return;
    index++;
    if (index < questions.length) { render(); return; }
    root.hidden = true; result.hidden = false;
    document.getElementById('ur-score').textContent = `${score} / ${questions.length} correct`;
    document.getElementById('ur-result-title').textContent = score === questions.length ? 'Excellent knowledge!' : 'Well played!';
    document.getElementById('ur-result-message').textContent = score >= 4 ? 'You have a strong grasp of the archaeological evidence and the game.' : 'Explore the article about the Royal Game of Ur, then try the challenge again.';
  });
  document.getElementById('ur-restart').addEventListener('click', () => { index = 0; score = 0; result.hidden = true; root.hidden = false; render(); });
  render();
})();
