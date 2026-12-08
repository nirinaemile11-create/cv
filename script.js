const bouton = document.querySelector('.btn-telecharger');
bouton.addEventListener('click', () => window.print());

document.querySelectorAll('img').forEach((img) => {
  const masquer = () => { img.style.visibility = 'hidden'; };
  img.addEventListener('error', masquer);
  if (img.complete && img.naturalWidth === 0) masquer();
});

const animer = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (animer) {
  // 1. Apparition des sections l'une après l'autre
  document.querySelectorAll('.cv section').forEach((section, i) => {
    section.animate(
      [
        { opacity: 0, transform: 'translateY(20px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: 600, delay: i * 150, easing: 'ease-out', fill: 'backwards' }
    );
  });

  // 2. Effet machine à écrire sur le métier
  const metier = document.querySelector('.metier');
  const texte = metier.textContent;
  let n = 0;
  metier.textContent = '\u00A0';

  const frappe = setInterval(() => {
    n++;
    metier.textContent = texte.slice(0, n);
    if (n >= texte.length) clearInterval(frappe);
  }, 120);

  // Texte complet dans le PDF
  window.addEventListener('beforeprint', () => {
    clearInterval(frappe);
    metier.textContent = texte;
  });
}