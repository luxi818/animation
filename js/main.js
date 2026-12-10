"use strict";
const atlasLinks = [...document.querySelectorAll('.atlas-nav a')];
function markChapter(id) {
  atlasLinks.forEach(link => {
    const active = link.hash === `#${id}`;
    link.classList.toggle('current',active);
    if (active) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
  });
}
atlasLinks.forEach(link => link.addEventListener('click', () => markChapter(link.hash.slice(1))));
if ('IntersectionObserver' in window) {
  const chapterObserver = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) markChapter(entry.target.id);
  }, {rootMargin:'-10% 0px -65% 0px',threshold:0});
  atlasLinks.forEach(link => {const section = document.getElementById(link.hash.slice(1));if(section) chapterObserver.observe(section);});
}
