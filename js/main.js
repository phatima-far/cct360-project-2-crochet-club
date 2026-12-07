// Campus Crochet Club: page interactions using Week 10 and 11 JavaScript.
const savedIds = [];
const cardsArea = document.querySelector("#workshopList");
const savedCount = document.querySelector("#savedCount");
const themeBtn = document.querySelector("#themeBtn");

// Change the page between light and dark themes.
function changeTheme() {
  const page = document.documentElement;
  const dark = page.getAttribute("data-bs-theme") === "dark";
  page.setAttribute("data-bs-theme", dark ? "light" : "dark");
  themeBtn.textContent = dark ? "Dark mode" : "Light mode";
  themeBtn.setAttribute("aria-pressed", String(!dark));
}

if (themeBtn) {
  themeBtn.addEventListener("click", changeTheme);
}

// Display the number of saved workshops in the navbar.
function updateSavedCount() {
  if (savedCount) {
    savedCount.textContent = savedIds.length;
  }
}

// Make one Bootstrap 6 card from a workshop object.
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100 workshop-card">
        <img class="card-img-top" src="${item.image}" alt="${item.alt}">
        <div class="card-body d-flex flex-column">
          <p class="small-label">${item.category}</p>
          <h3 class="h4">${item.title}</h3>
          <p>${item.description}</p>
          <div class="mt-auto">
            <a class="btn-subtle theme-secondary" href="detail.html?id=${item.id}">Details</a>
            <button class="btn-solid theme-primary save-btn ${isSaved ? "is-saved" : ""}" type="button" data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
          </div>
        </div>
      </article>
    </div>`;
}

// Draw cards based on the chosen category.
function drawCards(category) {
  if (!cardsArea) return;
  const shown = category === "All" ? items : items.filter(function (item) {
    return item.category === category;
  });
  cardsArea.innerHTML = shown.map(cardHTML).join("");
  const resultCount = document.querySelector("#resultCount");
  if (resultCount) resultCount.textContent = shown.length + " ideas to browse";
}

// Save or unsave one workshop.
function toggleSave(id) {
  const position = savedIds.indexOf(id);
  if (position === -1) {
    savedIds.push(id);
  } else {
    savedIds.splice(position, 1);
  }
  updateSavedCount();
  const active = document.querySelector(".filter-btn.is-active");
  drawCards(active ? active.dataset.category : "All");
}

// Handle Save button clicks with one listener on the gallery.
if (cardsArea) {
  cardsArea.addEventListener("click", function (event) {
    const button = event.target.closest(".save-btn");
    if (button) toggleSave(Number(button.dataset.id));
  });
  drawCards("All");
}

// Filter the workshop cards with one listener.
const filters = document.querySelector("#filters");
if (filters) {
  filters.addEventListener("click", function (event) {
    const button = event.target.closest(".filter-btn");
    if (!button) return;
    const buttons = filters.querySelectorAll(".filter-btn");
    for (const item of buttons) {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    }
    drawCards(button.dataset.category);
  });
}

// Find a workshop from the id in the detail page URL.
function showWorkshopDetail() {
  const title = document.querySelector("#detailTitle");
  if (!title) return;
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const workshop = items.find(function (item) { return item.id === id; }) || items[0];
  title.textContent = workshop.title;
  document.querySelector("#detailCategory").textContent = workshop.category;
  document.querySelector("#detailDescription").textContent = workshop.detail;
  document.querySelector("#detailImage").src = workshop.image;
  document.querySelector("#detailImage").alt = workshop.alt;
  document.querySelector("#detailBring").textContent = workshop.bring;
  document.querySelector("#detailTip").textContent = workshop.tip;
  document.querySelector("#detailLink").href = "contact.html?workshop=" + encodeURIComponent(workshop.title);
}
showWorkshopDetail();

// Show or hide extra information on the detail page.
const moreBtn = document.querySelector("#moreBtn");
if (moreBtn) {
  moreBtn.addEventListener("click", function () {
    const more = document.querySelector("#moreText");
    const hidden = more.classList.toggle("d-none");
    moreBtn.textContent = hidden ? "Read more" : "Show less";
    moreBtn.setAttribute("aria-expanded", String(!hidden));
  });
}

// Count the number of characters in the contact message.
const message = document.querySelector("#message");
if (message) {
  const counter = document.querySelector("#charCount");
  message.addEventListener("input", function () {
    counter.textContent = message.value.length;
  });
  const params = new URLSearchParams(window.location.search);
  const selected = params.get("workshop");
  if (selected) {
    const topic = document.querySelector("#topic");
    for (const option of topic.options) {
      if (option.value === selected) topic.value = selected;
    }
  }
}

// Check the inquiry form and show a demo confirmation message.
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const name = document.querySelector("#firstName").value.trim();
    document.querySelector("#formStatus").textContent = "Thanks, " + name + "! Your message looks ready. This form does not send emails yet.";
    contactForm.reset();
    document.querySelector("#charCount").textContent = "0";
  });
}
updateSavedCount();
