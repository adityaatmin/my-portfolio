console.log("JS JALAN");

// FADE IN ONLY ON FIRST LOAD
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
});

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

const scrollBar = document.querySelector(".scroll-bar");

  const scrollTop = window.scrollY;
  const height = document.body.scrollHeight - window.innerHeight;
  const progress = (scrollTop / height) * 100;

  if (scrollBar) {
    scrollBar.style.width = progress + "%";
  }
});

  // 🔥 PARALLAX
  const blur = document.querySelector(".bg-blur");
  if (blur) {
    blur.style.transform = `translateY(${scrollY * 0.3}px)`;
  }

  // 🔥 NAVBAR EFFECT
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    if (scrollY > 50) {
      navbar.style.background = "rgba(10,10,20,0.95)";
      navbar.style.padding = "15px 60px";
    } else {
      navbar.style.background = "rgba(15,15,25,0.7)";
      navbar.style.padding = "20px 60px";
    }
  }

  // 🔥 ACTIVE NAV
  let current = "";
  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".navbar a").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });


document.addEventListener("DOMContentLoaded", () => {

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");

        const children = entry.target.querySelectorAll(".reveal");

        children.forEach((el, i) => {
          setTimeout(() => {
            el.classList.add("active");
          }, i * 120);
        });

        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  document.querySelectorAll("section").forEach(section => {
    observer.observe(section);
  });

});

console.log(document.querySelectorAll(".reveal"));

const glow = document.querySelector(".cursor-glow");

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
  });
});

//CONTACT MEEEE

function kirimWA() {
  const nama = document.getElementById("nama").value;
  const tujuan = document.getElementById("tujuan").value;
  const pesan = document.getElementById("pesan").value;

  const text = `Halo, saya ${nama}%0A
Tujuan: ${tujuan}%0A
Pesan: ${pesan}`;

  const nomor = "6281262355630"; // GANTI NOMOR LU

  window.open(`https://wa.me/${nomor}?text=${text}`, "_blank");
}

function kirimEmail() {
  const nama = document.getElementById("nama").value;
  const tujuan = document.getElementById("tujuan").value;
  const pesan = document.getElementById("pesan").value;

  const subject = encodeURIComponent(tujuan);
  const body = encodeURIComponent(`Nama: ${nama}\n\nPesan:\n${pesan}`);

  window.location.href = `mailto:padityapratama39@gmail.com?subject=${subject}&body=${body}`;
}

// THEME TOGGLE
const themeBtn = document.getElementById('theme-toggle');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');

  // ganti icon
  themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';

  // opsional: simpan preferensi user ke localStorage
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// load preferensi user
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if(savedTheme) {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(savedTheme);
    themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }
});

const cursor = document.createElement('div');
cursor.id = 'cursor';
document.body.appendChild(cursor);
document.addEventListener('mousemove', e => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

const skillData = {
  "React JS": {
    desc: "Saya menggunakan React untuk membangun UI yang modular dan scalable. Fokus saya pada clean component structure, reusable logic, dan performa yang optimal untuk aplikasi modern."
  },
  "Tailwind CSS": {
    desc: "Tailwind saya gunakan untuk mempercepat proses styling tanpa mengorbankan konsistensi desain. Saya terbiasa membangun layout responsive dengan utility-first approach."
  },
  "JavaScript": {
    desc: "JavaScript adalah fondasi utama saya dalam membangun interaksi web. Saya memahami konsep DOM manipulation, asynchronous programming, dan logic flow untuk aplikasi real-world."
  },
  "Node JS": {
    desc: "Node.js saya gunakan untuk membangun backend sederhana, API, dan integrasi data. Fokus saya pada efisiensi, struktur code yang rapi, dan scalability."
  }
};

// SKILLS ANIMATIONS
const skills = document.querySelectorAll(".skill-card");
const popup = document.getElementById("skillPopup");
const popupTitle = document.getElementById("popupTitle");
const popupIcon = document.getElementById("popupIcon");
const popupDesc = document.getElementById("popupDesc");
const popupClose = document.getElementById("popupClose");

skills.forEach(card => {
  card.addEventListener("click", () => {

    // ACTIVE
    card.classList.toggle("active");

    // SHOW POPUP
    popup.classList.add("active");

    // TITLE
    popupTitle.textContent = card.dataset.skill;

    const data = skillData[card.dataset.skill];
    popupDesc.textContent = data.desc;

    // ICON COPY
    const icon = card.querySelector("svg").outerHTML;
    popupIcon.innerHTML = icon;

    // RESET WARNA
    popupIcon.className = "";

    // APPLY WARNA SESUAI SKILL
    if(card.classList.contains("react")) popupIcon.classList.add("react");
    if(card.classList.contains("tailwind")) popupIcon.classList.add("tailwind");
    if(card.classList.contains("js")) popupIcon.classList.add("js");
    if(card.classList.contains("node")) popupIcon.classList.add("node");

  });
});

// CLOSE POPUP
popupClose.addEventListener("click", () => {
  popup.classList.remove("active");

  skills.forEach(card => {
    card.classList.remove("active");
  });

  popupDesc.textContent = "";
});

// HERO IMAGE FADE-IN (opsional)
const heroImage = document.querySelector(".image-card");
if (heroImage) {
  const heroObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        heroImage.classList.add("show"); // pake class 'show' untuk fade-in
        obs.unobserve(heroImage);
      }
    });
  }, { threshold: 0.2 });
  
  heroObserver.observe(heroImage);
}

// Popup Projek
const projectCards = document.querySelectorAll(".project-card");
const projectPopup = document.getElementById("projectPopup");

const projectTitle = document.getElementById("projectTitle");
const projectImage = document.getElementById("projectImage");
const projectDesc = document.getElementById("projectDesc");
const projectTech = document.getElementById("projectTech");
const projectLink = document.getElementById("projectLink");
const projectLive = document.getElementById("projectLive");
const projectGithub = document.getElementById("projectGithub");
const projectClose = document.getElementById("projectClose");

const projectData = [
  {
    title: "Website Restaurant",
    desc: "Website restoran yang dirancang untuk meningkatkan engagement pelanggan dan memperkuat branding bisnis.",
    img: "https://via.placeholder.com/600x300",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "#",
    github: "#"
  },
  {
    title: "Landing Page",
    desc: "Landing page dengan struktur high-conversion. Dirancang untuk meningkatkan klik dan engagement.",
    img: "https://via.placeholder.com/600x300",
    tech: ["HTML", "CSS"],
    live: "#",
    github: "#"
  },
  {
    title: "Portfolio Design",
    desc: "Portfolio clean & modern untuk personal branding dengan fokus UI/UX.",
    img: "https://via.placeholder.com/600x300",
    tech: ["HTML", "CSS", "JS"],
    live: "#",
    github: "#"
  }
];

// CLICK CARD
projectCards.forEach(card => {
  card.addEventListener("click", () => {
    console.log("KECLICK");
    console.log(projectData);
    const index = card.dataset.project;
    const data = projectData[index];

    projectTitle.textContent = data.title;
    projectImage.src = data.img;
    projectDesc.textContent = data.desc;

    projectTech.innerHTML = data.tech
      .map(t => `<span>${t}</span>`)
      .join("");

    projectLive.href = data.live;
    projectGithub.href = data.github;

    projectPopup.classList.add("active");
  });
});

// CLOSE
projectClose.addEventListener("click", () => {
  projectPopup.classList.remove("active");
});

// ==========================
// TYPING HERO TEXT
// ==========================
const words = ["Web Developer", "UI/UX Designer", "VideoGrapher", "Editor"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {
  currentWord = words[i];

  if (isDeleting) {
    j--;
  } else {
    j++;
  }

  document.getElementById("typing").textContent = currentWord.substring(0, j);

  if (!isDeleting && j === currentWord.length) {
    setTimeout(() => isDeleting = true, 1200);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 60 : 100);
}

type();

// SPOTLIGHT FOLLOW MOUSE
const light = document.createElement("div");
light.classList.add("spotlight");
document.body.appendChild(light);

document.addEventListener("mousemove", (e) => {
  light.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// NAV INDICATOR MOVE
const links = document.querySelectorAll(".nav-right a");
const indicator = document.querySelector(".nav-indicator");

// HOVER
links.forEach(link => {
  link.addEventListener("mouseenter", () => {
    indicator.style.width = link.offsetWidth + "px";
    indicator.style.left = link.offsetLeft + "px";
  });
});

// LEAVE → balik ke active
document.querySelector(".nav-right").addEventListener("mouseleave", () => {
  setActiveIndicator();
});

// ACTIVE SCROLL
function setActiveIndicator() {
  let current = "";

  document.querySelectorAll("section").forEach(section => {
    const sectionTop = section.offsetTop - 120;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  links.forEach(link => {
    if (link.getAttribute("href") === "#" + current) {
      indicator.style.width = link.offsetWidth + "px";
      indicator.style.left = link.offsetLeft + "px";
    }
  });
}

window.addEventListener("scroll", setActiveIndicator);
window.addEventListener("load", setActiveIndicator);

// COUNT ANIMATION
const counters = document.querySelectorAll(".stat h3");

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const target = +el.dataset.target;
      let count = 0;

      const update = () => {
        count += Math.ceil(target / 40);
        if(count < target){
          el.textContent = count;
          requestAnimationFrame(update);
        } else {
          el.textContent = target + "+";
        }
      };

      update();
      countObserver.unobserve(el);
    }
  });
});

counters.forEach(c => countObserver.observe(c));

// HERO IMAGE PARALLAX
const heroImg = document.querySelector(".image-card");

document.addEventListener("mousemove", (e) => {
  if(!heroImg) return;

  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;

  heroImg.style.transform = `translate(${x}px, ${y}px)`;
});

// BUTTON GLOW FOLLOW
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty("--x", (e.clientX - rect.left) + "px");
    btn.style.setProperty("--y", (e.clientY - rect.top) + "px");
  });
});

const TESTI_KEY = "testimonials_data";

let currentUser = localStorage.getItem("user_id");

if (!currentUser) {
  currentUser = "user_" + Date.now();
  localStorage.setItem("user_id", currentUser);
}

let selectedRating = 0;

document.querySelectorAll(".rating-input span").forEach(star => {
  star.addEventListener("mouseover", () => {
    const rating = star.dataset.rate;

    document.querySelectorAll(".rating-input span").forEach((s, i) => {
      s.classList.toggle("active", i < rating);
    });

    document.getElementById("previewStars").textContent =
      "★".repeat(rating) + "☆".repeat(5 - rating);
  });

  
  document.querySelector(".rating-input").addEventListener("mouseleave", () => {
    document.querySelectorAll(".rating-input span").forEach((s, i) => {
      s.classList.toggle("active", i < selectedRating);
    });

    document.getElementById("previewStars").textContent =
      "★".repeat(selectedRating) + "☆".repeat(5 - selectedRating);
  });

  star.addEventListener("click", () => {
    selectedRating = star.dataset.rate;

    document.querySelectorAll(".rating-input span").forEach(s => {
      s.classList.remove("active");
    });

    for (let i = 0; i < selectedRating; i++) {
      document.querySelectorAll(".rating-input span")[i].classList.add("active");
    }

    const previewStars = document.getElementById("previewStars");

    previewStars.textContent =
      "★".repeat(selectedRating) +
      "☆".repeat(5 - selectedRating);
  });
});

// TESTIMONIAL
const col1 = document.getElementById("col1");
const col2 = document.getElementById("col2");

let toggleColumn = true;

const defaultTesti = [
  { name: "Unknown Person", role: "Owner Cafe", msg: "Website lumayan memanjakan mata", user: "system" },
  { name: "Dapit", role: "Pejuang Rupiah", msg: "Code bersih dan mudah dikembangkan.", user: "system" },
  { name: "Budianto", role: "Client", msg: "Desain nya lumayan modern lahh", user: "system" },
  { name: "Nilaaa", role: "Teman Atmin Jir", msg: "Respon atmin cepat sangat lah", user: "system" }
];

function createCard(name, role, msg, rating, index, user) {
  const colors = [
    "linear-gradient(135deg,#6366f1,#ec4899)",
    "linear-gradient(135deg,#22c55e,#4ade80)",
    "linear-gradient(135deg,#f97316,#fb923c)",
    "linear-gradient(135deg,#0ea5e9,#38bdf8)"
  ];

  const bg = colors[index % colors.length];

  const card = document.createElement("div");
  const initial = name.charAt(0).toUpperCase();
  card.className = "testi-card premium";

  card.innerHTML = `
    <div class="testi-header">
      <div class="avatar" style="background:${bg}">${initial}</div>
      <div>
        <h4>${name}</h4>
        <span>${role}</span>
      </div>
    </div>
    <div class="stars">
      ${"★".repeat(rating || 5)}
    </div>
    <p>"${msg}"</p>
  ${user === currentUser ? `
    <div class="testi-actions">
      <button onclick="editTesti(${index})">✏️</button>
      <button onclick="deleteTesti(${index})">🗑️</button>
    </div>
  ` : ""}
  `;

  return card;
}

function renderTestimonials(data) {
  if (!data || data.length === 0) {
    col1.innerHTML = "<p style='opacity:0.5'>Belum ada testimonial</p>";
    col2.innerHTML = "";
    return;
  }
  col1.innerHTML = "";
  col2.innerHTML = "";

  data.forEach((t, i) => {
    const card = createCard(t.name, t.role, t.msg, t.rating, i, t.user);

    if (i % 2 === 0) col1.appendChild(card);
    else col2.appendChild(card);
  });

  // infinite scroll
  col1.innerHTML += col1.innerHTML;
  col2.innerHTML += col2.innerHTML;
}

function loadTestimonial() {
  let data = JSON.parse(localStorage.getItem(TESTI_KEY));

  if (!data || data.length === 0) {
    data = defaultTesti;
  }

  renderTestimonials(data);
}

function addTestimonial() {
  const name = document.getElementById("testiName").value;
  const role = document.getElementById("testiRole").value;
  const msg = document.getElementById("testiMsg").value;

  if (!name || !role || !msg) return;

  const newTesti = { name, role, msg, rating: selectedRating, user: currentUser };

  let data = JSON.parse(localStorage.getItem(TESTI_KEY)) || [];

  data.unshift(newTesti);
  if (data.length > 10) {
    data.pop();
  }

  localStorage.setItem(TESTI_KEY, JSON.stringify(data));

  renderTestimonials(data);

  document.getElementById("testiName").value = "";
  document.getElementById("testiRole").value = "";
  document.getElementById("testiMsg").value = "";

  selectedRating = 0;

  document.getElementById("previewStars").textContent = "☆☆☆☆☆";

  document.querySelectorAll(".rating-input span").forEach(s => {
    s.classList.remove("active");
  });

  const btn = document.querySelector(".testimonial-right button");
  btn.textContent = "Terkirim ✓";

  setTimeout(() => {
    btn.textContent = "Kirim Ulasan";
  }, 2000);
}

function deleteTesti(index) {
  let data = JSON.parse(localStorage.getItem(TESTI_KEY)) || [];

  data.splice(index, 1);

  localStorage.setItem(TESTI_KEY, JSON.stringify(data));

  renderTestimonials(data);
}

function editTesti(index) {
  let data = JSON.parse(localStorage.getItem(TESTI_KEY)) || [];

  const t = data[index];

  document.getElementById("testiName").value = t.name;
  document.getElementById("testiRole").value = t.role;
  document.getElementById("testiMsg").value = t.msg;

  data.splice(index, 1);

  localStorage.setItem(TESTI_KEY, JSON.stringify(data));

  renderTestimonials(data);
}

loadTestimonial();

// ==========================
// LIVE PREVIEW TESTIMONIAL
// ==========================
const previewName = document.getElementById("previewName");
const previewMsg = document.getElementById("previewMsg");
const previewRole = document.getElementById("previewRole");

const inputName = document.getElementById("testiName");
const inputMsg = document.getElementById("testiMsg");
const inputRole = document.getElementById("testiRole");

// NAME
inputName.addEventListener("input", () => {
  previewName.textContent = inputName.value || "Nama";
});

// MESSAGE
inputMsg.addEventListener("input", () => {
  previewMsg.textContent = inputMsg.value || "Pesan akan muncul di sini...";
});

// ROLE (INI YANG LU KURANG)
inputRole.addEventListener("input", () => {
  previewRole.textContent = inputRole.value || "User";
});

function copyEmail() {
  const email = document.getElementById("emailText").innerText;
  navigator.clipboard.writeText(email);

  alert("Email copied!");
}

document.querySelectorAll(".contact-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
  });
});

lucide.createIcons();