function show(section, target) {
    const targetSection = document.querySelector(`.${section}`);
    if (!targetSection) return;

    document.querySelectorAll('section').forEach(s => s.style.display = 'none');
    document.querySelectorAll('.navbutton').forEach(b => b.classList.remove('selected'));

    // Stellt das CSS-gesteuerte Display wieder her (kein hartes 'block')
    targetSection.style.display = '';
    if (target) target.classList.add('selected');
}

const initialButton = document.querySelector('.navbutton.selected') || document.querySelector('.navbutton');
show('start', initialButton);