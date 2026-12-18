// Boutons « Copier » : le texte vient de l'élément désigné par data-copier.
export function brancher(bouton: HTMLButtonElement, texte: () => string) {
  const libelle = bouton.textContent;
  bouton.hidden = false;
  bouton.setAttribute('aria-live', 'polite');
  bouton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(texte());
      bouton.textContent = 'Copié';
    } catch {
      bouton.textContent = 'Copie impossible';
    }
    setTimeout(() => (bouton.textContent = libelle), 2000);
  });
}

for (const bouton of document.querySelectorAll<HTMLButtonElement>('button[data-copier]')) {
  brancher(bouton, () => bouton.dataset.copier ?? '');
}
