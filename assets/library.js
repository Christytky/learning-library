(() => {
  const controls = document.getElementById('controls');
  const search = document.getElementById('library-search');
  const format = document.getElementById('format-filter');
  const results = document.getElementById('result-count');
  const empty = document.getElementById('empty-state');
  const resetInline = document.getElementById('reset-inline');
  const buttons = [...document.querySelectorAll('[data-topic-filter]')];
  const sections = [...document.querySelectorAll('.topic-section')];

  const normalise = value => value.normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  const countLabel = (count, unit) => `${count} ${unit}${count === 1 ? '' : 's'}`;
  const groups = sections.map(section => ({
    element: section,
    count: section.querySelector('.topic-count'),
    cards: [...section.querySelectorAll('.material-card')].map(element => ({
      element,
      topic: element.dataset.topic,
      format: element.dataset.format,
      searchText: normalise([
        section.dataset.topicName,
        element.dataset.title,
        element.dataset.format,
        element.querySelector('.description')?.textContent || '',
        element.querySelector('.tags')?.textContent || '',
        element.querySelector('.resources')?.textContent || ''
      ].join(' '))
    }))
  }));
  const cards = groups.flatMap(group => group.cards);

  if (!cards.length) {
    results.textContent = '0 materials';
    return;
  }

  const formats = [...new Set(cards.map(card => card.format))].sort((a, b) => a.localeCompare(b));
  for (const name of formats) {
    format.add(new Option(name, name));
  }
  let topic = '';

  function render() {
    const terms = normalise(search.value).trim().split(/\s+/).filter(Boolean);
    const selectedFormat = format.value;
    let visibleCount = 0;
    let topicCount = 0;

    for (const group of groups) {
      let count = 0;
      for (const card of group.cards) {
        const matches = (!topic || card.topic === topic)
          && (!selectedFormat || card.format === selectedFormat)
          && terms.every(term => card.searchText.includes(term));
        card.element.hidden = !matches;
        if (matches) count++;
      }
      group.element.hidden = count === 0;
      group.count.textContent = countLabel(count, 'material');
      if (count) topicCount++;
      visibleCount += count;
    }

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.topicFilter === topic));
    }
    results.textContent = `${countLabel(visibleCount, 'material')} across ${countLabel(topicCount, 'topic')}`;
    empty.hidden = visibleCount > 0;
    resetInline.hidden = !topic && !selectedFormat && !terms.length;
  }

  search.addEventListener('input', render);
  format.addEventListener('change', render);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      topic = button.dataset.topicFilter;
      render();
    });
  }

  for (const button of document.querySelectorAll('[data-tag]')) {
    button.disabled = false;
    button.addEventListener('click', () => {
      search.value = button.dataset.tag;
      render();
      search.focus();
    });
  }

  function reset() {
    topic = '';
    search.value = '';
    format.value = '';
    render();
    search.focus();
  }
  resetInline.addEventListener('click', reset);
  document.getElementById('clear-filters').addEventListener('click', reset);

  render();
  controls.hidden = false;
})();
