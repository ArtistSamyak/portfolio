/* ============================================================
   Samyak Pawar — Portfolio motion layer
   GSAP + ScrollTrigger. Restrained, Apple-style motion:
   soft fades, gentle rises, precise easing.
   ============================================================ */

(function () {
    "use strict";

    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hasGsap = typeof gsap !== "undefined";
    var EASE = "power2.out";

    /* ---------- global nav ---------- */
    var navbar = document.querySelector(".globalnav");
    var toggle = document.querySelector(".nav-toggle");

    window.addEventListener("scroll", function () {
        navbar.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });

    if (toggle) {
        toggle.addEventListener("click", function () {
            var open = navbar.classList.toggle("menu-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
        document.querySelectorAll(".globalnav-links a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("menu-open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    /* ---------- word rotator (works without GSAP too) ---------- */
    (function rotator() {
        var words = document.querySelectorAll(".rotator-word");
        if (!words.length || prefersReduced) return;
        var box = document.querySelector(".rotator");
        var i = 0;
        var fit = function (word) { box.style.width = Math.ceil(word.getBoundingClientRect().width) + 4 + "px"; };
        fit(words[0]);
        window.addEventListener("resize", function () { fit(words[i]); });
        setInterval(function () {
            var current = words[i];
            i = (i + 1) % words.length;
            var next = words[i];
            fit(next);
            if (hasGsap) {
                gsap.to(current, { opacity: 0, y: -6, duration: 0.4, ease: "power2.in", onComplete: function () {
                    gsap.set(current, { y: 0 });
                    current.classList.remove("is-active");
                }});
                next.classList.add("is-active");
                gsap.fromTo(next, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.55, ease: EASE, delay: 0.3 });
            } else {
                current.classList.remove("is-active");
                next.classList.add("is-active");
            }
        }, 2800);
    })();

    if (!hasGsap || prefersReduced) {
        document.documentElement.classList.add("reduced-motion");
        document.querySelectorAll(".reveal").forEach(function (el) {
            el.style.opacity = 1;
            el.style.transform = "none";
        });
        document.querySelectorAll(".counter").forEach(function (el) {
            el.textContent = el.dataset.target;
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ---------- hero intro: soft staged rise ---------- */
    gsap.timeline({ defaults: { ease: EASE, duration: 0.9 } })
        .from('[data-hero="eyebrow"]', { y: 20, opacity: 0 }, 0.15)
        .from('[data-hero="title"]', { y: 26, opacity: 0 }, 0.3)
        .from('[data-hero="sub"]', { y: 24, opacity: 0 }, 0.5)
        .from('[data-hero="links"]', { y: 20, opacity: 0 }, 0.68)
        .from('[data-hero="note"]', { opacity: 0, duration: 1.1 }, 0.85);

    /* ---------- scroll reveals ---------- */
    ScrollTrigger.batch(".reveal", {
        start: "top 90%",
        once: true,
        onEnter: function (batch) {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: EASE,
                stagger: 0.1,
                overwrite: true
            });
        }
    });

    /* ---------- stat counters ---------- */
    document.querySelectorAll(".counter").forEach(function (el) {
        var target = parseFloat(el.dataset.target);
        var obj = { val: 0 };
        gsap.to(obj, {
            val: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            onUpdate: function () { el.textContent = Math.round(obj.val); }
        });
    });

    /* ---------- app tile media: gentle parallax rise ---------- */
    document.querySelectorAll(".app-tile-media, .tile-featured-media").forEach(function (media) {
        gsap.from(media, {
            y: 48,
            ease: "none",
            scrollTrigger: { trigger: media, start: "top bottom", end: "top 45%", scrub: 0.6 }
        });
    });
})();
