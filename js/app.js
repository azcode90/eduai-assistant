
/* =========================================
   EDUAI ASSISTANT
   DASHBOARD APPLICATION LOGIC
========================================= */

const pageContent = document.getElementById("pageContent");
const pageTitle = document.getElementById("pageTitle");

const sidebar = document.getElementById("sidebar");
const mobileMenu = document.getElementById("mobileMenu");

const navigationLinks = document.querySelectorAll(".nav-link");
const featureCards = document.querySelectorAll(".tool-card");

const pageInformation = {
    dashboard: {
        title: "Overview",
        description: "Your intelligent teaching workspace."
    },

    "lesson-planner": {
        title: "AI Lesson Planner",
        description: "Create structured lesson plans with intelligent educational assistance."
    },

    objectives: {
        title: "Learning Objectives",
        description: "Develop clear, measurable, and meaningful learning objectives."
    },

    activities: {
        title: "Learning Activities",
        description: "Design engaging learning experiences for your students."
    },

    assessment: {
        title: "Assessment Generator",
        description: "Create assessment instruments aligned with your learning objectives."
    },

    rubric: {
        title: "Rubric Generator",
        description: "Build clear and measurable assessment rubrics."
    },

    projects: {
        title: "My Projects",
        description: "Organize and manage your teaching projects."
    },

    settings: {
        title: "Settings",
        description: "Manage your EduAI Assistant workspace preferences."
    }
};


/* NAVIGATION */

function showPage(page) {

    const information = pageInformation[page];

    if (!information) return;

    // Update page title
    pageTitle.textContent = information.title;

    // Update active navigation
    navigationLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === page
        );
    });

    // Dashboard page
    if (page === "dashboard") {
        location.reload();
        return;
    }

    // Render feature page
    pageContent.innerHTML = `
        <section class="feature-page">

            <span class="feature-page-label">
                EDUAI ASSISTANT WORKSPACE
            </span>

            <h1>${information.title}</h1>

            <p>${information.description}</p>

            <div class="coming-soon">
                ✦ Feature under development
            </div>

        </section>

        <footer class="page-footer">
            <span>© 2026 EduAI Assistant</span>
            <span>Built for teachers, designed for learning.</span>
        </footer>
    `;

    // Close mobile sidebar
    sidebar.classList.remove("open");

    // Return viewport to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* SIDEBAR NAVIGATION */

navigationLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const page = link.dataset.page;

        showPage(page);

    });

});


/* BRAND BUTTON */

document.querySelector(".brand").addEventListener("click", event => {

    event.preventDefault();

    location.reload();

});


/* TOOL CARDS */

featureCards.forEach(card => {

    card.addEventListener("click", () => {

        const page = card.dataset.page;

        showPage(page);

    });

});


/* CREATE LESSON BUTTON */

document
    .getElementById("createLessonButton")
    .addEventListener("click", () => {

        showPage("lesson-planner");

    });


/* VIEW ALL BUTTON */

document
    .getElementById("viewAllButton")
    .addEventListener("click", () => {

        showPage("lesson-planner");

    });


/* MOBILE SIDEBAR */

mobileMenu.addEventListener("click", () => {

    sidebar.classList.toggle("open");

});


/* CLOSE SIDEBAR WHEN CLICKING OUTSIDE */

document.addEventListener("click", event => {

    const clickedInsideSidebar = sidebar.contains(event.target);
    const clickedMenuButton = mobileMenu.contains(event.target);

    if (!clickedInsideSidebar && !clickedMenuButton) {
        sidebar.classList.remove("open");
    }

});


/* APPLICATION READY */

console.log("EduAI Assistant initialized successfully.");
