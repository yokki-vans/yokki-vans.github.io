(() => {
  const select = s => document.querySelector(s)
  const gallery = [...document.querySelectorAll('.frames figure')]
  const tabs = [...document.querySelectorAll('[data-room]')]
  const toggle = select('#language')
  const nodes = [...document.querySelectorAll('[data-key]')]
  const copy = Object.fromEntries(nodes.map(n => [n.dataset.key, n.textContent]))
  const rus = {
    guide: 'Как играть', support: 'Поддержка',
    pitch: 'Хозяин вышел из дома. Сколько дел успеют натворить четыре маленькие лапки?',
    action: 'Заглянуть в дом', rooms: 'Один кот, три дома',
    roomsCopy: 'Заберись на полку, свались вместе с вазой и юркни в соседнюю комнату. В трёх домах тебя ждут одиннадцать комнат. Где спрячешься, когда в замке повернётся ключ?',
    name0: 'Квартира', name1: 'Дом у озера', name2: 'Лофт',
    move: 'Осмотрись', howMove: 'Тяни джойстик слева, чтобы бежать. Проведи пальцем справа, чтобы оглядеться. Нажми стрелку, чтобы запрыгнуть на мебель.',
    strike: 'Выпусти когти', howStrike: 'Нажми на лапку, чтобы сбить вещь. У шторы или обоев удерживай лапку, чтобы их поцарапать. Сбей несколько предметов подряд, чтобы собрать серию.',
    earn: 'Примерь обновку', howEarn: 'Зарабатывай лапки за раунды и открывай новые окрасы. Ущерб в местной валюте показывает твой игровой результат. Платить за разбитые вещи не придётся.',
    note: 'Возникла проблема? Напиши, в какой комнате ты играл и что произошло. Укажи модель устройства и версию iOS, iPadOS или Android. Просим не присылать личные данные детей.',
    privacy: 'Политика конфиденциальности'
  }
  let russian = navigator.language.toLowerCase().startsWith('ru')
  function language() {
    const text = russian ? rus : copy
    document.documentElement.lang = russian ? 'ru' : 'en'
    document.title = russian ? 'Котастрофа! Кошачий погром | ES.Dev' : 'Catastrofa: Cat Mischief | ES.Dev'
    nodes.forEach(n => { n.textContent = text[n.dataset.key] })
    select('#title').src = russian ? 'logo-ru.png' : 'logo.png'
    select('#title').alt = russian ? 'Котастрофа!' : 'Catastrofa!'
    select('.policy-link').href = russian ? 'privacy/#ru' : 'privacy/'
    toggle.lang = russian ? 'en' : 'ru'
    toggle.textContent = russian ? 'English' : 'Русский'
    gallery.forEach((n, i) => { n.querySelector('img').alt = text['name'+i] })
  }
  function show(i) {
    tabs.forEach((btn, j) => btn.setAttribute('aria-pressed', String(i===j)))
    gallery.forEach((el, j) => { el.hidden = i!==j })
  }
  tabs.forEach((btn, i) => { btn.onclick = () => show(i) })
  toggle.onclick = () => { russian = !russian; language() }
  language()
  show(0)
  toggle.hidden = false
  select('.choice').hidden = false
})()
