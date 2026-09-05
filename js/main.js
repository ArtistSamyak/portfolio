/* ============================================================
   Samyak Pawar — Portfolio motion & interactivity layer
   GSAP + ScrollTrigger with responsive fallbacks.
   ============================================================ */

(function () {
    "use strict";

    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hasGsap = typeof gsap !== "undefined";
    var EASE = "power2.out";

    /* ---------- global nav & responsive mobile menu ---------- */
    var navbar = document.querySelector(".globalnav");
    var toggle = document.querySelector(".nav-toggle");
    var backdrop = document.querySelector(".nav-backdrop");

    window.addEventListener("scroll", function () {
        if (navbar) {
            navbar.classList.toggle("is-scrolled", window.scrollY > 12);
        }
    }, { passive: true });

    if (toggle && navbar) {
        var closeMenu = function () {
            navbar.classList.remove("menu-open");
            toggle.setAttribute("aria-expanded", "false");
            document.body.style.overflow = "";
            if (backdrop) {
                backdrop.style.display = "none";
            }
        };

        var openMenu = function () {
            navbar.classList.add("menu-open");
            toggle.setAttribute("aria-expanded", "true");
            document.body.style.overflow = "hidden";
            if (backdrop) {
                backdrop.style.display = "block";
            }
        };

        toggle.addEventListener("click", function (e) {
            e.stopPropagation();
            if (navbar.classList.contains("menu-open")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        if (backdrop) {
            backdrop.addEventListener("click", closeMenu);
        }

        document.querySelectorAll(".globalnav-links a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        window.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && navbar.classList.contains("menu-open")) {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 820 && navbar.classList.contains("menu-open")) {
                closeMenu();
            }
        });
    }

    /* ---------- word rotator (works smoothly on mobile & desktop) ---------- */
    (function rotator() {
        var words = document.querySelectorAll(".rotator-word");
        var box = document.querySelector(".rotator");
        if (!words.length || !box || prefersReduced) return;
        var i = 0;

        var fit = function (word) {
            if (!word) return;
            box.style.width = Math.ceil(word.getBoundingClientRect().width) + 4 + "px";
        };

        fit(words[0]);

        var resizeTimer;
        window.addEventListener("resize", function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                fit(words[i]);
            }, 100);
        });

        setInterval(function () {
            var current = words[i];
            i = (i + 1) % words.length;
            var next = words[i];
            fit(next);

            if (hasGsap) {
                gsap.to(current, {
                    opacity: 0,
                    y: -6,
                    duration: 0.4,
                    ease: "power2.in",
                    onComplete: function () {
                        gsap.set(current, { y: 0 });
                        current.classList.remove("is-active");
                    }
                });
                next.classList.add("is-active");
                gsap.fromTo(
                    next,
                    { opacity: 0, y: 8 },
                    { opacity: 1, y: 0, duration: 0.55, ease: EASE, delay: 0.3 }
                );
            } else {
                current.classList.remove("is-active");
                next.classList.add("is-active");
            }
        }, 2800);
    })();

    /* ---------- fallback if GSAP isn't loaded or motion is reduced ---------- */
    if (!hasGsap || prefersReduced) {
        document.documentElement.classList.add("reduced-motion");
        document.querySelectorAll(".reveal").forEach(function (el) {
            el.style.opacity = "1";
            el.style.transform = "none";
        });
        document.querySelectorAll(".counter").forEach(function (el) {
            el.textContent = el.dataset.target;
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ---------- hero intro: soft staged rise ---------- */
    gsap.timeline({ defaults: { ease: EASE, duration: 0.85 } })
        .from('[data-hero="eyebrow"]', { y: 16, opacity: 0 }, 0.15)
        .from('[data-hero="title"]', { y: 22, opacity: 0 }, 0.3)
        .from('[data-hero="sub"]', { y: 20, opacity: 0 }, 0.48)
        .from('[data-hero="links"]', { y: 18, opacity: 0 }, 0.65)
        .from('[data-hero="note"]', { opacity: 0, duration: 1.0 }, 0.8);

    /* ---------- scroll reveals with responsive threshold ---------- */
    ScrollTrigger.batch(".reveal", {
        start: "top 92%",
        once: true,
        onEnter: function (batch) {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.85,
                ease: EASE,
                stagger: 0.08,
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
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
            onUpdate: function () {
                el.textContent = Math.round(obj.val);
            }
        });
    });

    /* ---------- app tile media: subtle parallax on desktop only ---------- */
    if (window.innerWidth > 768) {
        document.querySelectorAll(".app-tile-media, .tile-featured-media").forEach(function (media) {
            gsap.from(media, {
                y: 36,
                ease: "none",
                scrollTrigger: {
                    trigger: media,
                    start: "top bottom",
                    end: "top 45%",
                    scrub: 0.6
                }
            });
        });
    }
})();
