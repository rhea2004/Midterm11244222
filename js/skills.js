document.addEventListener("DOMContentLoaded", () => {
  const circles = document.querySelectorAll(".circle");

  function animateCircles() {
    circles.forEach(circle => {
      const percentage = parseInt(circle.dataset.percentage);
      let current = 0;
      const interval = setInterval(() => {
        if (current <= percentage) {
          circle.style.background = `
            conic-gradient(
              from -90deg,
              #a3c6a2 ${current * 3.6 / 2}deg,
              #8ca6a3 ${current * 3.6}deg,
              #ddd ${current * 3.6}deg
            )
          `;
          circle.querySelector("span").textContent = current + "%";
          current++;
        } else {
          clearInterval(interval);
        }
      }, 20);
    });
  }

  const skillsSection = document.querySelector("#skills");
  let animated = false;

  window.addEventListener("scroll", () => {
    const sectionTop = skillsSection.offsetTop;
    const sectionHeight = skillsSection.clientHeight;
    const scrollPos = window.scrollY + window.innerHeight;

    if (!animated && scrollPos > sectionTop + sectionHeight / 3) {
      animateCircles();
      animated = true;
    }
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const circles = document.querySelectorAll(".circle");

  circles.forEach(circle => {
    const percentage = parseInt(circle.getAttribute("data-percentage"));
    let current = 0;
    const span = circle.querySelector("span");

    const update = setInterval(() => {
      if (current >= percentage) {
        clearInterval(update);
      } else {
        current++;
        span.textContent = current + "%";
        circle.style.background = `conic-gradient(var(--morandi-blue) ${current * 3.6}deg, #e5e5e5 ${current * 3.6}deg)`;
      }
    }, 20);
  });
});

