const sections = document.querySelectorAll('main > section');
const navButtons = document.querySelectorAll('.navbutton');

function show(name) {
    const target = document.querySelector(`main > section.${name}`);
    if (!target) return;

    // Alle Sektionen ausblenden, nur die gewünschte anzeigen
    sections.forEach(s => { s.hidden = s !== target; });

    // Navigation aktualisieren (bei "license" ist bewusst kein Button aktiv)
    navButtons.forEach(b => {
        const active = b.dataset.section === name;
        b.classList.toggle('selected', active);
        if (active) {
            b.setAttribute('aria-current', 'page');
        } else {
            b.removeAttribute('aria-current');
        }
    });

    window.scrollTo(0, 0);
}

// Ein einziger Listener für alle Buttons mit data-section
document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-section]');
    if (trigger) show(trigger.dataset.section);
});

show('start');
