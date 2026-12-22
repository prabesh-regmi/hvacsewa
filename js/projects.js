(() => {
  const filters = document.querySelectorAll('.filters button');
  const cards = [...document.querySelectorAll('.portfolio .proj')];
  const count = document.querySelector('.project-count');
  const viewer = document.querySelector('.photo-viewer');
  const photo = viewer.querySelector('img');
  const controls = viewer.querySelector('.photo-controls');
  const pictures = [...document.querySelectorAll('.project-photo')];
  let gallery = pictures;
  let current;

  function filter(selected) {
    filters.forEach(button => {
      button.classList.toggle('on', button === selected);
      button.setAttribute('aria-pressed', String(button === selected));
    });
    cards.forEach(card => {
      const hide = selected.dataset.f !== 'all' && selected.dataset.f !== card.dataset.cat;
      card.classList.toggle('hide', hide);
    });
    gallery = pictures.filter(button => !button.closest('.hide'));
    count.textContent = cards.filter(card => !card.classList.contains('hide')).length + ' projects';
  }
  filters.forEach(button => button.addEventListener('click', () => filter(button)));

  function display(index) {
    current = (index + gallery.length) % gallery.length;
    const card = gallery[current].closest('article');
    photo.src = card.querySelector('img').src;
    photo.alt = card.querySelector('img').alt;
    viewer.querySelector('h2').textContent = card.querySelector('h3').textContent;
    viewer.querySelector('p').textContent = card.querySelector('p').textContent;
  }

  pictures.forEach(button => button.addEventListener('click', () => {
    display(gallery.indexOf(button));
    viewer.showModal();
  }));
  controls.firstElementChild.addEventListener('click', () => display(current - 1));
  controls.lastElementChild.addEventListener('click', () => display(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') display(current - 1);
    if (event.key === 'ArrowRight') display(current + 1);
  });
  viewer.querySelector('.close-viewer').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
