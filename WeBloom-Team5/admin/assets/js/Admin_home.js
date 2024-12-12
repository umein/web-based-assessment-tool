document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const cards = document.getElementById("cards");
    const surveyHolders = document.querySelectorAll('.survey-holder');
    const panel = document.getElementById('survey-panel');
    const panelTitle = document.getElementById('panel-title');
    const panelContent = document.getElementById('panel-content');

    const fetchAndDisplaySurveys = async (endpoint, title) => {
        try {
            const response = await fetch(endpoint);
            if (!response.ok) throw new Error('Failed to fetch surveys');

            const surveysData = await response.json();
            panelTitle.textContent = title;

            // Choose the relevant surveys array based on the title
            let surveys = [];
            if (title === 'Total Surveys') {
                surveys = surveysData.totalSurveys;
            } else if (title === 'Active Surveys') {
                surveys = surveysData.activeSurveys;
            } else if (title === 'Pending Surveys') {
                surveys = surveysData.pendingSurveys;
            } else if (title === 'Expired Surveys') {
                surveys = surveysData.expiredSurveys;
            }

            // Display the surveys
            if (surveys.length === 0) {
                panelContent.innerHTML = '<p>No surveys available.</p>';
            } else {
                panelContent.innerHTML = surveys
                    .map((survey) => `<p>${survey.title}</p>`)
                    .join('');
            }

            panel.classList.remove('hidden'); // Show the panel
        } catch (error) {
            console.error('Error fetching surveys:', error);
            alert('Could not fetch surveys. Please try again.');
        }
    };

    // Event listeners for buttons
    document.getElementById('total-surveys-btn').addEventListener('click', () => {
        fetchAndDisplaySurveys('/api/totalSurveys', 'Total Surveys');
    });

    document.getElementById('active-surveys-btn').addEventListener('click', () => {
        fetchAndDisplaySurveys('/api/activeSurveys', 'Active Surveys');
    });

    document.getElementById('pending-surveys-btn').addEventListener('click', () => {
        fetchAndDisplaySurveys('/api/pendingSurveys', 'Pending Surveys');
    });

    document.getElementById('expired-surveys-btn').addEventListener('click', () => {
        fetchAndDisplaySurveys('/api/expiredSurveys', 'Expired Surveys');
    });

    // Fetch statistics passed from the server and update the DOM
    const statistics = {
        totalSurveys: stats.totalSurveys.textContent,
        activeSurveys: stats.activeSurveys.textContent,
        pendingSurveys: stats.pendingSurveys.textContent,
        expiredSurveys: stats.expiredSurveys.textContent
    };
    
    // Updating statistics on the page
    stats.totalSurveys.textContent = statistics.totalSurveys;
    stats.activeSurveys.textContent = statistics.activeSurveys;
    stats.pendingSurveys.textContent = statistics.pendingSurveys;
    stats.expiredSurveys.textContent = statistics.expiredSurveys;
    
    // Function to filter questionnaires based on search input
    const filterQuestionnaires = () => {
        searchTerm = searchInput.value.toLowerCase(); 
        const surveyHolders = Array.from(cards.getElementsByClassName("survey-holder"));
            
    // Filter functionality
    filterButton.addEventListener("click", () => {
        dropdownMenu.style.display = dropdownMenu.style.display === "block" ? "none" : "block";
    });

    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase();
        const filteredData = boxes.filter(box => {
            const title = box.querySelector(".box-title").textContent.toLowerCase();
            return title.includes(searchText);
        });
        renderBoxes(filteredData);
    });

    eraseButton.addEventListener("click", () => {
        searchInput.value = "";
        renderBoxes(boxes);
    });
    // Handle click on survey holder to navigate to survey details page
    surveyHolders.forEach(holder => {
        holder.addEventListener('click', () => {
            const title = holder.querySelector('h1').textContent;
            window.location.href = `/inside_survey/${encodeURIComponent(title)}`;
        });
    });
    }
});