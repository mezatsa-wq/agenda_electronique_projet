// Animation des boutons
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'scale(1.05)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
});

// Effet de menu actif
const menuItems = document.querySelectorAll('.menu li');

menuItems.forEach(item => {

    item.addEventListener('click', () => {

        menuItems.forEach(i => {
            i.classList.remove('active');
        });

        item.classList.add('active');
    });
});

// Animation des cards
const cards = document.querySelectorAll('.card');

cards.forEach(card => {

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background = `
            radial-gradient(circle at ${x}px ${y}px,
            rgba(0,212,255,0.15),
            rgba(255,255,255,0.04))
        `;
    });

    card.addEventListener('mouseleave', () => {
        card.style.background = 'rgba(255,255,255,0.04)';
    });
});