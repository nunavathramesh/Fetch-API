/* ---------------- USERS DATA (full 10 users) ---------------- */
const users = [
  {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
    "address": {
      "street": "Kulas Light",
      "suite": "Apt. 556",
      "city": "Gwenborough",
      "zipcode": "92998-3874",
      "geo": { "lat": "-37.3159", "lng": "81.1496" }
    },
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
      "name": "Romaguera-Crona",
      "catchPhrase": "Multi-layered client-server neural-net",
      "bs": "harness real-time e-markets"
    }
  },
  {
    "id": 2,
    "name": "Ervin Howell",
    "username": "Antonette",
    "email": "Shanna@melissa.tv",
    "address": {
      "street": "Victor Plains",
      "suite": "Suite 879",
      "city": "Wisokyburgh",
      "zipcode": "90566-7771",
      "geo": { "lat": "-43.9509", "lng": "-34.4618" }
    },
    "phone": "010-692-6593 x09125",
    "website": "anastasia.net",
    "company": {
      "name": "Deckow-Crist",
      "catchPhrase": "Proactive didactic contingency",
      "bs": "synergize scalable supply-chains"
    }
  },
  {
    "id": 3,
    "name": "Clementine Bauch",
    "username": "Samantha",
    "email": "Nathan@yesenia.net",
    "address": {
      "street": "Douglas Extension",
      "suite": "Suite 847",
      "city": "McKenziehaven",
      "zipcode": "59590-4157",
      "geo": { "lat": "-68.6102", "lng": "-47.0653" }
    },
    "phone": "1-463-123-4447",
    "website": "ramiro.info",
    "company": {
      "name": "Romaguera-Jacobson",
      "catchPhrase": "Face to face bifurcated interface",
      "bs": "e-enable strategic applications"
    }
  },
  {
    "id": 4,
    "name": "Patricia Lebsack",
    "username": "Karianne",
    "email": "Julianne.OConner@kory.org",
    "address": {
      "street": "Hoeger Mall",
      "suite": "Apt. 692",
      "city": "South Elvis",
      "zipcode": "53919-4257",
      "geo": { "lat": "29.4572", "lng": "-164.2990" }
    },
    "phone": "493-170-9623 x156",
    "website": "kale.biz",
    "company": {
      "name": "Robel-Corkery",
      "catchPhrase": "Multi-tiered zero tolerance productivity",
      "bs": "transition cutting-edge web services"
    }
  },
  {
    "id": 5,
    "name": "Chelsey Dietrich",
    "username": "Kamren",
    "email": "Lucio_Hettinger@annie.ca",
    "address": {
      "street": "Skiles Walks",
      "suite": "Suite 351",
      "city": "Roscoeview",
      "zipcode": "33263",
      "geo": { "lat": "-31.8129", "lng": "62.5342" }
    },
    "phone": "(254)954-1289",
    "website": "demarco.info",
    "company": {
      "name": "Keebler LLC",
      "catchPhrase": "User-centric fault-tolerant solution",
      "bs": "revolutionize end-to-end systems"
    }
  },
  {
    "id": 6,
    "name": "Mrs. Dennis Schulist",
    "username": "Leopoldo_Corkery",
    "email": "Karley_Dach@jasper.info",
    "address": {
      "street": "Norberto Crossing",
      "suite": "Apt. 950",
      "city": "South Christy",
      "zipcode": "23505-1337",
      "geo": { "lat": "-71.4197", "lng": "71.7478" }
    },
    "phone": "1-477-935-8478 x6430",
    "website": "ola.org",
    "company": {
      "name": "Considine-Lockman",
      "catchPhrase": "Synchronised bottom-line interface",
      "bs": "e-enable innovative applications"
    }
  },
  {
    "id": 7,
    "name": "Kurtis Weissnat",
    "username": "Elwyn.Skiles",
    "email": "Telly.Hoeger@billy.biz",
    "address": {
      "street": "Rex Trail",
      "suite": "Suite 280",
      "city": "Howemouth",
      "zipcode": "58804-1099",
      "geo": { "lat": "24.8918", "lng": "21.8984" }
    },
    "phone": "210.067.6132",
    "website": "elvis.io",
    "company": {
      "name": "Johns Group",
      "catchPhrase": "Configurable multimedia task-force",
      "bs": "generate enterprise e-tailers"
    }
  },
  {
    "id": 8,
    "name": "Nicholas Runolfsdottir V",
    "username": "Maxime_Nienow",
    "email": "Sherwood@rosamond.me",
    "address": {
      "street": "Ellsworth Summit",
      "suite": "Suite 729",
      "city": "Aliyaview",
      "zipcode": "45169",
      "geo": { "lat": "-14.3990", "lng": "-120.7677" }
    },
    "phone": "586.493.6943 x140",
    "website": "jacynthe.com",
    "company": {
      "name": "Abernathy Group",
      "catchPhrase": "Implemented secondary concept",
      "bs": "e-enable extensible e-tailers"
    }
  },
  {
    "id": 9,
    "name": "Glenna Reichert",
    "username": "Delphine",
    "email": "Chaim_McDermott@dana.io",
    "address": {
      "street": "Dayna Park",
      "suite": "Suite 449",
      "city": "Bartholomebury",
      "zipcode": "76495-3109",
      "geo": { "lat": "24.6463", "lng": "-168.8889" }
    },
    "phone": "(775)976-6794 x41206",
    "website": "conrad.com",
    "company": {
      "name": "Yost and Sons",
      "catchPhrase": "Switchable contextually-based project",
      "bs": "aggregate real-time technologies"
    }
  },
  {
    "id": 10,
    "name": "Clementina DuBuque",
    "username": "Moriah.Stanton",
    "email": "Rey.Padberg@karina.biz",
    "address": {
      "street": "Kattie Turnpike",
      "suite": "Suite 198",
      "city": "Lebsackbury",
      "zipcode": "31428-2261",
      "geo": { "lat": "-38.2386", "lng": "57.2232" }
    },
    "phone": "024-648-3804",
    "website": "ambrose.net",
    "company": {
      "name": "Hoeger LLC",
      "catchPhrase": "Centralized empowering task-force",
      "bs": "target end-to-end models"
    }
  }
];

/* ---------------- DOM references ---------------- */
const userContainer = document.getElementById("userContainer");
const reloadBtn = document.getElementById("reloadBtn");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");

/* ---------------- Render users ---------------- */
function renderUsers() {
  userContainer.innerHTML = "";
  users.forEach((user, index) => {
    const card = document.createElement("article");
    card.className = "user-card";
    // stagger animation
    card.style.animationDelay = `${index * 0.12}s`;

    // Build content safely using DOM methods
    const name = document.createElement("h3");
    name.textContent = user.name;

    const email = document.createElement("p");
    email.innerHTML = `<strong>Email:</strong> ${user.email}`;

    const address = document.createElement("p");
    address.className = "meta";
    address.innerHTML = `<strong>Address:</strong> ${user.address.street}, ${user.address.city}`;

    const btn = document.createElement("button");
    btn.className = "contact-btn";
    btn.type = "button";
    btn.textContent = "📩 Contact";
    btn.addEventListener("click", () => openModal(user));

    card.appendChild(name);
    card.appendChild(email);
    card.appendChild(address);
    card.appendChild(btn);

    userContainer.appendChild(card);
  });
}

/* ---------------- Modal ---------------- */
function openModal(user) {
  modalContent.innerHTML = `
    <h3 id="modalTitle">${escapeHtml(user.name)}</h3>
    <p><strong>Username:</strong> ${escapeHtml(user.username)}</p>
    <p><strong>Email:</strong> ${escapeHtml(user.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(user.phone)}</p>
    <p><strong>Website:</strong> <a href="https://${escapeHtml(user.website)}" target="_blank" rel="noopener">${escapeHtml(user.website)}</a></p>
    <p><strong>Company:</strong> ${escapeHtml(user.company.name)}</p>
    <p class="meta"><strong>Address:</strong> ${escapeHtml(user.address.suite)} ${escapeHtml(user.address.street)}, ${escapeHtml(user.address.city)} (${escapeHtml(user.address.zipcode)})</p>
  `.trim();

  modalOverlay.classList.add("open");
  modalOverlay.setAttribute("aria-hidden", "false");
}

/* close modal */
function closeModal() {
  modalOverlay.classList.remove("open");
  modalOverlay.setAttribute("aria-hidden", "true");
}

/* click outside modal to close */
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
modalClose.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------------- Reload button ---------------- */
reloadBtn.addEventListener("click", () => {
  // if you later fetch from API, you can check navigator.onLine etc.
  // For offline/local JSON we just re-render:
  renderUsers();
});

/* ---------------- TO-DO LOGIC ---------------- */
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => { if (e.key === "Enter") addTask(); });

function addTask() {
  const val = taskInput.value.trim();
  if (!val) return;
  const li = document.createElement("li");
  li.className = "task";
  li.innerHTML = `
    <span>${escapeHtml(val)}</span>
    <div class="actions">
      <button class="complete-btn" title="Complete">✔</button>
      <button class="delete-btn" title="Delete">🗑</button>
    </div>
  `;
  taskList.prepend(li);
  taskInput.value = "";
}

/* Event delegation for complete/delete */
taskList.addEventListener("click", (e) => {
  const btn = e.target;
  const li = btn.closest("li");
  if (!li) return;
  if (btn.classList.contains("complete-btn")) {
    li.classList.toggle("completed");
  } else if (btn.classList.contains("delete-btn")) {
    li.remove();
  }
});

/* ---------------- Utilities ---------------- */
function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* Initial render */
renderUsers();
