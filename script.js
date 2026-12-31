document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });
  }

  const contactForm = document.querySelector("#contact-form");
  const contactStatus = document.querySelector("#contact-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      if (!name || !email || !message) {
        if (contactStatus) {
          contactStatus.textContent = "Please fill in your name, email, and message before sending.";
          contactStatus.style.color = "#b91c1c";
        }
        return;
      }

      const subject = `Portfolio inquiry from ${name}`;
      const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailtoLink = `mailto:ejgarcia@belenwolverines.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (contactStatus) {
        contactStatus.textContent = "Opening your email app...";
        contactStatus.style.color = "#14532d";
      }

      window.location.href = mailtoLink;
      contactForm.reset();
    });
  }

  function buildProjectLink(project) {
    if (project.id) {
      return `project.html?id=${encodeURIComponent(project.id)}`;
    }
    return getMediaSource(project.link) || "#";
  }

  function getMediaSource(media) {
    if (typeof media === "string") return media.trim();
    return typeof media?.src === "string" ? media.src.trim() : "";
  }

  function getMediaCaption(media) {
    if (!media || typeof media !== "object") return "";
    return String(media.caption || "").trim();
  }

  function renderMediaCaption(caption) {
    return caption ? `<p class="media-caption">${escapeHTML(caption)}</p>` : "";
  }

  function renderMediaAction(media, label, buttonClass) {
    const source = getMediaSource(media);
    if (!source) return "";

    return `
      <div class="media-action">
        <a class="${buttonClass}" href="${escapeHTML(source)}" target="_blank" rel="noreferrer">${label}</a>
        ${renderMediaCaption(getMediaCaption(media))}
      </div>
    `;
  }

  function createProjectCard(project) {
    if (!project) return "";

    const imageSource = getMediaSource(project.image);
    const imageCaption = getMediaCaption(project.image);
    const media = imageSource
      ? `<div class="project-media"><img src="${escapeHTML(imageSource)}" alt="${escapeHTML(imageCaption || project.title)}" />${renderMediaCaption(imageCaption)}</div>`
      : "";

    const tags = (project.tags || []).map((tag) => `<span class="tag">${tag}</span>`).join("");

    const pdfButton = renderMediaAction(project.pdf, "View PDF", "secondary-button");

    const detailLink = buildProjectLink(project);
    const primaryButton = project.id
      ? `<a class="button" href="${detailLink}">More info</a>`
      : renderMediaAction(project.link, "Open", "button");

    return `
      <article class="project-card">
        ${media}
        <div class="project-body">
          <h3>${project.title}</h3>
          <p>${project.summary}</p>
          ${project.details ? `<p class="project-note">${project.details}</p>` : ""}
          <div class="tag-row">${tags}</div>
          <div class="project-actions">
            ${primaryButton}
            ${pdfButton}
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    const target = document.querySelector("#projects-grid");
    if (!target) return;
    const content = window.siteContent || window.FALLBACK_CONTENT || { projects: [] };
    target.innerHTML = (Array.isArray(content.projects) ? content.projects : []).map(createProjectCard).join("");
  }

  function renderFeaturedProjects() {
    const target = document.querySelector("#featured-projects");
    if (!target) return;
    const content = window.siteContent || window.FALLBACK_CONTENT || { projects: [] };
    const featured = (Array.isArray(content.projects) ? content.projects : []).slice(0, 3);
    target.innerHTML = featured.map(createProjectCard).join("");
  }

  function renderAbout() {
    const content = window.siteContent || window.FALLBACK_CONTENT || { about: { blurb: "", skills: [] } };

    const aboutTarget = document.querySelector("#about-copy");
    if (aboutTarget) {
      aboutTarget.textContent = (content.about || {}).blurb || "";
    }

    const skillList = document.querySelector("#skills-list");
    if (skillList) {
      skillList.innerHTML = ((content.about || {}).skills || []).map((skill) => `<li>${skill}</li>`).join("");
    }

    const homeAbout = document.querySelector("#home-about-copy");
    if (homeAbout) {
      homeAbout.textContent = (content.about || {}).blurb || "";
    }

    const homeSkills = document.querySelector("#home-skills");
    if (homeSkills) {
      homeSkills.innerHTML = ((content.about || {}).skills || []).map((skill) => `<li>${skill}</li>`).join("");
    }
  }

  function renderContact() {
    const content = window.siteContent || window.FALLBACK_CONTENT || { contact: { email: "", github: "", location: "" } };
    const list = document.querySelector("#contact-list");
    if (!list) return;

    list.innerHTML = `
      <li>Email: <a href="mailto:${(content.contact || {}).email}">${(content.contact || {}).email}</a></li>
      <li>GitHub: <a href="${(content.contact || {}).github}" target="_blank" rel="noreferrer">${(content.contact || {}).github}</a></li>
      <li>Location: ${(content.contact || {}).location}</li>
    `;
  }

  function isVideoSource(value) {
    if (!value || typeof value !== "string") return false;
    const trimmed = value.trim();
    if (!trimmed) return false;

    return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)
      || /youtube\.com|youtu\.be|vimeo\.com/i.test(trimmed)
      || /video/i.test(trimmed);
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function normalizeProjectKey(value) {
    return String(value || "")
      .trim()
      .toLowerCase()
      .replace(/['"]/g, "")
      .replace(/[^a-z0-9]+/g, "");
  }

  function findProjectBySelector(content, selector) {
    const projects = Array.isArray(content.projects) ? content.projects : [];
    if (!projects.length) return null;

    const normalizedSelector = normalizeProjectKey(selector);
    if (!normalizedSelector) return projects[0];

    const boxcarMatch = projects.find((project) => {
      const haystack = [project.id, project.title, project.summary, project.details].join(" ");
      return normalizeProjectKey(haystack).includes(normalizedSelector) || normalizedSelector.includes(normalizeProjectKey(project.id || ""));
    });

    return (
      boxcarMatch
      || projects.find((project) => normalizeProjectKey(project.id) === normalizedSelector)
      || projects.find((project) => normalizeProjectKey(project.title) === normalizedSelector)
      || projects.find((project) => normalizeProjectKey(project.summary) === normalizedSelector)
      || projects[0]
    );
  }

  function renderGallerySlider(project) {
    const gallery = (project.gallery || []).filter((item) => {
      return !!getMediaSource(item);
    });

    if (!gallery.length) return "";

    const galleryId = getGalleryBankId(project);
    const cards = gallery
      .map((item, index) => {
        const source = getMediaSource(item);
        const caption = getMediaCaption(item);
        const title = caption || `${project.title} image ${index + 1}`;
        const safeCaption = escapeHTML(caption);
        return `
          <button class="gallery-card" type="button" data-src="${escapeHTML(source)}" data-caption="${safeCaption}" data-index="${index}" aria-label="${escapeHTML(title)}">
            <img src="${escapeHTML(source)}" alt="${escapeHTML(title)}" />
            ${safeCaption ? `<span class="gallery-caption">${safeCaption}</span>` : ""}
          </button>
        `;
      })
      .join("");

    return `
      <div class="gallery-bank" id="${galleryId}" data-project="${project.title}">
        <div class="gallery-slider-header">
          <h3>Gallery</h3>
          <div class="gallery-nav">
            <button type="button" class="gallery-arrow prev" aria-label="Previous images">&#10094;</button>
            <button type="button" class="gallery-arrow next" aria-label="Next images">&#10095;</button>
          </div>
        </div>
        <div class="gallery-bank-track">${cards}</div>
      </div>
    `;
  }

  function getGalleryBankId(project) {
    const titleSlug = (project.title || "project")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "project";
    return `gallery-bank-${titleSlug}`;
  }

  function buildLightboxMarkup() {
    return `
      <div class="gallery-lightbox" id="gallery-lightbox" aria-hidden="true">
        <button type="button" class="lightbox-close" aria-label="Close image">&times;</button>
        <button type="button" class="lightbox-arrow prev" aria-label="Previous image">&#10094;</button>
        <div class="lightbox-frame">
          <div class="lightbox-media"></div>
          <p class="lightbox-caption" hidden></p>
        </div>
        <button type="button" class="lightbox-arrow next" aria-label="Next image">&#10095;</button>
      </div>
    `;
  }

  function openLightbox(bank, currentIndex) {
    const cards = [...bank.querySelectorAll(".gallery-card")];
    if (!cards.length) return;

    const lightbox = document.getElementById("gallery-lightbox");
    if (!lightbox) return;

    const safeIndex = ((currentIndex % cards.length) + cards.length) % cards.length;
    const activeCard = cards[safeIndex];
    const mediaWrap = lightbox.querySelector(".lightbox-media");
    if (!mediaWrap) return;

    const source = activeCard?.dataset.src || "";
    const itemCaption = activeCard?.dataset.caption || "";
    const caption = lightbox.querySelector(".lightbox-caption");
    lightbox.dataset.bankId = bank.id;
    lightbox.dataset.index = String(safeIndex);

    if (caption) {
      caption.textContent = activeCard?.dataset.caption || "";
      caption.hidden = !caption.textContent;
    }

    if (isVideoSource(source)) {
      mediaWrap.innerHTML = `<video src="${escapeHTML(source)}" controls playsinline autoplay aria-label="${escapeHTML(itemCaption || `${bank.dataset.project || "Project"} video`)}"></video>`;
    } else {
      mediaWrap.innerHTML = `<img src="${escapeHTML(source)}" alt="${escapeHTML(itemCaption || bank.dataset.project || "Project image")}" />`;
    }

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lightbox = document.getElementById("gallery-lightbox");
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  function setupGalleryBank() {
    const banks = document.querySelectorAll(".gallery-bank");
    if (!banks.length) return;

    banks.forEach((bank) => {
      const track = bank.querySelector(".gallery-bank-track");
      const prevButton = bank.querySelector(".gallery-arrow.prev");
      const nextButton = bank.querySelector(".gallery-arrow.next");
      const cards = [...bank.querySelectorAll(".gallery-card")];

      if (!track || !cards.length) return;

      const scrollAmount = () => {
        const firstCard = cards[0];
        if (!firstCard) return 220;
        const style = window.getComputedStyle(track);
        const gap = parseFloat(style.columnGap || style.gap || "16");
        return firstCard.getBoundingClientRect().width + gap;
      };

      prevButton?.addEventListener("click", () => {
        track.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
      });

      nextButton?.addEventListener("click", () => {
        track.scrollBy({ left: scrollAmount(), behavior: "smooth" });
      });

      cards.forEach((card) => {
        card.addEventListener("click", () => openLightbox(bank, Number(card.dataset.index || 0)));
      });
    });

    const lightbox = document.getElementById("gallery-lightbox");
    if (!lightbox) {
      document.body.insertAdjacentHTML("beforeend", buildLightboxMarkup());
    }

    const galleryLightbox = document.getElementById("gallery-lightbox");
    if (!galleryLightbox) return;

    galleryLightbox.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);

    galleryLightbox.addEventListener("click", (event) => {
      if (event.target === galleryLightbox) {
        closeLightbox();
      }
    });

    galleryLightbox.querySelector(".lightbox-arrow.prev")?.addEventListener("click", () => {
      const bank = document.getElementById(galleryLightbox.dataset.bankId || "");
      if (!bank) return;
      const cards = [...bank.querySelectorAll(".gallery-card")];
      if (!cards.length) return;
      const currentIndex = Number(galleryLightbox.dataset.index || 0);
      openLightbox(bank, currentIndex - 1);
    });

    galleryLightbox.querySelector(".lightbox-arrow.next")?.addEventListener("click", () => {
      const bank = document.getElementById(galleryLightbox.dataset.bankId || "");
      if (!bank) return;
      const cards = [...bank.querySelectorAll(".gallery-card")];
      if (!cards.length) return;
      const currentIndex = Number(galleryLightbox.dataset.index || 0);
      openLightbox(bank, currentIndex + 1);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") {
        const bank = document.getElementById(galleryLightbox.dataset.bankId || "");
        if (!bank) return;
        const currentIndex = Number(galleryLightbox.dataset.index || 0);
        openLightbox(bank, currentIndex + 1);
      }
      if (event.key === "ArrowLeft") {
        const bank = document.getElementById(galleryLightbox.dataset.bankId || "");
        if (!bank) return;
        const currentIndex = Number(galleryLightbox.dataset.index || 0);
        openLightbox(bank, currentIndex - 1);
      }
    });
  }

  function buildProjectDetailMarkup(project, headingLabel = "Project detail") {
    const videoSource = getMediaSource(project.video);
    const imageSource = getMediaSource(project.image);
    const primarySource = videoSource || imageSource;
    const primaryCaption = getMediaCaption(videoSource ? project.video : project.image);
    const primaryMedia = videoSource
      ? `<div class="project-detail-media"><video src="${escapeHTML(videoSource)}" controls playsinline aria-label="${escapeHTML(primaryCaption || `${project.title} video`)}"></video>${renderMediaCaption(primaryCaption)}</div>`
      : imageSource
        ? `<div class="project-detail-media"><img src="${escapeHTML(primarySource)}" alt="${escapeHTML(primaryCaption || project.title)}" />${renderMediaCaption(primaryCaption)}</div>`
        : "";

    const tags = (project.tags || []).map((tag) => `<span class="tag">${tag}</span>`).join("");
    const highlights = (project.highlights || []).map((item) => `<li>${item}</li>`).join("");
    const galleryMarkup = renderGallerySlider(project);
    const galleryJumpLink = galleryMarkup
      ? `<a class="button gallery-jump" href="#${getGalleryBankId(project)}">View gallery <span aria-hidden="true">&#8595;</span></a>`
      : "";

    const pdfLink = renderMediaAction(project.pdf, "Open PDF", "button");
    const externalLink = renderMediaAction(project.link, "Open external link", "secondary-button");

    return `
      <article class="detail-page-card">
        <div class="detail-page-header">
          <p class="eyebrow">${headingLabel}</p>
          <h1>${project.title}</h1>
          ${galleryJumpLink}
        </div>

        ${primaryMedia}
        ${galleryMarkup}

        <div class="detail-copy">
          <p>${project.longDescription || project.summary}</p>
          <div class="tag-row">${tags}</div>

          <div class="project-actions detail-actions">
            ${pdfLink}
            ${externalLink}
          </div>

          ${highlights ? `<div class="detail-panel"><h3>Highlights</h3><ul class="feature-list">${highlights}</ul></div>` : ""}
        </div>
      </article>
    `;
  }

  function renderProjectDetail() {
    const container = document.querySelector("#project-detail");
    if (!container) return;

    const content = window.siteContent || window.FALLBACK_CONTENT || { projects: [] };
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("id");
    const project = findProjectBySelector(content, projectId) || (Array.isArray(content.projects) ? content.projects[0] : null);

    if (!project) return;

    container.innerHTML = buildProjectDetailMarkup(project, "Project detail");
    setupGalleryBank();
  }

  function renderCurrentProject() {
    const container = document.querySelector("#current-project-detail");
    if (!container) return;

    const content = window.siteContent || window.FALLBACK_CONTENT || { projects: [] };
    const requestedId = (container.dataset.projectId || "boxcar").trim();
    const project = findProjectBySelector(content, requestedId) || (
      Array.isArray(content.projects) ? content.projects.find((item) => {
        const haystack = [item.id, item.title, item.summary].join(" ");
        return /boxcar/i.test(haystack);
      }) || content.projects[0] : null
    );

    if (!project) {
      container.innerHTML = '<div class="detail-page-card"><div class="detail-page-header"><p class="eyebrow">Current project</p><h1>Boxcar</h1></div><p>Project data could not be loaded.</p></div>';
      return;
    }

    container.innerHTML = buildProjectDetailMarkup(project, "Current project");
    setupGalleryBank();
  }

  if (document.querySelector("#projects-grid")) {
    renderProjects();
  }

  if (document.querySelector("#featured-projects")) {
    renderFeaturedProjects();
  }

  if (document.querySelector("#about-copy") || document.querySelector("#home-about-copy")) {
    renderAbout();
  }

  if (document.querySelector("#contact-list")) {
    renderContact();
  }

  if (document.querySelector("#project-detail")) {
    renderProjectDetail();
  }

  if (document.querySelector("#current-project-detail")) {
    renderCurrentProject();
  }
});
