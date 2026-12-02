/* =========================================================
    PROJECT DATA
========================================================= */

const projects = [
    {
        title: {
            es: "Migración a Laravel 11 y app móvil en imbhu.com",
            en: "Laravel 4 to 11 Migration & Mobile App for imbhu.com"
        },
        description: {
            es: "Migré la plataforma web desde Laravel 4 (PHP 5.6) hasta Laravel 11 (PHP 8.4), refactorizando rutas, controladores, consultas y dependencias obsoletas. Además, rediseñé la interfaz para móviles del home y las categorías. También se generó su aplicación Android (APK) mediante TWA.",
            en: "I migrated the web platform from Laravel 4 (PHP 5.6) to Laravel 11 (PHP 8.4), refactoring outdated routes, controllers, queries, and dependencies. Additionally, I redesigned the mobile interface for the home page and categories. Its Android application (APK) was also generated using TWA."
        },
        images: [
            "/images/projects/imbhu/home-desktop.png",
            "/images/projects/imbhu/home-mobile.jpg",
            "/images/projects/imbhu/categories-mobile.jpg"
        ],
        tags: ["PHP", "Laravel", "MySQL", "PWA/APK"],
        categories: ["php", "laravel", "database", "api"],
        code: "#",
        preview: "#"
    }
];

/* =========================================================
    TRANSLATIONS
========================================================= */

const translations = {
    es: {
        "nav.about": "Sobre mí",
        "nav.technologies": "Stack técnico",
        "nav.experience": "Experiencia",
        "nav.projects": "Proyectos",
        "nav.usefulSites": "Sitios útiles",
        "nav.contact": "Contacto",

        "hero.iam": "Soy",
        "hero.name": "Miguel Carmona",
        "hero.descriptionLead": "Ingeniero en Sistemas especializado en desarrollo web",
        "hero.descriptionBody": ", enfocado en construir, mantener y mejorar aplicaciones,",
        "hero.descriptionHighlight": "APIs e integraciones con bases de datos y servicios externos.",
        "hero.projectsButton": "Ver proyectos realizados",
        "hero.contactButton": "Contáctame",
        "hero.downloadCv": "Descargar CV",
        "hero.projectsTitle": "Ir a la sección de proyectos",
        "hero.contactTitle": "Ir a la sección de contacto",

        "social.linkedinTitle": "Abrir perfil de LinkedIn en una nueva pestaña",
        "social.githubTitle": "Abrir perfil de GitHub en una nueva pestaña",

        "contact.emailTitle": "Enviar un correo electrónico",
        "contact.emailToTitle": "Enviar un correo electrónico a Miguel Carmona",

        "footer.homeTitle": "Volver al inicio",
        "footer.projectsTitle": "Ver proyectos realizados",
        "footer.contactTitle": "Ver contacto",
        "footer.scrollTopTitle": "Volver arriba",

        "about.kicker": "Sobre mí",
        "about.title": "Desarrollo soluciones, no solo código.",
        "about.description": "Mi experiencia está principalmente enfocada en aplicaciones web existentes, mantenimiento, resolución de problemas e integración de sistemas.",
        "about.highlight": "Durante los últimos años he trabajado principalmente con PHP y Laravel, participando en aplicaciones que necesitan conectarse con APIs externas, marketplaces, bases de datos y otros sistemas.",
        "about.cardTitle": "Mi enfoque",
        "about.p1": "Me siento especialmente cómodo trabajando sobre aplicaciones existentes: entender cómo funcionan, encontrar errores, corregirlos y realizar cambios sin romper funcionalidades que ya están en producción.",
        "about.p2": "También tengo experiencia trabajando con bases de datos, APIs REST, integraciones externas, procesos programados y herramientas de desarrollo.",

        "tech.kicker": "Stack técnico",
        "tech.title": "Herramientas con las que trabajo",
        "tech.description": "Un resumen de las principales tecnologías y herramientas que forman parte de mi experiencia.",
        "tech.languages": "Lenguajes",
        "tech.backend": "Backend & Frameworks",
        "tech.database": "Bases de datos",
        "tech.devops": "Herramientas e Infraestructura",
        "tech.ecommerce": "E-commerce & Integraciones",
        "tech.tools": "Herramientas",

        "experience.kicker": "Experiencia laboral",
        "experience.title": "Mi historia trabajando con tecnología",
        "experience.description": "Una visión resumida de mi evolución profesional.",
        "experience.item1.date": "Enero 2011 — Enero 2013",
        "experience.item1.title": "Coordinador (E) de Informática",
        "experience.item1.text1": "Diseño, desarrollo y evolución de software a medida, orientadas a la mejora y automatizaciónde procesos operativos, nóminas e inventario.",
        "experience.item1.text2": "Diagnóstico, reparación y optimización de equipos de cómputo (hardware y software), garantizando su máximo rendimiento y prolongando su ciclo de vida operativo.",
        "experience.item2.date": "Junio 2014 — Julio 2021",
        "experience.item2.title": "Desarrollador Full Stack",
        "experience.item2.text": "Diseño, desarrollo e implementación de sistemas y plataformas web a medida, asegurando el rendimiento, la escalabilidad y las buenas prácticas del código, asumiendo roles de supervisión técnica y coordinación de proyectos.",
        "experience.item3.date": "Agosto 2019 — Mayo 2026",
        "experience.item3.title": "Desarrollador Full Stack",
        "experience.item3.text1": "Responsable del diseño arquitectónico, evolución y mantenimiento de sistemas basados en PHP y Laravel (v8 - v12).",
        "experience.item3.text2": "Ingeniería, integración y uso de servicios RESTful/APIs de plataformas de comercio electrónico (Mercado Libre, Falabella, Walmart) para sincronización masiva de inventario, actualización de catálogos y procesamiento automático de órdenes.",
        "experience.item3.text3": "Soporte técnico básico y mantenimiento de cuentas en cPanel y WHM. Resolución de incidencias, incluyendo diagnóstico de problemas de envío y recepción de correos electrónicos.",

        "projects.kicker": "Proyectos",
        "projects.title": "Algunos proyectos en los que he trabajado",
        "projects.description": "Una selección de aplicaciones, integraciones, APIs y herramientas desarrolladas o mantenidas.",

        "filters.all": "Todos",
        "filters.database": "Base de datos",

        "projects.loadMore": "Ver más",
        "projects.reset": "Restablecer",
        "projects.code": "Código",
        "projects.preview": "Vista previa",
        "projects.visualPreview": "Vista previa visual del proyecto",
        "projects.codeTitle": "Ver código del proyecto",
        "projects.codeUnavailable": "Código del proyecto no disponible",
        "projects.previewTitle": "Ver vista previa del proyecto",
        "projects.previewUnavailable": "Vista previa del proyecto no disponible",
        "projects.prevImage": "Imagen anterior",
        "projects.nextImage": "Siguiente imagen",
        "projects.openModal": "Ampliar imagen",
        "projects.closeModal": "Cerrar vista ampliada",

        "usefulSites.kicker": "Sitios útiles",
        "usefulSites.photopea": "Editor de imágenes en línea, útil para realizar ediciones rápidas sin instalar software.",
        "usefulSites.textCompare": "Herramienta para comparar rápidamente dos textos y detectar diferencias.",
        "usefulSites.unminify": "Utilidad para volver más legible código minificado y facilitar su revisión.",
        "usefulSites.visit": "Ir al sitio",
        "usefulSites.photopeaTitle": "Abrir Photopea en una nueva pestaña",
        "usefulSites.textCompareTitle": "Abrir Text Compare en una nueva pestaña",
        "usefulSites.unminifyTitle": "Abrir Unminify en una nueva pestaña",
        "usefulSites.photopeaAlt": "Logo de Photopea",
        "usefulSites.textCompareAlt": "Logo de Text Compare",
        "usefulSites.unminifyAlt": "Logo de Unminify",

        "services.kicker": "Servicios",
        "services.title": "En qué puedo ayudarte",
        "services.item1.title": "Desarrollo Web",
        "services.item1.text": "Desarrollo y mantenimiento de aplicaciones web utilizando PHP y Laravel.",
        "services.item2.title": "Mantenimiento y debugging",
        "services.item2.text": "Análisis de errores, resolución de problemas y mejoras sobre aplicaciones existentes.",
        "services.item3.title": "APIs e integraciones",
        "services.item3.text": "Integración con APIs externas y comunicación entre diferentes sistemas.",

        "contact.title": "¿Tienes un proyecto o una oportunidad?",
        "contact.description": "Si buscas alguien que pueda trabajar sobre una aplicación existente, resolver problemas o desarrollar nuevas funcionalidades con PHP y Laravel, podemos hablar.",
        "contact.button": "Hablemos",

        "footer.rights": "Todos los derechos reservados.",
        "footer.home": "Inicio",
        "footer.projects": "Proyectos",
        "footer.usefulSites": "Sitios útiles",
        "footer.contact": "Contacto"
    },

    en: {
        "nav.about": "About me",
        "nav.technologies": "Tech stack",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.usefulSites": "Useful sites",
        "nav.contact": "Contact",
        "nav.mainLabel": "Main navigation",
        "nav.technologiesTitle": "View technologies",
        "nav.experienceTitle": "View experience",
        "nav.projectsTitle": "View projects",
        "nav.usefulSitesTitle": "View useful sites",
        "nav.contactTitle": "View contact",

        "header.homeLabel": "Go to home — Miguel Carmona",
        "header.homeTitle": "Go to home",
        "header.logoAlt": "Miguel Carmona logo",
        "header.logoTitle": "Miguel Carmona logo",

        "language.toggleLabel": "Switch to Spanish",
        "language.toggleTitle": "Switch to Spanish",

        "theme.toggleLabel": "Switch between light and dark theme",
        "theme.light": "Switch to light theme",
        "theme.dark": "Switch to dark theme",

        "hero.iam": "I'm",
        "hero.name": "Miguel Carmona",
        "hero.descriptionLead": "Systems Engineer specialized in web development",
        "hero.descriptionBody": ", focused on building, maintaining and improving applications,",
        "hero.descriptionHighlight": "APIs and integrations with databases and external services.",
        "hero.projectsButton": "View my projects",
        "hero.contactButton": "Contact me",
        "hero.downloadCv": "Download CV",
        "hero.projectsTitle": "Go to projects section",
        "hero.contactTitle": "Go to contact section",

        "social.linkedinTitle": "Open LinkedIn profile in a new tab",
        "social.githubTitle": "Open GitHub profile in a new tab",

        "contact.emailTitle": "Send an email",
        "contact.emailToTitle": "Send an email to Miguel Carmona",

        "footer.homeTitle": "Go back to home",
        "footer.projectsTitle": "View projects",
        "footer.contactTitle": "View contact",
        "footer.scrollTopTitle": "Back to top",

        "about.kicker": "About me",
        "about.title": "I build solutions, not just code.",
        "about.description": "My experience is mainly focused on existing web applications, maintenance, troubleshooting and system integrations.",
        "about.highlight": "Over the last few years I have mainly worked with PHP and Laravel, participating in applications that connect with external APIs, marketplaces, databases and other systems.",
        "about.cardTitle": "My approach",
        "about.p1": "I feel especially comfortable working on existing applications: understanding how they work, finding issues, fixing them and making changes without breaking functionality already in production.",
        "about.p2": "I also have experience working with databases, REST APIs, external integrations, scheduled processes and development tools.",

        "tech.kicker": "Tech stack",
        "tech.title": "Tools I work with",
        "tech.description": "A summary of the main technologies and tools that are part of my experience.",
        "tech.languages": "Languages",
        "tech.backend": "Backend & Frameworks",
        "tech.database": "Databases",
        "tech.devops": "Tools and Infrastructure",
        "tech.ecommerce": "E-commerce & Integrations",
        "tech.tools": "Tools",

        "experience.kicker": "Work experience",
        "experience.title": "My journey working with technology",
        "experience.description": "A brief overview of my professional evolution.",
        "experience.item1.date": "January 2011 — January 2013",
        "experience.item1.title": "Acting IT Coordinator",
        "experience.item1.text1": "Designed, developed, and evolved custom software to improve and automate operational processes, payroll, and inventory.",
        "experience.item1.text2": "Diagnosed, repaired, and optimized computer equipment (hardware and software), ensuring maximum performance and extending its operational lifespan.",
        "experience.item2.date": "June 2014 — July 2021",
        "experience.item2.title": "Full Stack Developer",
        "experience.item2.text": "Designed, developed, and implemented custom web systems and platforms, ensuring performance, scalability, and adherence to coding best practices, while taking on technical supervision and project coordination responsibilities.",
        "experience.item3.date": "August 2019 — May 2026",
        "experience.item3.title": "Full Stack Developer",
        "experience.item3.text1": "Responsible for designing, developing, evolving, and maintaining systems based on PHP and Laravel (v8 - v12).",
        "experience.item3.text2": "Development, integration, and use of RESTful APIs from e-commerce platforms (Mercado Libre, Falabella, and Walmart) for large-scale inventory synchronization, catalog updates, and automated order processing.",
        "experience.item3.text3": "Basic technical support and account maintenance in cPanel and WHM. Incident resolution, including diagnosing email sending and receiving issues.",

        "projects.kicker": "Projects",
        "projects.title": "Some projects I've worked on",
        "projects.description": "A selection of applications, integrations, APIs and tools developed or maintained.",

        "filters.all": "All",
        "filters.database": "Database",

        "projects.loadMore": "View more",
        "projects.reset": "Reset",
        "projects.code": "Code",
        "projects.preview": "Preview",
        "projects.visualPreview": "Visual preview of project",
        "projects.codeTitle": "View project code",
        "projects.codeUnavailable": "Project code unavailable",
        "projects.previewTitle": "View project preview",
        "projects.previewUnavailable": "Project preview unavailable",
        "projects.prevImage": "Previous image",
        "projects.nextImage": "Next image",
        "projects.openModal": "Expand image",
        "projects.closeModal": "Close enlarged view",

        "usefulSites.kicker": "Useful sites",
        "usefulSites.photopea": "Online image editor, useful for quick edits without installing software.",
        "usefulSites.textCompare": "A tool for quickly comparing two texts and spotting differences.",
        "usefulSites.unminify": "A utility for making minified code easier to read and review.",
        "usefulSites.visit": "Go to site",
        "usefulSites.photopeaTitle": "Open Photopea in a new tab",
        "usefulSites.textCompareTitle": "Open Text Compare in a new tab",
        "usefulSites.unminifyTitle": "Open Unminify in a new tab",
        "usefulSites.photopeaAlt": "Photopea logo",
        "usefulSites.textCompareAlt": "Text Compare logo",
        "usefulSites.unminifyAlt": "Unminify logo",

        "services.kicker": "Services",
        "services.title": "How I can help",
        "services.item1.title": "Web Development",
        "services.item1.text": "Development and maintenance of web applications.",
        "services.item2.title": "Maintenance & debugging",
        "services.item2.text": "Issue analysis, troubleshooting and improvements to existing applications.",
        "services.item3.title": "APIs & integrations",
        "services.item3.text": "Integration with external APIs and communication between different systems.",

        "contact.title": "Have a project or an opportunity?",
        "contact.description": "If you are looking for someone who can work on an existing application, solve problems or develop new functionality with PHP and Laravel, let's talk.",
        "contact.button": "Let's talk",

        "footer.rights": "All rights reserved.",
        "footer.home": "Home",
        "footer.projects": "Projects",
        "footer.usefulSites": "Useful sites",
        "footer.contact": "Contact"
    }
};

/* =========================================================
    THEME
========================================================= */

const themeToggle = document.getElementById("themeToggle");
const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

function isDark() {
    return document.documentElement.classList.contains("dark");
}

function updateTheme() {
    const dark = isDark();

    document.documentElement.classList.toggle("dark", dark);
    const themeLanguage = document.documentElement.lang === "en" ? "en" : "es";
    const dictionary = translations[themeLanguage];
    const themeText = dark ? dictionary["theme.light"] : dictionary["theme.dark"];

    themeToggle.setAttribute("aria-label", themeText);
    themeToggle.title = themeText;
}

themeToggle.addEventListener("click", () => {
    const dark = !isDark();

    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
    updateTheme();
});

updateTheme();
mediaQuery.addEventListener("change", (event) => {
    if (!localStorage.getItem("theme")) {
        document.documentElement.classList.toggle("dark", event.matches);
        updateTheme();
    }
});

/* =========================================================
    LANGUAGE
========================================================= */

const languageToggle = document.getElementById("languageToggle");

function getLanguageFromUrl() {
    const path = window.location.pathname.split("/").filter(Boolean);
    const language = path[0];
    return ["es", "en"].includes(language) ? language : "es";
}

let currentLanguage = getLanguageFromUrl();

function getLocalizedText(field) {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[currentLanguage] || field.es || field.en || "";
}

function getCurrentSectionId() {
    if (window.scrollY < 100) return "";

    const pageSections = Array.from(document.querySelectorAll("main section[id]"));
    if (pageSections.length === 0) return "";

    const isAtBottom =
        window.innerHeight + Math.ceil(window.scrollY) >=
        document.documentElement.scrollHeight - 24;

    if (isAtBottom) {
        return pageSections[pageSections.length - 1].id;
    }

    const offset = 160;
    let activeId = "";

    for (const section of pageSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= offset) {
            activeId = section.id;
        } else {
            break;
        }
    }

    if (activeId === "hero" || activeId === "inicio") {
        return "";
    }

    return activeId;
}

function applyTranslations() {
    const dictionary = translations[currentLanguage];

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.getAttribute("data-i18n");

        if (dictionary[key]) {
            element.textContent = dictionary[key];
        }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        const key = element.getAttribute("data-i18n-title");

        if (dictionary[key]) {
            element.title = dictionary[key];
        }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const key = element.getAttribute("data-i18n-alt");

        if (dictionary[key]) {
            element.alt = dictionary[key];
        }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const key = element.getAttribute("data-i18n-aria-label");

        if (dictionary[key]) {
            element.setAttribute("aria-label", dictionary[key]);
        }
    });

    const isSpanish = currentLanguage === "es";

    languageToggle.textContent = isSpanish ? "EN" : "ES";
    languageToggle.setAttribute("aria-label", isSpanish ? "Cambiar a inglés" : "Switch to Spanish");
    languageToggle.title = isSpanish ? "Cambiar a inglés" : "Switch to Spanish";

    document.documentElement.lang = currentLanguage;
    updateTheme();
}

languageToggle.addEventListener("click", () => {
    const newLanguage = currentLanguage === "es" ? "en" : "es";
    const sectionId = getCurrentSectionId();
    const hash = sectionId ? `#${sectionId}` : "";

    window.location.href = `/${newLanguage}${hash}`;
});


/* =========================================================
    IMAGE MODAL (LIGHTBOX)
========================================================= */

let modalState = {
    images: [],
    index: 0,
    title: ""
};

function ensureImageModal() {
    let modal = document.getElementById("imageModal");
    if (modal) return modal;

    const dictionary = translations[currentLanguage];

    modal = document.createElement("div");
    modal.id = "imageModal";
    modal.className = "image-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `
        <div class="image-modal-backdrop"></div>
        <div class="image-modal-dialog">
            <button type="button" class="image-modal-close" aria-label="${dictionary["projects.closeModal"]}" title="${dictionary["projects.closeModal"]}">&times;</button>
            <div class="image-modal-stage">
                <button type="button" class="image-modal-nav prev" aria-label="${dictionary["projects.prevImage"]}">&#10094;</button>
                <img src="" alt="" class="image-modal-img">
                <button type="button" class="image-modal-nav next" aria-label="${dictionary["projects.nextImage"]}">&#10095;</button>
            </div>
            <div class="image-modal-caption">
                <span class="image-modal-title"></span>
                <span class="image-modal-counter"></span>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    const backdrop = modal.querySelector(".image-modal-backdrop");
    const closeBtn = modal.querySelector(".image-modal-close");
    const prevBtn = modal.querySelector(".image-modal-nav.prev");
    const nextBtn = modal.querySelector(".image-modal-nav.next");

    backdrop.addEventListener("click", closeImageModal);
    closeBtn.addEventListener("click", closeImageModal);
    prevBtn.addEventListener("click", () => stepImageModal(-1));
    nextBtn.addEventListener("click", () => stepImageModal(1));

    document.addEventListener("keydown", (event) => {
        if (!modal.classList.contains("open")) return;

        if (event.key === "Escape") {
            closeImageModal();
        } else if (event.key === "ArrowLeft" && modalState.images.length > 1) {
            stepImageModal(-1);
        } else if (event.key === "ArrowRight" && modalState.images.length > 1) {
            stepImageModal(1);
        }
    });

    return modal;
}

function renderImageModalContent() {
    const modal = ensureImageModal();
    const dictionary = translations[currentLanguage];
    const img = modal.querySelector(".image-modal-img");
    const titleEl = modal.querySelector(".image-modal-title");
    const counterEl = modal.querySelector(".image-modal-counter");
    const prevBtn = modal.querySelector(".image-modal-nav.prev");
    const nextBtn = modal.querySelector(".image-modal-nav.next");
    const closeBtn = modal.querySelector(".image-modal-close");

    const total = modalState.images.length;
    const hasMultiple = total > 1;

    img.src = modalState.images[modalState.index];
    img.alt = modalState.title;
    titleEl.textContent = modalState.title;
    counterEl.textContent = hasMultiple ? `${modalState.index + 1} / ${total}` : "";
    counterEl.style.display = hasMultiple ? "inline-block" : "none";

    prevBtn.style.display = hasMultiple ? "grid" : "none";
    nextBtn.style.display = hasMultiple ? "grid" : "none";

    closeBtn.setAttribute("aria-label", dictionary["projects.closeModal"]);
    closeBtn.title = dictionary["projects.closeModal"];
    prevBtn.setAttribute("aria-label", dictionary["projects.prevImage"]);
    nextBtn.setAttribute("aria-label", dictionary["projects.nextImage"]);
}

function openImageModal(images, startIndex = 0, title = "") {
    if (!Array.isArray(images) || images.length === 0) return;

    modalState = {
        images,
        index: startIndex,
        title
    };

    const modal = ensureImageModal();
    renderImageModalContent();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeImageModal() {
    const modal = document.getElementById("imageModal");
    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function stepImageModal(delta) {
    const total = modalState.images.length;
    if (total <= 1) return;

    modalState.index = (modalState.index + delta + total) % total;
    renderImageModalContent();
}


/* =========================================================
    PROJECTS
========================================================= */

const projectsList = document.getElementById("projectsList");
const loadMoreButton = document.getElementById("loadMore");
const resetProjectsButton = document.getElementById("resetProjects");
let activeFilter = "all";
let visibleCount = 4;

function getFilteredProjects() {
    if (activeFilter === "all") {
        return projects;
    }

    return projects.filter((project) => project.categories.includes(activeFilter));
}

function projectPreview() {
    return `
        <div class="project-preview">

          <div class="preview-browser">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div class="preview-content">

            <div class="line"></div>
            <div class="line small"></div>

            <div class="blocks">
              <div></div>
              <div></div>
              <div></div>
            </div>

          </div>

        </div>
    `;
}

function hasValidLink(url) {
    return Boolean(url && url.trim() !== "" && url.trim() !== "#");
}

function renderProjects() {
    const dictionary = translations[currentLanguage];
    const filtered = getFilteredProjects();
    const visible = filtered.slice(0, visibleCount);

    projectsList.innerHTML = "";

    visible.forEach((project) => {
        const article = document.createElement("article");
        article.className = "project-card";

        const title = getLocalizedText(project.title);
        const description = getLocalizedText(project.description);

        const images = Array.isArray(project.images) ? project.images.filter(Boolean) : [];
        const hasImages = images.length > 0;
        const hasMultipleImages = images.length > 1;

        const hasCode = hasValidLink(project.code);
        const hasPreview = hasValidLink(project.preview);
        const hasFooter = hasCode || hasPreview;

        article.innerHTML = `
            <div class="project-image" role="img" aria-label="${dictionary["projects.visualPreview"]} ${title}" title="${dictionary["projects.visualPreview"]} ${title}">
                ${hasImages ? `
                    <img src="${images[0]}" alt="${title}" class="project-img" loading="lazy">
                    <button type="button" class="project-zoom-btn" aria-label="${dictionary["projects.openModal"]}" title="${dictionary["projects.openModal"]}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                            <line x1="11" y1="8" x2="11" y2="14"></line>
                            <line x1="8" y1="11" x2="14" y2="11"></line>
                        </svg>
                    </button>
                    ${hasMultipleImages ? `
                        <button type="button" class="project-carousel-btn prev" aria-label="${dictionary["projects.prevImage"]}">&#10094;</button>
                        <button type="button" class="project-carousel-btn next" aria-label="${dictionary["projects.nextImage"]}">&#10095;</button>
                        <span class="project-carousel-counter">1 / ${images.length}</span>
                    ` : ""}
                ` : `
                    <div class="project-image-placeholder" aria-hidden="true">
                        ${projectPreview()}
                    </div>
                `}
            </div>
            <div class="project-content">
                <h3 class="project-title">${title}</h3>
                <p class="project-description">${description}</p>
                <div class="project-tags">
                    ${project.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
                </div>
                ${hasFooter ? `
                    <div class="project-footer">
                    ${hasCode ? `
                        <a href="${project.code}" target="_blank" rel="noopener" class="project-link" title="${dictionary["projects.codeTitle"]}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                                <path d="m8 9-3 3 3 3"></path>
                                <path d="m16 9 3 3-3 3"></path>
                                <path d="m14 5-4 14"></path>
                            </svg>
                            ${dictionary["projects.code"]}
                        </a>
                    ` : ""}

                    ${hasPreview ? `
                        <a href="${project.preview}" target="_blank" rel="noopener" class="project-link primary" title="${dictionary["projects.previewTitle"]}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                                <path d="M14 3h7v7"></path>
                                <path d="M10 14 21 3"></path>
                                <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path>
                            </svg>
                            ${dictionary["projects.preview"]}
                        </a>
                    ` : ""}
                    </div>
                ` : ""}
            </div>
        `;

        if (hasImages) {
            let currentIndex = 0;
            const zoomBtn = article.querySelector(".project-zoom-btn");
            const imgElement = article.querySelector(".project-img");

            zoomBtn.addEventListener("click", () => {
                openImageModal(images, currentIndex, title);
            });

            if (hasMultipleImages) {
                const counterElement = article.querySelector(".project-carousel-counter");
                const prevBtn = article.querySelector(".project-carousel-btn.prev");
                const nextBtn = article.querySelector(".project-carousel-btn.next");

                const updateSlide = (newIndex) => {
                    currentIndex = (newIndex + images.length) % images.length;
                    imgElement.src = images[currentIndex];
                    counterElement.textContent = `${currentIndex + 1} / ${images.length}`;
                };

                prevBtn.addEventListener("click", () => updateSlide(currentIndex - 1));
                nextBtn.addEventListener("click", () => updateSlide(currentIndex + 1));
            }
        }

        projectsList.appendChild(article);
    });

    const remaining = filtered.length - visibleCount;

    /*
    if (remaining > 0) {
        loadMoreButton.style.display = "inline-flex";
    } else {
        loadMoreButton.style.display = "none";
    }

    if (filtered.length <= 2 && visibleCount <= 2) {
        resetProjectsButton.style.display = activeFilter === "all" ? "none" : "inline-flex";
    } else {
        resetProjectsButton.style.display = "inline-flex";
    }
    */
}

/*
loadMoreButton.addEventListener("click", () => {
    visibleCount += 2;
    renderProjects();
});

resetProjectsButton.addEventListener("click", () => {
    activeFilter = "all";
    visibleCount = 4;
    document.querySelectorAll(".filter-button").forEach((button) =>
        button.classList.toggle("active", button.dataset.filter === "all")
    );

    renderProjects();
});
*/

document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        visibleCount = 4;

        document.querySelectorAll(".filter-button").forEach((item) =>
            item.classList.toggle("active", item === button)
        );

        renderProjects();
    });
});

/* =========================================================
    ACTIVE NAVIGATION
========================================================= */

const navLinks = document.querySelectorAll(".nav-links a[data-section]");
const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => {
                const isActive = link.dataset.section === entry.target.id;
                link.classList.toggle("active", isActive);
                if (isActive) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        }
    });
}, {
    rootMargin: "-25% 0px -65% 0px",
    threshold: 0
});

sections.forEach((section) => observer.observe(section));

/* =========================================================
   HERO PARTICLES
========================================================= */

const particleCanvas = document.getElementById("heroParticles");
const particleContext = particleCanvas.getContext("2d");
let particles = [];
let particleAnimationFrame;

function resizeParticleCanvas() {
    const rect = particleCanvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    particleCanvas.width = Math.round(rect.width * ratio);
    particleCanvas.height = Math.round(rect.height * ratio);
    particleContext.setTransform(ratio, 0, 0, ratio, 0, 0);

    const amount = Math.min(85, Math.max(34, Math.round((rect.width * rect.height) / 18000)));

    particles = Array.from({ length: amount }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        radius: Math.random() * 2.2 + 1.1,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        alpha: Math.random() * 0.35 + 0.55
    }));
}

function drawParticles() {
    const rect = particleCanvas.getBoundingClientRect();
    particleContext.clearRect(0, 0, rect.width, rect.height);

    particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < -10) particle.x = rect.width + 10;
        if (particle.x > rect.width + 10) particle.x = -10;
        if (particle.y < -10) particle.y = rect.height + 10;
        if (particle.y > rect.height + 10) particle.y = -10;

        particleContext.beginPath();
        particleContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        particleContext.fillStyle = `rgba(37, 99, 235, ${particle.alpha})`;
        particleContext.shadowColor = "rgba(37, 99, 235, 0.8)";
        particleContext.shadowBlur = 7;
        particleContext.fill();
        particleContext.shadowBlur = 0;
    });

    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 105) {
                const opacity = (1 - distance / 105) * 0.38;
                particleContext.beginPath();
                particleContext.moveTo(particles[i].x, particles[i].y);
                particleContext.lineTo(particles[j].x, particles[j].y);
                particleContext.strokeStyle = `rgba(37, 99, 235, ${opacity})`;
                particleContext.lineWidth = 1;
                particleContext.stroke();
            }
        }
    }

    particleAnimationFrame = requestAnimationFrame(drawParticles);
}

resizeParticleCanvas();
drawParticles();
window.addEventListener("resize", resizeParticleCanvas, { passive: true });

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cancelAnimationFrame(particleAnimationFrame);
    particles.forEach((particle) => { particle.vx = 0; particle.vy = 0; });
    drawParticles();
    cancelAnimationFrame(particleAnimationFrame);
}


/* =========================================================
   SCROLL TOP
========================================================= */

const scrollTopButton = document.getElementById("scrollTop");

function updateScrollButton() {
    scrollTopButton.classList.toggle("visible", window.scrollY > 450);
}

window.addEventListener("scroll", updateScrollButton, { passive: true });
scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* =========================================================
    NAV CLICK
========================================================= */

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
    });
});

/* =========================================================
    INITIALIZATION
========================================================= */

function scrollToInitialHash() {
    const { hash } = window.location;
    if (!hash) return;

    const target = document.querySelector(hash);
    if (!target) return;

    target.scrollIntoView({ behavior: "auto" });

    const sectionId = hash.slice(1);
    navLinks.forEach((link) => {
        const isActive = link.dataset.section === sectionId;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

document.getElementById("year").textContent = new Date().getFullYear();

applyTranslations();
renderProjects();
scrollToInitialHash();
updateTheme();
updateScrollButton();