document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const filterButton = document.querySelector(".filter_button");
  const cardContainer = document.getElementById("cards");

  // Simulated data (replace with server data)
  const data = [
      { title: "Academic and Career Preparedness", date: "2023-01-01", status: "Published", program: "BSCS" },
      { title: "Student Satisfaction Survey", date: "2023-06-15", status: "Draft", program: "BSIT" },
      { title: "Program Feedback", date: "2023-08-10", status: "Published", program: "BSMMA" },
      { title: "Faculty Performance Review", date: "2023-07-01", status: "Expired", program: "BSCS" }
  ];

  // Initial filter state
  let filters = {
      status: null, // No filter by default
      program: null
  };

  // Display cards based on filters
  function displayCards(items) {
      cardContainer.innerHTML = ""; // Clear previous results
      if (items.length === 0) {
          cardContainer.innerHTML = "<p>No results found.</p>";
          return;
      }
      items.forEach(item => {
          const card = document.createElement("div");
          card.classList.add("card");
          card.innerHTML = `
              <h3>${item.title}</h3>
              <p><small>Date: ${item.date}</small></p>
              <p><small>Status: ${item.status}</small></p>
              <p><small>Program: ${item.program}</small></p>
          `;
          cardContainer.appendChild(card);
      });
  }

  // Initial display
  displayCards(data);

  // Search functionality
  searchInput.addEventListener("input", function () {
      const query = searchInput.value.toLowerCase();
      const filteredData = data.filter(item =>
          item.title.toLowerCase().includes(query) &&
          (!filters.status || item.status.toLowerCase() === filters.status.toLowerCase()) &&
          (!filters.program || item.program.toLowerCase() === filters.program.toLowerCase())
      );
      displayCards(filteredData);
  });

  // Filter functionality
  filterButton.addEventListener("click", function () {
      const statusFilter = prompt("Enter a status to filter (Published, Expired, Draft):");
      const programFilter = prompt("Enter a program to filter (BSCS, BSIT, BSMMA):");

      filters.status = statusFilter || null; // Keep the existing filter if empty
      filters.program = programFilter || null;

      const filteredData = data.filter(item =>
          (!filters.status || item.status.toLowerCase() === filters.status.toLowerCase()) &&
          (!filters.program || item.program.toLowerCase() === filters.program.toLowerCase())
      );

      displayCards(filteredData);
  });
});
