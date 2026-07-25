(function () {
  "use strict";

  const mainImage = document.getElementById("mainImage");
  const thumbs = Array.from(document.querySelectorAll(".thumb"));
  const stickyCta = document.getElementById("stickyCta");
  const priceCta = document.getElementById("priceCta");
  const orderModal = document.getElementById("orderModal");
  const orderForm = document.getElementById("orderForm");
  const orderSuccess = document.getElementById("orderSuccess");
  const colorChips = Array.from(document.querySelectorAll(".color-chip"));
  const colorLabel = document.getElementById("colorLabel");
  const colorInput = document.getElementById("colorInput");
  const colorSelect = document.getElementById("colorSelect");
  const modalVariant = document.getElementById("modalVariant");

  const openers = [
    document.getElementById("ctaOrder"),
    document.getElementById("ctaSticky"),
    document.getElementById("ctaFinal"),
  ].filter(Boolean);

  const colorMap = {
    "أزرق بترول": { img: "images/img-color-teal.png", alt: "منشفتان أزرق بترول — استوديو" },
    "بنفسجي": { img: "images/img-color-violet.png", alt: "منشفتان بنفسجي — استوديو" },
    "مرجاني": { img: "images/img-color-corail.png", alt: "منشفتان مرجاني — استوديو" },
    "أخضر زيتي": { img: "images/img-color-olive.png", alt: "منشفتان أخضر زيتي — استوديو" },
    "أزرق كحلي": { img: "images/img-color-marine.png", alt: "منشفتان أزرق كحلي — استوديو" },
  };

  function setMainImage(src, alt) {
    if (!mainImage || !src) return;
    mainImage.src = src;
    mainImage.alt = alt || "";
    thumbs.forEach(function (t) {
      t.classList.toggle("is-active", t.getAttribute("data-src") === src);
    });
  }

  function syncColor(label) {
    if (!label || !colorMap[label]) return;
    const meta = colorMap[label];

    colorChips.forEach(function (chip) {
      chip.classList.toggle("is-active", chip.getAttribute("data-label") === label);
    });

    if (colorLabel) {
      colorLabel.innerHTML = "اللون: <strong>" + label + "</strong>";
    }
    if (colorInput) colorInput.value = label;
    if (colorSelect) colorSelect.value = label;
    if (modalVariant) {
      modalVariant.textContent = "منشفتان ميكروفايبر · " + label + " · 189 درهم";
    }

    setMainImage(meta.img, meta.alt);
  }

  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      setMainImage(thumb.getAttribute("data-src"), thumb.getAttribute("data-alt") || "");
    });
  });

  colorChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      syncColor(chip.getAttribute("data-label"));
    });
  });

  if (colorSelect) {
    colorSelect.addEventListener("change", function () {
      syncColor(colorSelect.value);
    });
  }

  function openModal() {
    if (!orderModal) return;
    orderModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (orderForm) orderForm.hidden = false;
    if (orderSuccess) orderSuccess.hidden = true;
    const first = orderForm && orderForm.querySelector("input:not([type=hidden])");
    if (first) setTimeout(function () { first.focus(); }, 80);
  }

  function closeModal() {
    if (!orderModal) return;
    orderModal.hidden = true;
    document.body.style.overflow = "";
  }

  openers.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });

  if (orderModal) {
    orderModal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && orderModal && !orderModal.hidden) closeModal();
  });

  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const data = new FormData(orderForm);
      const phone = String(data.get("phone") || "").replace(/\s+/g, "");
      if (phone.length < 9) {
        const phoneInput = orderForm.querySelector('[name="phone"]');
        if (phoneInput) {
          phoneInput.focus();
          phoneInput.setCustomValidity("أدخل رقم هاتف مغربي صحيح");
          phoneInput.reportValidity();
          phoneInput.setCustomValidity("");
        }
        return;
      }
      orderForm.hidden = true;
      if (orderSuccess) orderSuccess.hidden = false;
      setTimeout(closeModal, 2200);
      orderForm.reset();
      syncColor("أزرق بترول");
    });
  }

  if (priceCta && stickyCta && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          stickyCta.classList.toggle("is-visible", !entry.isIntersecting);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(priceCta);
  } else if (stickyCta) {
    stickyCta.classList.add("is-visible");
  }
})();
