/* =========================================================
   Rudro Protap Ghosh (@kairlmarks) — Main Script
   ========================================================= */

(function () {
  "use strict";

  const translations = {
    en: {
      nav_home: "Home",
      nav_links: "Platforms",
      nav_interests: "Interests",
      nav_bio: "About Me",

      hero_eyebrow: "Personal Identity · @kairlmarks",
      hero_role: "Student · Reader · Independent Learner",
      hero_tagline:
        '"Exploring literature, philosophy, history, science, technology, and the complexities of human thought."',
      btn_platforms: "Connect With Me",
      btn_read_bio: "Read My Story",

      links_kicker: "Digital Presence",
      links_title: "Find Me Across Platforms",
      links_subtitle:
        "Click any logo or card below to open the corresponding profile directly.",
      fb_sub: "Official Page",
      tt_sub: "Short Videos",
      wa_sub: "Direct Message",
      call_title: "Contact Call",
      call_sub: "Direct Call Link",

      int_kicker: "Curiosities & Fields",
      int_title: "Areas of Interest",
      int_1_title: "Thought, Philosophy & Mind",
      int_1_desc:
        "Examining how beliefs form, how society shapes perception, and understanding human behavior through philosophy and psychology.",
      int_2_title: "Literature & Classic Novels",
      int_2_desc:
        "A deep fondness for classic English and Russian literature — especially Tolstoy, Dostoevsky, and Maxim Gorky.",
      int_3_title: "History, Science & Inquiry",
      int_3_desc:
        "Tracing civilizations, causes of change, nature, the universe, and connecting ideas rather than just collecting facts.",
      int_4_title: "Technology & AI",
      int_4_desc:
        "Ongoing learning in HTML, CSS, programming, Linux, LLMs, Transformers, APIs, AI Agents, and databases.",

      bio_kicker: "Identity & Reflection",
      bio_name: "Rudro Ghosh (@kairlmarks)",
      bio_paragraphs: [
        "I am a student, reader, and independent learner who spends time trying to understand how ideas, societies, and human minds evolve. Over the years, literature and philosophy have given me a quieter lens to look at everyday life.",
        "Whether I am reading classic novels, reflecting on history and science, or experimenting with web pages, Linux, and AI tools, my goal stays simple: stay curious, read carefully, and build a clear, honest digital footprint under @kairlmarks."
      ],

      tag_1: "Philosophy & Psychology",
      tag_2: "Russian & Classic Literature",
      tag_3: "History & Science",
      tag_4: "Web, Linux & AI",

      footer_rights: "All rights reserved.",
      btn_top: "Back to top ↑"
    },

    bn: {
      nav_home: "হোম",
      nav_links: "প্ল্যাটফর্ম",
      nav_interests: "আগ্রহ",
      nav_bio: "পরিচিতি",

      hero_eyebrow: "ব্যক্তিগত পরিচিতি · @kairlmarks",
      hero_role: "শিক্ষার্থী · পাঠক · স্বশিক্ষিত অনুসন্ধানী",
      hero_tagline:
        '"সাহিত্য, দর্শন, ইতিহাস, বিজ্ঞান, প্রযুক্তি এবং মানবচিন্তার জটিলতা অন্বেষণে।"' ,
      btn_platforms: "যুক্ত হোন",
      btn_read_bio: "আমার কথা",

      links_kicker: "ডিজিটাল উপস্থিতি",
      links_title: "বিভিন্ন প্ল্যাটফর্মে আমি",
      links_subtitle:
        "যেকোনো লোগো বা কার্ডে ক্লিক করে সরাসরি সংশ্লিষ্ট প্রোফাইলে যেতে পারবেন।",
      fb_sub: "অফিশিয়াল পেজ",
      tt_sub: "শর্ট ভিডিও",
      wa_sub: "সরাসরি মেসেজ",
      call_title: "কল করুন",
      call_sub: "সরাসরি কল লিংক",

      int_kicker: "কৌতূহল ও ক্ষেত্র",
      int_title: "আগ্রহের বিষয়সমূহ",
      int_1_title: "চিন্তা, দর্শন ও মন",
      int_1_desc:
        "বিশ্বাস কীভাবে গড়ে ওঠে, সমাজ কীভাবে ধারণাকে প্রভাবিত করে এবং দর্শন ও মনোবিজ্ঞানের আলোকে মানুষের আচরণ বোঝার চেষ্টা।",
      int_2_title: "সাহিত্য ও ক্লাসিক উপন্যাস",
      int_2_desc:
        "ইংরেজি ও রুশ ক্লাসিক সাহিত্যের প্রতি গভীর অনুরাগ — বিশেষত টলস্টয়, দস্তয়েভস্কি এবং ম্যাক্সিম গোর্কি।",
      int_3_title: "ইতিহাস, বিজ্ঞান ও অনুসন্ধান",
      int_3_desc:
        "সভ্যতা, পরিবর্তনের কারণ, প্রকৃতি ও মহাবিশ্বকে বোঝা এবং কেবল তথ্য না জমিয়ে ধারণার যোগসূত্র খোঁজা।",
      int_4_title: "প্রযুক্তি ও এআই",
      int_4_desc:
        "HTML, CSS, প্রোগ্রামিং, Linux, LLM, Transformers, API, AI Agents এবং ডাটাবেস নিয়ে নিয়মিত শেখা।",

      bio_kicker: "পরিচিতি ও ভাবনা",
      bio_name: "রুদ্র ঘোষ (@kairlmarks)",
      bio_paragraphs: [
        "আমি একজন শিক্ষার্থী, পাঠক এবং স্বশিক্ষিত অনুসন্ধানী — ধারণা, সমাজ ও মানুষের মন কীভাবে বদলায় তা বোঝার চেষ্টা করি। সাহিত্য ও দর্শন আমাকে দৈনন্দিন জীবনকে আরও শান্ত ও গভীরভাবে দেখতে শিখিয়েছে।",
        "ক্লাসিক উপন্যাস পড়া, ইতিহাস-বিজ্ঞান নিয়ে ভাবা কিংবা ওয়েব, Linux ও এআই টুলস নিয়ে কাজ করা — সবকিছুর মূলে রয়েছে কৌতূহল আর @kairlmarks পরিচয়ে একটি পরিচ্ছন্ন ডিজিটাল উপস্থিতি।"
      ],

      tag_1: "দর্শন ও মনোবিজ্ঞান",
      tag_2: "রুশ ও ক্লাসিক সাহিত্য",
      tag_3: "ইতিহাস ও বিজ্ঞান",
      tag_4: "ওয়েব, Linux ও এআই",

      footer_rights: "সর্বস্বত্ব সংরক্ষিত।",
      btn_top: "উপরে যান ↑"
    }
  };

  let currentLang = "en";

  function renderAuthorBio(lang) {
    const container = document.getElementById("author-script");
    if (!container) return;

    const dict = translations[lang] || translations.en;
    container.innerHTML = dict.bio_paragraphs
      .map((text) => `<p>${text}</p>`)
      .join("");
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;

    document.documentElement.lang = lang === "bn" ? "bn" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    renderAuthorBio(lang);

    document.querySelectorAll(".lang-option").forEach((opt) => {
      opt.classList.toggle("active", opt.getAttribute("data-lang") === lang);
    });

    try {
      localStorage.setItem("kairlmarks_lang", lang);
    } catch (_) {
      // ignore storage errors
    }
  }

  function initLanguageToggle() {
    const toggleBtn = document.getElementById("lang-toggle");
    let savedLang = "en";

    try {
      const stored = localStorage.getItem("kairlmarks_lang");
      if (stored === "bn" || stored === "en") {
        savedLang = stored;
      }
    } catch (_) {
      // ignore storage errors
    }

    applyLanguage(savedLang);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const nextLang = currentLang === "en" ? "bn" : "en";
        applyLanguage(nextLang);
      });
    }
  }

  function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (!menuToggle || !mainNav) return;

    function closeMenu() {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
      }
    });
  }

  function initActiveNavOnScroll() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${id}`
            );
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function initFadeInAnimations() {
    const fadeEls = document.querySelectorAll(".fade-in");
    if (!fadeEls.length) return;

    if (!("IntersectionObserver" in window)) {
      fadeEls.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    fadeEls.forEach((el) => observer.observe(el));
  }

  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageToggle();
    initMobileMenu();
    initActiveNavOnScroll();
    initFadeInAnimations();
    initFooterYear();
  });
})();
