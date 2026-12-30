document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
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

  // Visual works category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryCards = document.querySelectorAll("#worksGrid .work-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      galleryCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Palm & Mist center card expand/collapse
  const palmBtn = document.getElementById("palmRevealBtn");
  const palmContent = document.getElementById("palmRevealContent");
  const palmHint = document.getElementById("palmTriggerHint");

  if (palmBtn && palmContent) {
    palmBtn.addEventListener("click", () => {
      const isHidden = palmContent.hasAttribute("hidden");
      if (isHidden) {
        palmContent.removeAttribute("hidden");
        palmBtn.setAttribute("aria-expanded", "true");
        if (palmHint) palmHint.textContent = "Hide Palm & Mist Pages ↑";
      } else {
        palmContent.setAttribute("hidden", "");
        palmBtn.setAttribute("aria-expanded", "false");
        if (palmHint) palmHint.textContent = "Click to View Full Landing Page & All 14 Districts ↓";
      }
    });
  }

  // Lightbox preview for cards, phone mockups, brand pairs & magazine book pages
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, title, desc) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxDesc) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || "Preview";
    lightboxTitle.textContent = title || "";
    lightboxDesc.textContent = desc || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-img]").forEach((el) => {
    const trigger = el.classList.contains("work-card")
      ? el.querySelector(".work-thumb")
      : el;
    trigger?.addEventListener("click", () => {
      openLightbox(el.dataset.img, el.dataset.title, el.dataset.desc);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Copy to clipboard with toast notification
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast("Could not copy automatically");
      }
    });
  });
});
