// ================================
// Main JavaScript File
// ================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initTheme();
    initLoader();
    initNavbar();
    // initTypingEffect(); // Removed for the new hero design
    initProjects();
    initExperience();
    initSkills();
    initContact();
    initScrollAnimations();
    initSmoothScroll();
    initResumeDownload();
});

// ================================
// Theme Engine
// ================================
function initTheme() {
    const themeToggle = document.getElementById('checkbox');
    const currentTheme = localStorage.getItem('theme') ? localStorage.getItem('theme') : null;

    if (currentTheme) {
        document.body.classList.add(currentTheme + '-theme');

        if (currentTheme === 'dark') {
            themeToggle.checked = true;
        }
    }

    themeToggle.addEventListener('change', function (e) {
        if (e.target.checked) {
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
        }
    });
}

// ================================
// Loader
// ================================
function initLoader() {
    const loader = document.getElementById('loader');

    // Hide loader after page loads with a smaller delay
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 300);
    });

    // Safety fallback: hide loader after 3 seconds anyway
    setTimeout(() => {
        if (!loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
        }
    }, 3000);
}

// ================================
// Navbar
// ================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link based on scroll position
        updateActiveNavLink();
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// ================================
// Typing Effect
// ================================
function initTypingEffect() {
    const text = "Elligari Praveena";
    const typingElement = document.getElementById('typingText');
    let index = 0;

    // Clear initial text
    typingElement.textContent = '';

    function type() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 150);
        }
    }

    // Start typing after a short delay
    setTimeout(type, 500);
}

// ================================
// Projects Section
// ================================
function initProjects() {
    const projectsGrid = document.getElementById('projectsGrid');

    projects.forEach((project, index) => {
        const projectCard = createProjectCard(project, index);
        projectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project, index) {
    const card = document.createElement('div');
    card.className = 'project-row fade-in';
    card.style.animationDelay = `${index * 0.1}s`;

    // Create tech tags HTML
    const techTags = project.tech.map(tech =>
        `<span class="tech-tag">${tech}</span>`
    ).join('');

    card.innerHTML = `
        <div class="project-image-container">
            <img src="${project.image}" alt="${project.title}" 
                 loading="lazy" decoding="async"
                 onerror="this.src='https://via.placeholder.com/600x400/8b5cf6/ffffff?text=${encodeURIComponent(project.title)}'">
        </div>
        <div class="project-content-container">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="tech-stack">${techTags}</div>
            <div class="project-links">
                ${project.demo ? `<a href="${project.demo}" class="btn-view-project" target="_blank" rel="noopener noreferrer">View Project</a>` : ''}
                ${project.github ? `<a href="${project.github}" class="project-link" style="font-size:24px; color:var(--text-main); transition:color 0.3s;" onmouseover="this.style.color='var(--accent-yellow)'" onmouseout="this.style.color='var(--text-main)'" target="_blank" rel="noopener noreferrer" title="View Source on GitHub">
                    <i class="fab fa-github"></i>
                </a>` : ''}
            </div>
        </div>
    `;

    return card;
}

// ================================
// Experience Section
// ================================
function initExperience() {
    const timeline = document.getElementById('experienceTimeline');

    experience.forEach((item, index) => {
        const timelineItem = createTimelineItem(item, index);
        timeline.appendChild(timelineItem);
    });
}

function createTimelineItem(item, index) {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.style.animationDelay = `${index * 0.15}s`;

    timelineItem.innerHTML = `
        <span class="timeline-date">${item.date}</span>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-company">${item.company}</p>
        <p class="timeline-description">${item.description}</p>
    `;

    return timelineItem;
}

// ================================
// Skills Section
// ================================
function initSkills() {
    const skillsGrid = document.getElementById('skillsGrid');

    skills.forEach((skill, index) => {
        const skillCard = createSkillCard(skill, index);
        skillsGrid.appendChild(skillCard);
    });
}

function createSkillCard(skill, index) {
    const card = document.createElement('div');
    card.className = 'skill-card fade-in';
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
        <div class="skill-icon">
            <i class="${skill.icon}" style="color: ${skill.color}"></i>
        </div>
        <div class="skill-name">${skill.name}</div>
    `;

    return card;
}

// ================================
// Contact Section
// ================================
function initContact() {
    // Handled in HTML for the new simplified design
}

function createContactItem(icon, label, value, link) {
    const item = document.createElement('div');
    item.className = 'contact-item';

    const content = link
        ? `<a href="${link}">${value}</a>`
        : `<p>${value}</p>`;

    item.innerHTML = `
        <div class="contact-icon">
            <i class="fas ${icon}"></i>
        </div>
        <div class="contact-details">
            <h3>${label}</h3>
            ${content}
        </div>
    `;

    return item;
}

// ================================
// Scroll Animations
// ================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach(el => {
        observer.observe(el);
    });
}

// ================================
// Smooth Scroll
// ================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for navbar height

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ================================
// Resume Download
// ================================
function initResumeDownload() {
    const downloadBtn = document.getElementById('downloadResume');

    downloadBtn.addEventListener('click', (e) => {
        // Check if resume link exists
        if (!resumeLink || resumeLink === "path/to/resume.pdf") {
            e.preventDefault();
            alert('Resume file not yet configured. Please update the resumeLink in constants.js');
        } else {
            // Create a temporary link and trigger download
            const link = document.createElement('a');
            link.href = resumeLink;
            link.download = 'Elligari_Praveena_Resume.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    });
}

// ================================
// Utility Functions
// ================================

// Debounce function for performance optimization
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add debounced scroll listener
window.addEventListener('scroll', debounce(() => {
    // Any additional scroll-based functionality can be added here
}, 10));
