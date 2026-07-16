/* ============================================================
   Samyak Pawar — Portfolio motion layer
   GSAP + ScrollTrigger. Kinetic typography, staggered reveals,
   scrubbed timelines — HyperFrames-style motion design.
   ============================================================ */

(function () {
    "use strict";

    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hasGsap = typeof gsap !== "undefined";

    /* ---------- navbar ---------- */
    var navbar = document.querySelector(".navbar");
    var toggle = document.querySelector(".nav-toggle");

    window.addEventListener("scroll", function () {
        navbar.classList.toggle("is-scrolled", window.scrollY > 24);
    }, { passive: true });

    if (toggle) {
        toggle.addEventListener("click", function () {
            var open = navbar.classList.toggle("menu-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
        document.querySelectorAll(".nav-links a").forEach(function (link) {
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
        var fit = function (word) { box.style.width = Math.ceil(word.getBoundingClientRect().width) + 4 + "px"; };
        fit(words[0]);
        window.addEventListener("resize", function () { fit(words[i]); });
        var i = 0;
        setInterval(function () {
            var current = words[i];
            i = (i + 1) % words.length;
            var next = words[i];
            fit(next);
            if (hasGsap) {
                gsap.to(current, { yPercent: -110, opacity: 0, duration: 0.5, ease: "power3.in", onComplete: function () {
                    gsap.set(current, { yPercent: 110 });
                    current.classList.remove("is-active");
                }});
                next.classList.add("is-active");
                gsap.fromTo(next, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out", delay: 0.15 });
            } else {
                current.classList.remove("is-active");
                next.classList.add("is-active");
            }
        }, 2600);
    })();

    if (!hasGsap || prefersReduced) {
        document.documentElement.classList.add("reduced-motion");
        document.querySelectorAll(".reveal").forEach(function (el) {
            el.style.opacity = 1;
            el.style.transform = "none";
        });
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ---------- hero: kinetic char split ---------- */
    document.querySelectorAll(".hero-title .split-line").forEach(function (line) {
        var text = line.textContent;
        line.textContent = "";
        text.split("").forEach(function (ch) {
            var span = document.createElement("span");
            span.className = "char";
            span.textContent = ch === " " ? " " : ch;
            line.appendChild(span);
        });
    });

    var intro = gsap.timeline({ defaults: { ease: "power4.out" } });
    intro
        .from('[data-hero="badge"]', { y: 24, opacity: 0, duration: 0.8 }, 0.1)
        .from(".hero-title .char", {
            yPercent: 120,
            rotate: 6,
            duration: 1.1,
            stagger: { each: 0.035, from: "start" }
        }, 0.25)
        .from('[data-hero="role"]', { y: 30, opacity: 0, duration: 0.9 }, 0.85)
        .from('[data-hero="desc"]', { y: 30, opacity: 0, duration: 0.9 }, 1.0)
        .from('[data-hero="actions"]', { y: 26, opacity: 0, duration: 0.8 }, 1.15)
        .from('[data-hero="meta"], [data-hero="cue"]', { opacity: 0, duration: 1.0 }, 1.4);

    /* ---------- scroll progress bar ---------- */
    gsap.to(".progress-bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 }
    });

    /* ---------- parallax orbs ---------- */
    gsap.to(".orb-1", { yPercent: 34, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1.2 } });
    gsap.to(".orb-2", { yPercent: -28, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1.2 } });
    gsap.to(".orb-3", { yPercent: -18, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 1.2 } });

    /* ---------- generic reveals ---------- */
    ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: function (batch) {
            gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 1.0,
                ease: "power4.out",
                stagger: 0.12,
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
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: function () { el.textContent = Math.round(obj.val); }
        });
    });

    /* ---------- timeline line draw ---------- */
    var tl = document.querySelector(".timeline-line");
    if (tl) {
        gsap.to(tl, {
            "--line-progress": 1,
            ease: "none",
            scrollTrigger: {
                trigger: ".timeline",
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.6
            }
        });
    }

    /* ---------- app screenshots: parallax drift ---------- */
    document.querySelectorAll(".app-shot").forEach(function (shot) {
        gsap.fromTo(shot, { y: 56 }, {
            y: -56,
            ease: "none",
            scrollTrigger: { trigger: shot, start: "top bottom", end: "bottom top", scrub: 0.8 }
        });
    });

    /* ---------- pointer tilt (fine pointers only) ---------- */
    if (window.matchMedia("(pointer: fine)").matches) {
        document.querySelectorAll("[data-tilt]").forEach(function (el) {
            var qx = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
            var qy = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
            gsap.set(el, { transformPerspective: 900 });
            el.addEventListener("mousemove", function (e) {
                var r = el.getBoundingClientRect();
                qx(((e.clientX - r.left) / r.width - 0.5) * 10);
                qy(-((e.clientY - r.top) / r.height - 0.5) * 10);
            });
            el.addEventListener("mouseleave", function () { qx(0); qy(0); });
        });

        /* ---------- magnetic buttons ---------- */
        document.querySelectorAll(".magnetic").forEach(function (el) {
            var qx = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
            var qy = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });
            el.addEventListener("mousemove", function (e) {
                var r = el.getBoundingClientRect();
                qx((e.clientX - r.left - r.width / 2) * 0.25);
                qy((e.clientY - r.top - r.height / 2) * 0.25);
            });
            el.addEventListener("mouseleave", function () { qx(0); qy(0); });
        });
    }
})();
