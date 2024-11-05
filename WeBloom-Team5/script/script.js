const orbs = [];
const orbCount = 20;
const avoidanceDistance = 200; 

const fixedColors = [
    '#FF5733', 
    '#33FF57', 
    '#3357FF',
    '#F1C40F', 
    '#8E44AD', 
    '#E67E22'  
];

const createOrbs = () => {
    const orbContainer = document.getElementById('orbContainer'); 
    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement('div');
        orb.classList.add('orb');
        const size = Math.random() * 150 + 80; 
        orb.style.width = `${size}px`;
        orb.style.height = `${size}px`;

        orb.style.backgroundColor = fixedColors[Math.floor(Math.random() * fixedColors.length)];

        orb.style.left = `${Math.random() * (orbContainer.clientWidth - size)}px`;
        orb.style.top = `${Math.random() * (orbContainer.clientHeight - size)}px`;
        orbContainer.appendChild(orb); 
        orbs.push(orb);
    }
};

const updateOrbs = (mouseX, mouseY) => {
    orbs.forEach(orb => {
        const rect = orb.getBoundingClientRect();
        const orbX = rect.left + rect.width / 2;
        const orbY = rect.top + rect.height / 2;

        const deltaX = mouseX - orbX;
        const deltaY = mouseY - orbY;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (distance < avoidanceDistance) {
            const moveX = (deltaX / distance) * avoidanceDistance; 
            const moveY = (deltaY / distance) * avoidanceDistance;
            orb.style.transform = `translate(${-moveX}px, ${-moveY}px)`; 
        } else {
            orb.style.transform = 'translate(0, 0)'; 
        }
    });
};

window.addEventListener('mousemove', (event) => {
    const mouseX = event.clientX; 
    const mouseY = event.clientY; 
    updateOrbs(mouseX, mouseY);
});

window.onload = () => {
    createOrbs();
};

let currentPage = 0;
const cardsPerPage = 2; 
const cards = document.querySelectorAll('.survey-card');

function showCards() {
    cards.forEach((card, index) => {
        card.classList.toggle('active', index >= currentPage * cardsPerPage && index < (currentPage + 1) * cardsPerPage);
    });
}

document.querySelector('.left-arrow').addEventListener('click', () => {
    if (currentPage > 0) {
        currentPage--;
        showCards();
    }
});

document.querySelector('.right-arrow').addEventListener('click', () => {
    if ((currentPage + 1) * cardsPerPage < cards.length) {
        currentPage++;
        showCards();
    }
});

showCards();