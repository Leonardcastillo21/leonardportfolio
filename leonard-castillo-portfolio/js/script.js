
// =======================================
// LEONARD CASTILLO PORTFOLIO
// JAVASCRIPT INTERACTIONS
// =======================================

// LOADING SCREEN

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 900);
});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});


// CLOSE MOBILE MENU WHEN LINK IS CLICKED

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});


// ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      const currentId = entry.target.getAttribute("id");

      navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentId) {
          link.classList.add("active");
        }

      });

    }

  });

}, {
  threshold: 0.25
});

sections.forEach(section => {
  navObserver.observe(section);
});


// SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});


// VIDEO CONTROL
// Pause other videos when another video starts.

const videos = document.querySelectorAll(".video-card video");

videos.forEach(video => {

  video.addEventListener("play", () => {

    videos.forEach(otherVideo => {

      if (otherVideo !== video) {
        otherVideo.pause();
      }

    });

  });

});


// IMAGE ERROR HANDLING

document.querySelectorAll("img").forEach(img => {

  img.addEventListener("error", () => {

    img.style.backgroundColor = "#292929";
    img.style.minHeight = "150px";

  });

});


// SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(event) {

    const target = document.querySelector(
      this.getAttribute("href")
    );

    if (target) {

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    }

  });

});


// CURRENT YEAR

const copyright = document.querySelector(".contact-footer > p");

if (copyright) {
  copyright.textContent =
    `© ${new Date().getFullYear()} LEONARD CASTILLO. ALL RIGHTS RESERVED.`;
}
