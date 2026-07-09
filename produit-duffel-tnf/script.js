(function () {
  "use strict";

  const mainImage = document.getElementById("mainImage");
  const thumbs = Array.from(document.querySelectorAll(".thumb"));
  const stickyCta = document.getElementById("stickyCta");
  const priceCta = document.getElementById("priceCta");
  const orderModal = document.getElementById("orderModal");
  const orderForm = document.getElementById("orderForm");
  const orderSuccess = document.getElementById("orderSuccess");
  const ctaOrder = document.getElementById("ctaOrder");
  const ctaSticky = document.getElementById("ctaSticky");

  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      const src = thumb.getAttribute("data-src");
      const alt = thumb.getAttribute("data-alt") || "";
      if (!src || !mainImage) return;
      mainImage.src = src;
      mainImage.alt = alt;
      thumbs.forEach(function (t) {
        t.classList.toggle("is-active", t === thumb);
      });
    });
  });

  function openModal() {
    if (!orderModal) return;
    orderModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (orderForm) orderForm.hidden = false;
    if (orderSuccess) orderSuccess.hidden = true;
    const first = orderForm && orderForm.querySelector("input");
    if (first) setTimeout(function () { first.focus(); }, 80);
  }

  function closeModal() {
    if (!orderModal) return;
    orderModal.hidden = true;
    document.body.style.overflow = "";
  }

  if (ctaOrder) ctaOrder.addEventListener("click", openModal);
  if (ctaSticky) ctaSticky.addEventListener("click", openModal);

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
      orderForm.hidden = true;
      if (orderSuccess) orderSuccess.hidden = false;
      setTimeout(closeModal, 2200);
      orderForm.reset();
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
