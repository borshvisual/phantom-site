const categories = {
  visuals: { title: 'Visuals', modules: [
    ['Custom Fog', 'Настраивает цвет и дальность тумана', true],
    ['Hand Glow', 'Добавляет мягкое свечение руке', true],
    ['Custom Time', 'Меняет локальное время суток', false],
    ['Bloom', 'Добавляет мягкое локальное свечение', false]
  ] },
  render: { title: 'Render', modules: [
    ['Entity ESP', 'Показывает данные о сущностях над их головами', true],
    ['Full Bright', 'Полностью освещает игровой мир', true],
    ['Jump Circle', 'Рисует расширяющееся кольцо в месте прыжка', false],
    ['Trajectories', 'Показывает траектории стрел, жемчуга и зелий', false],
    ['Crosshair', 'Отображает настраиваемый прицел', false]
  ] },
  combat: { title: 'Combat', modules: [
    ['Aura', 'Автоматически атакует цели рядом с игроком', true],
    ['Auto Swap', 'Перекладывает выбранный предмет во вторую руку', false],
    ['Auto Crystal', 'Работает с ближайшими кристаллами', false]
  ] },
  movement: { title: 'Movement', modules: [
    ['Free Camera', 'Свободное управление камерой', true],
    ['Auto Dodge', 'Помощь с уклонением', false],
    ['Screen Walk', 'Управление движением на экране', false]
  ] },
  player: { title: 'Player', modules: [
    ['Auto Auth', 'Автоматизация авторизации', true],
    ['Third Person', 'Настройка вида от третьего лица', false],
    ['Fast EXP', 'Позволяет быстрее бросать опыт', false]
  ] },
  automation: { title: 'Automation', modules: [
    ['Creeper Farm', 'Отмечает криперов рядом с игроком', true],
    ['Totem Tracker', 'Отслеживает срабатывания тотемов', false],
    ['Potion Tracker', 'Показывает активные эффекты и время', false]
  ] },
  misc: { title: 'Misc', modules: [
    ['Collector', 'Собирает выбранные предметы на FunTime', true],
    ['Auto Buy', 'Покупает выбранные предметы по цене', false]
  ] }
};

const navigation = document.querySelector('.navigation');
const menuToggle = document.querySelector('.menu-toggle');
const categoryButtons = [...document.querySelectorAll('.demo-category')];
const moduleList = document.querySelector('#module-list');
const moduleHeading = document.querySelector('#module-heading');
const moduleCount = document.querySelector('#module-count');

function renderModules(categoryKey) {
  const category = categories[categoryKey];
  if (!category || !moduleList) return;
  moduleHeading.textContent = category.title;
  moduleCount.textContent = String(category.modules.length).padStart(2, '0');
  moduleList.replaceChildren(...category.modules.map(([name, description, enabled], index) => {
    const row = document.createElement('div');
    row.className = 'module-row';
    row.style.animationDelay = String(index * 35) + 'ms';
    const copy = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = name;
    const detail = document.createElement('small');
    detail.textContent = description;
    copy.append(title, detail);
    const toggle = document.createElement('button');
    toggle.className = 'module-toggle' + (enabled ? ' is-on' : '');
    toggle.type = 'button';
    toggle.setAttribute('aria-label', 'Предпросмотр ' + name);
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.innerHTML = '<span></span>';
    toggle.addEventListener('click', () => {
      const active = toggle.classList.toggle('is-on');
      toggle.setAttribute('aria-pressed', String(active));
    });
    row.append(copy, toggle);
    return row;
  }));
}

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderModules(button.dataset.category);
  });
});

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  navigation?.classList.toggle('is-open', open);
});

navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Открыть меню');
}));
