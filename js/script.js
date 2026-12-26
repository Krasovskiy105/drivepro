
/* =========================================
   DRIVEPRO — MAIN JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =======================================
  // PRELOADER
  // =======================================

  const preloader = document.getElementById("preloader");

  const hidePreloader = () => {
    if (preloader) {
      preloader.classList.add("hide");
    }
  };

  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 2500);


  // =======================================
  // HEADER SCROLL
  // =======================================

  const header = document.getElementById("header");

  const updateHeader = () => {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();


  // =======================================
  // MOBILE MENU
  // =======================================

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav-link, .nav-mobile-cta");

  const closeMenu = () => {
    if (!menuToggle || !nav) return;

    menuToggle.classList.remove("active");
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
    document.body.classList.remove("no-scroll");
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
      );

      document.body.classList.toggle("no-scroll", isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }


  // =======================================
  // ACTIVE NAVIGATION LINK
  // =======================================

  const pageSections = document.querySelectorAll("main section[id]");
  const mainNavLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          const currentId = entry.target.id;

          mainNavLinks.forEach(link => {
            const isActive = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", isActive);
          });
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    pageSections.forEach(section => {
      sectionObserver.observe(section);
    });
  }


  // =======================================
  // REVEAL ANIMATIONS
  // =======================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // =======================================
  // COUNTER ANIMATION
  // =======================================

  const counters = document.querySelectorAll(".counter");

  const animateCounter = counter => {
    const target = Number(counter.dataset.target);

    if (!Number.isFinite(target)) return;

    const duration = 1600;
    const startTime = performance.now();

    const updateCounter = currentTime => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(target * easedProgress);

      counter.textContent = currentValue.toLocaleString("ru-RU");

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString("ru-RU");
      }
    };

    requestAnimationFrame(updateCounter);
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  } else {
    counters.forEach(counter => {
      counter.textContent = Number(counter.dataset.target).toLocaleString("ru-RU");
    });
  }


  // =======================================
  // GALLERY LIGHTBOX
  // =======================================

  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
  );

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxCounter = document.getElementById("lightboxCounter");

  let currentGalleryIndex = 0;
  let previousFocus = null;

  const getGalleryImage = index => {
    return galleryItems[index]?.querySelector("img");
  };

  const updateLightbox = () => {
    const image = getGalleryImage(currentGalleryIndex);

    if (!image || !lightboxImage) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    if (lightboxCounter) {
      lightboxCounter.textContent =
        `${currentGalleryIndex + 1} / ${galleryItems.length}`;
    }
  };

  const openLightbox = index => {
    if (!lightbox || galleryItems.length === 0) return;

    previousFocus = document.activeElement;
    currentGalleryIndex = index;

    updateLightbox();

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  };

  const changeGalleryImage = direction => {
    if (galleryItems.length === 0) return;

    currentGalleryIndex =
      (currentGalleryIndex + direction + galleryItems.length) %
      galleryItems.length;

    updateLightbox();
  };

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);

  lightboxPrev?.addEventListener("click", () => {
    changeGalleryImage(-1);
  });

  lightboxNext?.addEventListener("click", () => {
    changeGalleryImage(1);
  });

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (!lightbox?.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      changeGalleryImage(-1);
    }

    if (event.key === "ArrowRight") {
      changeGalleryImage(1);
    }
  });


  // =======================================
  // REVIEWS SLIDER
  // =======================================

  const reviewsTrack = document.getElementById("reviewsTrack");
  const reviewPrev = document.getElementById("reviewPrev");
  const reviewNext = document.getElementById("reviewNext");
  const reviewDots = document.getElementById("reviewDots");

  const reviewCards = reviewsTrack
    ? Array.from(reviewsTrack.querySelectorAll(".review-card"))
    : [];

  let currentReview = 0;

  const getVisibleReviews = () => {
    if (window.innerWidth <= 550) return 1;
    if (window.innerWidth <= 800) return 2;
    return 3;
  };

  const getMaxReviewIndex = () => {
    return Math.max(0, reviewCards.length - getVisibleReviews());
  };

  const createReviewDots = () => {
    if (!reviewDots) return;

    reviewDots.innerHTML = "";

    const dotCount = getMaxReviewIndex() + 1;

    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "review-dot";
      dot.setAttribute("aria-label", `Показать группу отзывов ${i + 1}`);

      dot.addEventListener("click", () => {
        currentReview = i;
        updateReviews();
      });

      reviewDots.appendChild(dot);
    }
  };

  const updateReviews = () => {
    if (!reviewsTrack || reviewCards.length === 0) return;

    const visibleReviews = getVisibleReviews();
    const maxIndex = getMaxReviewIndex();

    currentReview = Math.min(currentReview, maxIndex);

    const cardWidth = reviewCards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(reviewsTrack).gap) || 0;

    reviewsTrack.style.transform =
      `translateX(-${currentReview * (cardWidth + gap)}px)`;

    const dots = reviewDots?.querySelectorAll(".review-dot") || [];

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentReview);
      dot.setAttribute("aria-current", index === currentReview ? "true" : "false");
    });

    if (reviewPrev) {
      reviewPrev.disabled = currentReview === 0;
    }

    if (reviewNext) {
      reviewNext.disabled = currentReview === maxIndex;
    }
  };

  reviewPrev?.addEventListener("click", () => {
    currentReview = Math.max(0, currentReview - 1);
    updateReviews();
  });

  reviewNext?.addEventListener("click", () => {
    currentReview = Math.min(getMaxReviewIndex(), currentReview + 1);
    updateReviews();
  });

  createReviewDots();
  updateReviews();

  window.addEventListener("resize", () => {
    createReviewDots();
    updateReviews();
  });


  // =======================================
  // TOAST NOTIFICATION
  // =======================================

  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toastMessage");
  const toastClose = document.getElementById("toastClose");

  let toastTimer;

  const showToast = message => {
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 5000);
  };

  const hideToast = () => {
    toast?.classList.remove("show");
    clearTimeout(toastTimer);
  };

  toastClose?.addEventListener("click", hideToast);


  // =======================================
  // PHONE INPUT
  // =======================================

  const phoneInput = document.getElementById("phone");

  phoneInput?.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/[^\d+()\s-]/g, "");

    phoneInput.classList.remove("invalid");

    const phoneError = document.getElementById("phoneError");

    if (phoneError) {
      phoneError.textContent = "";
    }
  });


  // =======================================
  // FORM DATE MINIMUM
  // =======================================

  const dateInput = document.getElementById("date");

  if (dateInput) {
    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = localDate;
  }


  // =======================================
  // BOOKING FORM VALIDATION
  // =======================================

  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {
    const nameInput = document.getElementById("name");
    const serviceInput = document.getElementById("service");
    const privacyInput = document.getElementById("privacy");

    const setError = (input, errorId, message) => {
      const errorElement = document.getElementById(errorId);

      if (errorElement) {
        errorElement.textContent = message;
      }

      if (input) {
        input.classList.toggle("invalid", Boolean(message));
        input.setAttribute("aria-invalid", message ? "true" : "false");
      }
    };

    const clearErrors = () => {
      setError(nameInput, "nameError", "");
      setError(phoneInput, "phoneError", "");
      setError(serviceInput, "serviceError", "");

      const privacyError = document.getElementById("privacyError");

      if (privacyError) {
        privacyError.textContent = "";
      }
    };

    bookingForm.addEventListener("submit", event => {
      event.preventDefault();

      clearErrors();

      let isValid = true;
      let firstInvalidField = null;

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const service = serviceInput.value;
      const phoneDigits = phone.replace(/\D/g, "");

      // NAME
      if (name.length < 2) {
        setError(nameInput, "nameError", "Введите имя (не менее 2 символов).");
        isValid = false;
        firstInvalidField ||= nameInput;
      }

      // PHONE
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        setError(phoneInput, "phoneError", "Введите корректный номер телефона.");
        isValid = false;
        firstInvalidField ||= phoneInput;
      }

      // SERVICE
      if (!service) {
        setError(serviceInput, "serviceError", "Выберите услугу.");
        isValid = false;
        firstInvalidField ||= serviceInput;
      }

      // DATE
      if (dateInput.value && dateInput.value < dateInput.min) {
        dateInput.classList.add("invalid");
        isValid = false;
        firstInvalidField ||= dateInput;
      }

      // PRIVACY
      const privacyError = document.getElementById("privacyError");

      if (!privacyInput.checked) {
        if (privacyError) {
          privacyError.textContent = "Необходимо согласиться на обработку данных.";
        }

        isValid = false;
        firstInvalidField ||= privacyInput;
      }

      if (!isValid) {
        firstInvalidField?.focus();
        showToast("Пожалуйста, проверьте заполнение формы.");
        return;
      }

      // DEMONSTRATION SUCCESS
      // На этом этапе данные не отправляются на сервер.

      const submitButton = bookingForm.querySelector('button[type="submit"]');

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Заявка проверена ✓";
      }

      showToast("Форма заполнена корректно! Это демонстрационная заявка.");

      bookingForm.reset();

      if (dateInput) {
        dateInput.min = new Date().toISOString().slice(0, 10);
      }

      setTimeout(() => {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = 'Отправить заявку <span>↗</span>';
        }
      }, 2500);
    });

    // Убираем сообщение об ошибке при исправлении полей.
    [nameInput, phoneInput, serviceInput].forEach(input => {
      input?.addEventListener("input", () => {
        input.classList.remove("invalid");
        input.setAttribute("aria-invalid", "false");
      });

      input?.addEventListener("change", () => {
        input.classList.remove("invalid");
        input.setAttribute("aria-invalid", "false");
      });
    });

    privacyInput?.addEventListener("change", () => {
      const privacyError = document.getElementById("privacyError");

      if (privacyError) {
        privacyError.textContent = "";
      }
    });
  }


  // =======================================
  // CURRENT YEAR
  // =======================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

});
