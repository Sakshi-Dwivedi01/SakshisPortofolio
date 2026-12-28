const PROJECT_DETAILS = {
  food: {
    badge: "Full Stack Web Application",
    title: "Food Ordering Website",
    summary:
      "A complete online food ordering web application bridging an interactive multi-page frontend storefront with a Java Spring Boot backend for order processing.",
    bullets: [
      "Designed responsive Home, Menu, Cart, and Checkout pages using HTML5, CSS3, and JavaScript.",
      "Implemented client-side interactive cart updates and form validation workflows.",
      "Integrated frontend actions with Java Spring Boot backend endpoints for end-to-end order processing.",
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Java Spring Boot"],
    repoUrl: "https://github.com/Sakshi-Dwivedi01/food_ordering_website",
  },
  objectDetection: {
    badge: "Deep Learning · Computer Vision",
    title: "Object Detection System",
    summary:
      "A Deep Learning computer vision project built to detect, localize, and classify objects within visual inputs through an end-to-end neural network inference pipeline.",
    bullets: [
      "Structured image preprocessing and input normalization for consistent object detection.",
      "Applied deep learning detection models for bounding-box localization and multi-class recognition.",
      "Organized clean evaluation workflows to inspect predicted labels and visual detection outputs.",
    ],
    tech: ["Python", "Deep Learning", "TensorFlow", "Computer Vision"],
  },
  fogVision: {
    badge: "Computer Vision System",
    title: "Smart Fog Vision System",
    summary:
      "An intelligent computer vision enhancement system designed to improve scene visibility, contrast, and structural clarity in foggy or low-visibility environments.",
    bullets: [
      "Targeted visibility degradation caused by fog and atmospheric haze in image frames.",
      "Built an automated vision enhancement pipeline to recover contrast and foreground details.",
      "Designed to support clearer perception for low-visibility monitoring and assistance use cases.",
    ],
    tech: ["Python", "Computer Vision", "Image Processing", "AI / ML"],
  },
  twinkle: {
    badge: "Application Development",
    title: "Twinkle — Smart Alarm App",
    summary:
      "A dedicated alarm and daily reminder application designed with a clean interface to help users configure schedules, manage recurring alerts, and stay on routine.",
    bullets: [
      "Implemented core alarm creation, editing, toggle, and scheduling workflows.",
      "Focused on clarity, minimal friction, and responsive user feedback across time settings.",
      "Structured modular application logic for reliable alert state management.",
    ],
    tech: ["App Development", "UI / UX Design", "Scheduling Logic"],
  },
  rag: {
    badge: "Generative AI · RAG",
    title: "DocuMind RAG Knowledge Assistant",
    summary:
      "A Retrieval-Augmented Generation (RAG) assistant that indexes uploaded documents into semantic vector embeddings to answer questions accurately from retrieved source context.",
    bullets: [
      "Implemented text extraction, chunking, and vector embedding indexing for fast semantic retrieval.",
      "Grounded LLM responses in retrieved document snippets to reduce hallucinations.",
      "Exposed a clean web Q&A interface backed by a Python and Flask service.",
    ],
    tech: ["Python", "LLMs", "RAG", "Embeddings", "Flask"],
  },
  resumeCopilot: {
    badge: "Generative AI · NLP",
    title: "AI Career & Resume Copilot",
    summary:
      "A Generative AI web application that analyzes candidate resumes against target job descriptions to identify skill gaps and generate role-specific interview preparation.",
    bullets: [
      "Built structured prompt pipelines for ATS keyword alignment and bullet-point improvements.",
      "Generated tailored technical and behavioral interview questions based on target role requirements.",
      "Presented clear, scannable feedback in an intuitive web dashboard.",
    ],
    tech: ["Generative AI", "Prompt Engineering", "Python", "Web UI"],
  },
  codeReviewer: {
    badge: "Generative AI · Agents",
    title: "Gen AI Code Reviewer & Explainer",
    summary:
      "An LLM-powered developer assistant that reviews Java and Python code snippets to detect edge-case bugs, analyze time/space complexity, and propose clean refactors.",
    bullets: [
      "Designed multi-step review prompts checking correctness, readability, and edge cases.",
      "Generated clear Big-O complexity explanations and step-by-step code walkthroughs.",
      "Tailored for Java, Python, and frontend JavaScript workflows.",
    ],
    tech: ["Gen AI", "LLMs", "Python", "Java", "JavaScript"],
  },
  studyStudio: {
    badge: "Generative AI · EdTech",
    title: "AI Study Notes & Flashcard Studio",
    summary:
      "A Generative AI productivity app that transforms dense lecture notes and technical articles into concise summaries, key concepts, and interactive flashcards.",
    bullets: [
      "Enforced structured JSON output schemas for reliable flashcard and quiz generation.",
      "Built an interactive study card UI for fast review and active recall.",
      "Streamlined note-to-quiz workflows with Python backend processing.",
    ],
    tech: ["Generative AI", "Structured Output", "HTML/CSS/JS", "Python"],
  },
  attrition: {
    badge: "Machine Learning · Flask",
    title: "Employee Attrition Prediction System",
    summary:
      "An end-to-end Machine Learning application predicting whether an employee is likely to leave an organization, deployed through a Flask web interface.",
    bullets: [
      "Implemented Logistic Regression for binary attrition classification on employee HR data.",
      "Executed data preprocessing, feature encoding, scaling, and model evaluation.",
      "Deployed the best-performing model through a Flask-based web application.",
    ],
    tech: ["Python", "Scikit-learn", "TensorFlow", "Flask", "Pandas"],
  },
  quiz: {
    badge: "Core Java · OOP",
    title: "Java Quiz Game",
    summary:
      "A structured console-based quiz application in Core Java applying Object-Oriented Programming and the Java Collections Framework.",
    bullets: [
      "Organized multiple-choice questions and user state using the Java Collections Framework.",
      "Applied OOP principles for modular, maintainable application design.",
      "Implemented interactive quiz progression and automated score calculation.",
    ],
    tech: ["Core Java", "Collections Framework", "OOP"],
  },
};

// Footer year
const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Scroll progress bar & active navigation highlight
const scrollProgress = document.getElementById("scrollProgress");
const navAnchors = document.querySelectorAll(".nav-links a[data-nav]");
const trackedSections = Array.from(navAnchors)
  .map((a) => document.getElementById(a.dataset.nav))
  .filter(Boolean);

function updateScrollUI() {
  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;
  }

  let currentId = "";
  const offset = 140;
  for (const sec of trackedSections) {
    if (window.scrollY >= sec.offsetTop - offset) {
      currentId = sec.id;
    }
  }

  navAnchors.forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === currentId);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

// Reveal animations
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

// Project filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".featured-grid .project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const selected = b === btn;
      b.classList.toggle("active", selected);
      b.setAttribute("aria-selected", String(selected));
    });

    projectCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// Project detail modal
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalBullets = document.getElementById("modalBullets");
const modalTech = document.getElementById("modalTech");
const modalRepoWrap = document.getElementById("modalRepoWrap");
const modalRepoLink = document.getElementById("modalRepoLink");

function openProjectModal(key) {
  const data = PROJECT_DETAILS[key];
  if (!data || !modal) return;

  modalBadge.textContent = data.badge;
  modalTitle.textContent = data.title;
  modalSummary.textContent = data.summary;

  modalBullets.innerHTML = "";
  data.bullets.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalBullets.appendChild(li);
  });

  modalTech.innerHTML = "";
  data.tech.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    modalTech.appendChild(span);
  });

  if (modalRepoWrap && modalRepoLink) {
    if (data.repoUrl) {
      modalRepoLink.href = data.repoUrl;
      modalRepoWrap.hidden = false;
    } else {
      modalRepoWrap.hidden = true;
    }
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-detail-btn").forEach((btn) => {
  btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
});

if (modalClose) {
  modalClose.addEventListener("click", closeProjectModal);
}

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeProjectModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeProjectModal();
  }
});

// Copy email button
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.copy;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied to Clipboard!";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email Address";
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });
}

// Mailto quick form
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const subject = document.getElementById("senderSubject").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    const body = `Hi Sakshi,\n\n${message}\n\nBest regards,\n${name}`;
    const mailtoUrl = `mailto:dwivedisakshids20@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  });
}
