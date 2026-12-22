// Original HVAC Sewa backgrounds, in the same order as the live carousel.
// The sixth photo is shared across screen sizes.
window.HERO_IMAGES = [1, 2, 3, 4, 5, 6].map(number => {
  const mobile = number < 6 && window.matchMedia('(max-width: 720px)').matches;
  return `img/hero/hero-${number}${mobile ? '-mobile' : ''}.webp`;
});
window.HERO_INTERVAL = 5500; // ms between slides
