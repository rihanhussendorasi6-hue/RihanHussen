// =========================================================================
// STUDENTS: EDIT ONLY INSIDE THE QUOTES "" BELOW!
// =========================================================================

const MY_NAME = "Your Name";
const MY_BRANCH = "1st Year Engineering Student";
const MY_BIO = "Curious builder who loves solving problems, learning new tech, and creating cool projects.";

// Type "dark" or "light"
let THEME = "dark";

// Type a color name: "teal", "gold", "blue", "red", "green", "purple", "orange", or "pink"
const ACCENT_COLOR = "teal";

// Add or edit your qualities inside quotes
const MY_QUALITIES = [
  "Problem Solver",
  "Team Player",
  "Fast Learner",
  "Creative Thinker"
];

// Add or edit your skills inside quotes
const SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "REST APIs"
];

// Format: "Project Title | Short description of your project"
const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data from an API using JavaScript.",
  "AI Study Buddy | Interactive prompt-powered chatbot built during Techtopia.",
  "Personal Portfolio | Responsive portfolio website built with HTML, CSS & JS."
];

// Add or edit your hobbies & interests inside quotes
const HOBBIES = [
  "🏏 Cricket",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

// =========================================================================
// WEBSITE ENGINE (No need to edit below this line)
// =========================================================================

const COLOR_MAP = {
  teal:   { main: "#14b8a6", soft: "rgba(20, 184, 166, 0.14)" },
  gold:   { main: "#d4a853", soft: "rgba(212, 168, 83, 0.15)" },
  blue:   { main: "#3b82f6", soft: "rgba(59, 130, 246, 0.14)" },
  red:    { main: "#ef4444", soft: "rgba(239, 68, 68, 0.14)" },
  green:  { main: "#22c55e", soft: "rgba(34, 197, 94, 0.14)" },
  purple: { main: "#a855f7", soft: "rgba(168, 85, 247, 0.14)" },
  orange: { main: "#f97316", soft: "rgba(249, 115, 22, 0.14)" },
  pink:   { main: "#ec4899", soft: "rgba(236, 72, 153, 0.14)" }
};

function applyThemeAndColor() {
  const chosen = COLOR_MAP[ACCENT_COLOR.toLowerCase().trim()] || COLOR_MAP.teal;
  document.documentElement.style.setProperty("--accent", chosen.main);
  document.documentElement.style.setProperty("--accent-soft", chosen.soft);

  const isLight = THEME.toLowerCase().trim() === "light";
  document.body.classList.toggle("light-mode", isLight);
  document.getElementById("themeToggle").textContent = isLight ? "🌙 Dark" : "☀️ Light";
}

function renderPortfolio() {
  document.title = `${MY_NAME} | Portfolio`;
  document.getElementById("navName").textContent = MY_NAME;
  document.getElementById("heroName").textContent = MY_NAME;
  document.getElementById("heroBranch").textContent = MY_BRANCH;
  document.getElementById("heroBio").textContent = MY_BIO;
  document.getElementById("footerText").textContent = `Made by ${MY_NAME} • Techtopia Workshop`;

  // Render Qualities
  document.getElementById("qualitiesList").innerHTML = MY_QUALITIES
    .map(q => `<span class="quality-tag">${q}</span>`)
    .join("");

  // Render Skills
  document.getElementById("skillsGrid").innerHTML = SKILLS
    .map(skill => `<div class="pill-card">${skill}</div>`)
    .join("");

  // Render Projects
  document.getElementById("projectsGrid").innerHTML = PROJECTS
    .map(item => {
      const [title, desc] = item.split("|");
      return `
        <div class="project-card">
          <h3>${(title || "Project").trim()}</h3>
          <p>${(desc || "").trim()}</p>
        </div>
      `;
    })
    .join("");

  renderHobbies();
}

function renderHobbies() {
  document.getElementById("hobbiesGrid").innerHTML = HOBBIES
    .map(hobby => `<div class="pill-card">${hobby}</div>`)
    .join("");
}

// Live Add Hobby Form
document.getElementById("hobbyForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("hobbyInput");
  const value = input.value.trim();
  if (value) {
    HOBBIES.push(value);
    input.value = "";
    renderHobbies();
  }
});

// Navbar Dark/Light Switch Button
document.getElementById("themeToggle").addEventListener("click", () => {
  THEME = THEME.toLowerCase().trim() === "light" ? "dark" : "light";
  applyThemeAndColor();
});

applyThemeAndColor();
renderPortfolio();