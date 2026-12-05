
// English Up - Main application

// Display the current year
document.getElementById("current-year").textContent =
    new Date().getFullYear();

// Handle lesson navigation
const lessonButtons = document.querySelectorAll(".lesson-button");

lessonButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedModule = button.dataset.module;

        if (selectedModule === "vocabulary") {
            alert("Welcome to Vocabulary! This module is coming soon.");
        }

        if (selectedModule === "listening") {
            alert("Welcome to Listening! This module is coming soon.");
        }
    });
});

console.log("English Up is running successfully!");
