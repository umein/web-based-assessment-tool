// Orbs Animation
const orbs = [];
const orbCount = 20;
const avoidanceDistance = 200;

const fixedColors = ['#400d64', '#7b13ff', '#ff82f3'];

const createOrbs = () => {
    const orbContainer = document.getElementById('orbContainer');
    orbContainer.innerHTML = ''; // Clear any existing orbs
    for (let i = 0; i < orbCount; i++) {
        const orb = document.createElement('div');
        orb.classList.add('orb');

        const size = Math.random() * 300 + 80; // Random size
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
        const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);

        if (distance < avoidanceDistance) {
            const moveX = (deltaX / distance) * avoidanceDistance;
            const moveY = (deltaY / distance) * avoidanceDistance;
            orb.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
        } else {
            orb.style.transform = 'translate(0, 0)';
        }
    });
};

window.addEventListener('mousemove', event => {
    updateOrbs(event.clientX, event.clientY);
});

window.onload = createOrbs;

/* Pagination */
let currentPage = 1;
let totalPages = 1;
let surveyData = [];  // To hold the surveys fetched from the server

const updatePageCounter = () => {
    const pageCounter = document.querySelector('.page-counter');
    pageCounter.textContent = `${currentPage} / ${totalPages}`;
};

const showPage = pageNumber => {
    const cards = document.querySelectorAll('.survey-card');
    cards.forEach(card => {
        const cardPage = parseInt(card.getAttribute('data-page'), 10);
        card.style.display = cardPage === pageNumber ? 'block' : 'none';
    });
    updateNavigationButtons();
};

const updateNavigationButtons = () => {
    const prevButton = document.querySelector('.left-arrow');
    const nextButton = document.querySelector('.right-arrow');

    prevButton.disabled = currentPage === 1;
    nextButton.disabled = currentPage === totalPages;

    prevButton.style.opacity = currentPage === 1 ? 0.5 : 1;
    nextButton.style.opacity = currentPage === totalPages ? 0.5 : 1;
};

document.addEventListener('DOMContentLoaded', () => {
    // Fetch survey data from the backend
    fetchSurveys();
    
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

// Fetch survey data from the server
const fetchSurveys = () => {
    fetch('../../client/backend/php/getSurvey.php')
        .then(response => response.json())
        .then(data => {
            surveyData = data;
            totalPages = Math.ceil(surveyData.length / 5); // Assuming 5 surveys per page
            renderSurveys();
            showPage(currentPage);
            updatePageCounter();
        })
        .catch(error => console.error('Error fetching surveys:', error));
};

// Render surveys in the container
const renderSurveys = () => {
    const surveyCardContainer = document.getElementById('surveyCardContainer');
    surveyCardContainer.innerHTML = ''; // Clear any existing surveys

    surveyData.forEach((survey, index) => {
        const surveyCard = document.createElement('div');
        surveyCard.classList.add('survey-card');
        surveyCard.setAttribute('data-page', Math.ceil((index + 1) / 5)); // Add page attribute
        surveyCard.setAttribute('data-title', survey.title);
        surveyCard.setAttribute('data-date', survey.datePublished);
        surveyCard.innerHTML = `
            <h3>${survey.title}</h3>
            <p>${survey.datePublished}</p>
            <button class="view-btn">View Survey</button>
        `;

        surveyCardContainer.appendChild(surveyCard);
    });
};

/* Search Bar */
const filterSurveys = () => {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const surveyCards = document.querySelectorAll('.survey-card');
    let noResultsMessage = document.querySelector('.no-results-message');

    let found = false;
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
        noResultsMessage?.remove();
    } else if (!noResultsMessage) {
        noResultsMessage = document.createElement('p');
        noResultsMessage.classList.add('no-results-message');
        noResultsMessage.textContent = `No results for "${searchInput}"`;
        document.querySelector('.survey-card-container').appendChild(noResultsMessage);
    } else {
        noResultsMessage.textContent = `No results for "${searchInput}"`;
        noResultsMessage.style.display = 'block';
    }
};

document.getElementById('searchInput').addEventListener('input', filterSurveys);
document.querySelector('.search-btn').addEventListener('click', event => {
    event.preventDefault();
    filterSurveys();
});
