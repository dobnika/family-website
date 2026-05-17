const data = window.familySiteData;

function setText(id, text) {
  const node = document.getElementById(id);
  if (node) node.textContent = text;
}

function linkOrText(item) {
  if (!item.url || item.url === "#") return item.value || item.label;
  return `<a href="${item.url}">${item.value || item.label}</a>`;
}

function renderHome() {
  setText("hero-title", data.hero.title);
  setText("hero-subtitle", data.hero.subtitle);
  setText("story-title", data.story.title);
  setText("current-city", data.details.currentCity);
  setText("looking-for", data.details.lookingFor);
  setText("profile-summary", data.details.profileSummary);

  const familyGrid = document.getElementById("family-grid");
  familyGrid.innerHTML = data.people.map((person) => {
    const links = person.links.map((link) => `<a href="${link.url}">${link.label}</a>`).join("");
    return `
      <article class="person-card">
        <img src="${person.photo}" alt="${person.name}">
        <h2>${person.name}</h2>
        <p>${person.role}</p>
        <div class="person-links">${links}</div>
      </article>
    `;
  }).join("");

  document.getElementById("story-text").innerHTML = data.story.paragraphs
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  document.getElementById("contact-list").innerHTML = data.contacts
    .map((item) => `<article><span>${item.label}</span><strong>${linkOrText(item)}</strong></article>`)
    .join("");
}

function renderEvidence() {
  const evidenceList = document.getElementById("evidence-list");
  evidenceList.innerHTML = data.evidenceDocuments.map((documentItem) => {
    const action = documentItem.file
      ? `<a class="button secondary" href="${documentItem.file}" target="_blank" rel="noreferrer">Open file</a>`
      : `<span class="muted">No file attached yet</span>`;
    return `
      <article class="evidence-card">
        <div>
          <h2>${documentItem.title}</h2>
          <p>${documentItem.description}</p>
        </div>
        ${action}
      </article>
    `;
  }).join("");

  const upload = document.getElementById("evidence-upload");
  const previewList = document.getElementById("preview-list");
  upload.addEventListener("change", () => {
    const files = Array.from(upload.files);
    previewList.innerHTML = files.map((file) => `
      <article class="evidence-card preview-card">
        <div>
          <h2>${file.name}</h2>
          <p>${Math.round(file.size / 1024)} KB selected locally</p>
        </div>
      </article>
    `).join("");
  });
}

if (document.body.dataset.page === "home") renderHome();
if (document.body.dataset.page === "evidence") renderEvidence();
