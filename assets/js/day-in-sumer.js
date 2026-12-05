(() => {
  const roleButtons = [...document.querySelectorAll('.day-role')];
  const journey = document.getElementById('day-journey');
  const title = document.getElementById('day-role-title');
  const scenes = document.getElementById('day-scenes');
  const ending = document.getElementById('day-ending');
  const reset = document.getElementById('day-reset');
  if (!roleButtons.length || !journey || !scenes) return;

  const stories = {
    farmer: {
      title: "A farmer's day",
      scenes: [
        ['Morning · Water and fields', 'The day begins with work connected to the fields. In southern Mesopotamia, agriculture depended on irrigation as well as seasonal conditions. Canals and channels helped bring river water to cultivated land, but water management required coordination and maintenance.', 'Why it matters: farming supported households and helped sustain growing urban communities.'],
        ['Midday · Work and resources', 'Agricultural work could include preparing soil, tending crops, harvesting, or moving produce. Barley was an important crop in Mesopotamia and could be used as food and as a measured resource in institutional records.', 'Look closer: the sign 𒊺 (ŠE) is associated with barley or grain in the site’s introductory vocabulary.'],
        ['Evening · The wider community', 'Harvests and other agricultural products connected rural work with households, workshops, temples and palaces. Storage and distribution were important parts of the economy, though arrangements varied by place and period.', 'Think about it: a city depended on far more than the people who lived inside its walls.']
      ],
      ending: 'You followed how water, labor and crops connected the countryside to the city.'
    },
    scribe: {
      title: "A scribe apprentice's day",
      scenes: [
        ['Morning · Learning signs', 'You begin by practicing signs on a clay surface. Cuneiform developed from earlier systems of marking and recording. Its wedge-shaped impressions were made with a cut stylus pressed into clay.', 'Look closer: cuneiform was not an alphabet. Signs could represent words, word elements or sounds, depending on language and context.'],
        ['Midday · Recording information', 'Writing was used for practical purposes, including tracking goods, labor, deliveries and transactions. A scribe might work with numbers and lists as well as written signs.', 'Why it matters: written records helped institutions and communities manage increasingly complex activities.'],
        ['Evening · A lasting record', 'Many clay tablets survived because they were baked accidentally or deliberately, or were preserved in other ways. The surviving record is incomplete, so it cannot show every part of daily life.', 'Think about it: whose activities are easiest for historians to see when so many surviving texts are administrative records?']
      ],
      ending: 'You explored how literacy and record-keeping supported administration, trade and learning.'
    },
    craftworker: {
      title: "A craftworker's day",
      scenes: [
        ['Morning · Preparing materials', 'A craftworker’s day began with materials and tools. Mesopotamian crafts included pottery, metalworking, textile production, stoneworking and other specialized activities. The exact work depended on skill, resources and local demand.', 'Why it matters: craft production supplied everyday needs as well as objects used in institutions, rituals and exchange.'],
        ['Midday · Making and skill', 'Craftwork required experience and careful processes. Some materials were locally available, while others had to be brought from elsewhere. This connected workshops and settlements to wider networks.', 'Look closer: trade moved materials and finished goods across Mesopotamia and beyond, although routes and partners changed over time.'],
        ['Evening · Exchange and community', 'Finished goods could circulate through markets, households and institutional systems. Not every craftworker had the same status or independence; working arrangements differed across periods and places.', 'Think about it: how might access to rare materials affect the objects a workshop could produce?']
      ],
      ending: 'You saw how specialist skills, materials and exchange helped make urban life possible.'
    }
  };

  function chooseRole(role) {
    const story = stories[role];
    if (!story) return;
    roleButtons.forEach(button => {
      const selected = button.dataset.role === role;
      button.setAttribute('aria-pressed', String(selected));
    });
    title.textContent = story.title;
    scenes.innerHTML = story.scenes.map((scene, index) => `
      <article class="day-scene">
        <span class="day-scene-number">0${index + 1}</span>
        <div><h3>${scene[0]}</h3><p>${scene[1]}</p><p class="day-insight">${scene[2]}</p></div>
      </article>`).join('');
    ending.textContent = story.ending;
    journey.hidden = false;
    journey.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  roleButtons.forEach(button => button.addEventListener('click', () => chooseRole(button.dataset.role)));
  reset.addEventListener('click', () => {
    journey.hidden = true;
    roleButtons.forEach(button => button.setAttribute('aria-pressed', 'false'));
    document.querySelector('.day-intro').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
