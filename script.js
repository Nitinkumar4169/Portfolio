const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.onclick = () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
};

const searchInput = document.getElementById("projectSearch");
const projects = document.querySelectorAll(".project-card");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  projects.forEach((card) => {
    const name = card.getAttribute("data-name").toLowerCase();
    card.style.display = name.includes(query) ? "block" : "none";
  });
});
