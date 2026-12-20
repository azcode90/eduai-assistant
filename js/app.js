
const navigationLinks = document.querySelectorAll(".nav-link");
const featureCards = document.querySelectorAll(".feature-card");
const pageTitle = document.querySelector(".topbar h3");
const dashboardContent = document.querySelector(".dashboard-content");

const pageNames = {
    dashboard: "Dashboard",
    "lesson-planner": "AI Lesson Planner",
    objectives: "Learning Objectives",
    activities: "Learning Activities",
    assessment: "Assessment Generator",
    rubric: "Rubric Generator",
    projects: "My Projects",
    settings: "Settings"
};

function showPage(page) {
    if (!pageNames[page]) return;

    navigationLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === page
        );
    });

    pageTitle.textContent = pageNames[page];

    if (page === "dashboard") {
        location.reload();
        return;
    }

    dashboardContent.innerHTML = `
        <section class="welcome-banner">
            <div>
                <span class="eyebrow">EDUAI ASSISTANT</span>
                <h1>${pageNames[page]}</h1>
                <p>
                    Fitur ini sedang dalam tahap pengembangan.
                    Kami sedang menyiapkan pengalaman terbaik
                    untuk membantu pekerjaan guru.
                </p>
            </div>
        </section>
    `;
}

navigationLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        showPage(link.dataset.page);
    });
});

featureCards.forEach(card => {
    card.addEventListener("click", () => {
        showPage(card.dataset.page);
    });
});

document
    .getElementById("createLessonButton")
    .addEventListener("click", () => {
        showPage("lesson-planner");
    });

console.log("EduAI Assistant Dashboard loaded.");
