// ----------------------
// Projects Section Loader
// ----------------------
fetch('projects.json')
  .then(r => r.json())
  .then(list => {
    const grid = document.getElementById('projectGrid');
    list.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card';
      card.innerHTML = `
        <h3>${p.title}</h3>
        <p class="mini">${p.tagline}</p>
        <p>${p.description}</p>
        <div class="tech">
          ${(p.tech || []).map(t => `<span>${t}</span>`).join('')}
        </div>
        <div class="links">
          ${p.links.github ? `<a href="${p.links.github}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ''}
          ${p.links.apk ? `<a href="${p.links.apk}" target="_blank" rel="noreferrer">Download APK ↗</a>` : ''}
          ${p.links.href ? `<a href="${p.links.href}" target="_blank" rel="noreferrer">Live Demo ↗</a>` : ''}
        </div>`;
      grid.appendChild(card);
    })
  });

// ----------------------
// Skills Section Loader
// ----------------------
const skills = [
  "HTML", "CSS", "JavaScript", "React", "Node.js",
  "PHP", "MySQL", "Go (Basics)", "DSA","Linux", "Git","c#",
  "Figma", "Canva"
];

const skillsTags = document.getElementById("skillsTags");
if (skillsTags) {
  skills.forEach(skill => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = skill;
    skillsTags.appendChild(tag);
  });
}

// ----------------------
// Theme Toggle
// ----------------------
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "light") {
  document.documentElement.classList.add("light");
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("light");

  // Save preference
  if (document.documentElement.classList.contains("light")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

// ----------------------
// Contact Form Handler
// ----------------------
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Example: send form data to email service or Google Sheets
    const formData = new FormData(contactForm);
    console.log("Form submitted:", Object.fromEntries(formData));

    alert("Thank you! Your message has been sent.");
    contactForm.reset();
  });
}
