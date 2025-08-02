const sections = document.querySelectorAll(".section");
const dots = document.querySelectorAll(".dot");
const overlay = document.querySelector(".bg-overlay");

const bgColors = {
  one: "radial-gradient(circle at center, rgba(23,33,45,0.7) 0%, #000000 85%)",
  two: "radial-gradient(circle at center, rgba(255,215,0,0.65) 0%, #000000 85%)",
  three:
    "radial-gradient(circle at center, rgba(255,140,0,0.65) 0%, #000000 85%)",
};

let currentSection = document.querySelector(".one");
gsap.set(currentSection, { opacity: 1 });
currentSection.classList.add("active");
overlay.style.background = bgColors["one"];

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const targetClass = dot.dataset.target;
    const targetSection = document.querySelector(`.${targetClass}`);

    if (targetSection !== currentSection) {
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.4,
        onComplete: () => {
          overlay.style.background = bgColors[targetClass];
          gsap.to(overlay, { opacity: 1, duration: 0.4 });
        },
      });

      gsap.to(currentSection, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => currentSection.classList.remove("active"),
      });

      gsap.set(targetSection, { opacity: 1 });
      targetSection.classList.add("active");

      animateElements(targetSection);
      currentSection = targetSection;
    }
  });
});

function animateElements(section) {
  animateLines();

  const img1 = section.querySelector(".img1");
  const img2 = section.querySelector(".img2");
  const h2 = section.querySelector("h2");
  const h4 = section.querySelectorAll("h4");

  gsap.set(img1, { x: "120%", y: "-120%", opacity: 0 });
  gsap.set(img2, { x: "-150%", y: "120%", opacity: 0 });

  gsap.set([h2, h4], { opacity: 0, y: 40 });

  gsap.to(img1, {
    x: "0%",
    y: "0%",
    opacity: 1,
    duration: 1.2,
    ease: "back.out(1.7)",
  });
  gsap.to(img2, {
    x: "0%",
    y: "0%",
    opacity: 1,
    duration: 1.2,
    ease: "back.out(1.7)",
    delay: 0.2,
  });
  gsap.to(h2, { opacity: 1, y: 0, duration: 0.6, delay: 0.5 });
  gsap.to(h4, { opacity: 1, y: 0, duration: 0.6, delay: 0.7, stagger: 0.2 });
}
let tl = gsap.timeline();

tl.from("h1", {
  y: -20,
  opacity: 0,
  duration: 1,
  delay: 0.2,
});

tl.from("h3", {
  y: -20,
  opacity: 0,
  duration: 1,
  delay: 0.2,
  stagger: 0.1,
});
animateElements(currentSection);

function animateLines() {
  gsap.set(".line", { y: "-200%", opacity: 0 });

  gsap.to(".line", {
    y: "0%",
    opacity: 1,
    duration: 1,
    ease: "power3.out",
    stagger: 0.2,
  });
}
