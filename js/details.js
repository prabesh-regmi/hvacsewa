// The first diagram is readable without JS. Replay short animations on selection.
const example = document.querySelector('.comparison');
const controls = example.querySelector('.compare-buttons');
const choices = controls.querySelectorAll('button');
const explanations = example.querySelectorAll('p');
controls.hidden = false;

choices.forEach((choice, index) => choice.addEventListener('click', () => {
  choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  explanations.forEach((text, i) => text.hidden = i !== index);
  example.classList.toggle('alternate', index === 1);
  example.classList.remove('running');
  // Commit the still frame so a completed animation can run again.
  void example.offsetWidth;
  example.classList.add('running');
}));

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      example.classList.add('running');
      observer.disconnect();
    }
  }, {threshold:0.3});
  observer.observe(example);
}
