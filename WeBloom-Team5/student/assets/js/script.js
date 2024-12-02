//sticky top
const scrollToTopBtn = document.getElementById('topBtn');

window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollToTopBtn.style.display = "block";  
    } else {
        scrollToTopBtn.style.display = "none";  
    }
};

scrollToTopBtn.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth" 
    });
};

//orbs
const orbs = [];
const orbCount = 20;
const avoidanceDistance = 200; 

const fixedColors = [
    '#400d64', 
    '#7b13ff', 
    '#ff82f3'
]

const createOrbs = () => {
    const orbContainer = document.getElementById('orbContainer'); 
    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement('div');
        orb.classList.add('orb');
        const size = Math.random() * 300 + 80; 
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

//pagination
let currentPage = 1;

function updatePageCounter() {
    const pageCounter = document.querySelector('.page-counter'); 
    pageCounter.textContent = `${currentPage} / ${totalPages}`;
}

function showPage(pageNumber) {
    const cards = document.querySelectorAll('.survey-card');
    cards.forEach(card => {
        const cardPage = parseInt(card.getAttribute('data-page'), 10);
        card.style.display = (cardPage === pageNumber) ? 'block' : 'none';
    });
    updateNavigationButtons();
}

function updateNavigationButtons() {
    const prevButton = document.querySelector('.left-arrow');
    const nextButton = document.querySelector('.right-arrow');

    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;

    prevButton.style.opacity = currentPage === 1 ? 0.5 : 1;
    nextButton.style.opacity = currentPage === totalPages ? 0.5 : 1;
}

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.survey-card');
    const cardsPerPage = 6; 

    showPage(currentPage);
    updatePageCounter();

    document.querySelector('.left-arrow').addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--; 
            showPage(currentPage);
            updatePageCounter();
        }
    });

    document.querySelector('.right-arrow').addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++; 
            showPage(currentPage);
            updatePageCounter();
        }
    });
});

//search bar
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchInput.addEventListener('input', filterSurveys);
    searchBtn.addEventListener('click', filterSurveys);
});

const filterSurveys = () => {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const surveyCards = document.querySelectorAll('.survey-card');
    const noResultsMessage = document.querySelector('.no-results-message');

    let found = false;

    if (searchInput === '') {
        surveyCards.forEach(card => {
            card.style.display = 'block'; 
        });
        if (noResultsMessage) {
            noResultsMessage.style.display = 'none';
        }

        currentPage = 1;
        totalPages = Math.ceil(surveyCards.length / 5);
        showPage(currentPage);
        updatePageCounter();
        return;
    }

    surveyCards.forEach(card => {
        const title = card.getAttribute('data-title').toLowerCase();
        const datePublished = card.getAttribute('data-date').toLowerCase();

        if (title.includes(searchInput) || datePublished.includes(searchInput)) {
            card.style.display = 'block'; 
            found = true;
        } else {
            card.style.display = 'none'; 
        }
    });

    if (found) {
        if (noResultsMessage) {
            noResultsMessage.style.display = 'none';
        }
    } else {
        if (!noResultsMessage) {
            const newMessage = document.createElement('p');
            newMessage.classList.add('no-results-message');
            newMessage.textContent = `No results for "${searchInput}"`;
            document.querySelector('.survey-card-container').appendChild(newMessage);
        } else {
            noResultsMessage.textContent = `No results for "${searchInput}"`;
            noResultsMessage.style.display = 'block';
        }
    }

    updatePaginationAfterSearch();
};

const updatePaginationAfterSearch = () => {
    const cards = document.querySelectorAll('.survey-card');
    let visibleCards = Array.from(cards).filter(card => card.style.display === 'block');
    const cardsPerPage = 5;

    totalPages = Math.ceil(visibleCards.length / cardsPerPage);

    visibleCards.forEach((card, index) => {
        card.setAttribute('data-page', Math.ceil((index + 1) / cardsPerPage));
    });

    if (currentPage > totalPages) {
        currentPage = totalPages; 
    }
    showPage(currentPage);
    updatePageCounter();
};

//parallax
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY; 

    const accountCntr = document.querySelector('.account-cntr');
    accountCntr.style.transform = `translateY(${scrollPosition * 0.5}px)`; 

    // const moreInfoCntr = document.querySelector('.moreinfo-cntr');
    // moreInfoCntr.style.transform = `translateY(${scrollPosition * 0.1}px)`; 
});

//account menu
document.addEventListener("DOMContentLoaded", () => {
    const aboutBtn = document.querySelector('.about-btn');
    const actsBtn = document.querySelector('.acts-btn');
    const aboutContainer = document.querySelector('#aboutContainer');
    const activitiesContainer = document.querySelector('#activitiesContainer');

    aboutBtn.addEventListener('click', () => {
        aboutBtn.classList.add('active');
        actsBtn.classList.remove('active');
    });

    actsBtn.addEventListener('click', () => {
        actsBtn.classList.add('active');
        aboutBtn.classList.remove('active');

    });
});

