(() => {
  const section = document.getElementById('stack');
  if (!section) return;
  const form = section.querySelector('[data-stack-tools]');
  const search = section.querySelector('#stack-search');
  const reset = section.querySelector('[data-stack-clear]');
  const count = section.querySelector('[data-stack-count]');
  const empty = section.querySelector('[data-stack-empty]');
  const normalize = value => value.normalize('NFKC').toLocaleLowerCase('ru-RU').replaceAll('ё', 'е').replace(/[\s._-]+/g, '');
  const groups = [...section.querySelectorAll('.stack-group')].map(element => ({
    element,
    title: normalize(element.querySelector('h3').textContent),
    items: [...element.querySelectorAll('.stack-tags li')].map(element => ({
      element,
      name: normalize(element.textContent)
    }))
  }));
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const update = () => {
    const words = search.value.trim().split(/\s+/).filter(Boolean).map(normalize);
    let visible = 0;
    for (const group of groups) {
      let matches = 0;
      for (const item of group.items) {
        const found = words.every(word => (group.title + item.name).includes(word));
        item.element.hidden = !found;
        if (found) matches++;
      }
      group.element.hidden = matches === 0;
      visible += matches;
    }
    reset.hidden = words.length === 0;
    empty.hidden = visible !== 0;
    count.textContent = words.length ? `Показано: ${visible} из ${total}` : `Технологий и инструментов: ${total}`;
  };
  form.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', update);
  reset.addEventListener('click', () => {
    search.value = '';
    update();
    search.focus();
  });
  update();
  form.hidden = false;
})();
