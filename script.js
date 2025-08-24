// Smooth reveal for sections + animate skill bars
document.addEventListener("DOMContentLoaded", function () {
  // IntersectionObserver for reveal
  const reveals = document.querySelectorAll(".reveal");
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});

  reveals.forEach(r => obs.observe(r));

  // Animate skill bars when section visible
  const fills = document.querySelectorAll(".fill");
  const skillObserver = new IntersectionObserver((entries, obs2) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        fills.forEach((el, idx) => {
          const val = el.dataset.fill || 60;
          // stagger animation slightly
          setTimeout(()=> {
            el.style.width = val + "%";
          }, idx * 120);
        });
        obs2.disconnect();
      }
    });
  }, {threshold: 0.25});

  const skillsSection = document.getElementById("skills-bars");
  if (skillsSection) skillObserver.observe(skillsSection);

  // small parallax tilt on photo (subtle)
  const photo = document.querySelector(".profile-photo");
  if (photo) {
    photo.addEventListener("mousemove", (e) => {
      const r = photo.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      photo.style.transform = `translateY(${ -6 - y * 6 }px) rotate(${ x * 3 }deg)`;
    });
    photo.addEventListener("mouseleave", ()=> {
      photo.style.transform = "";
    });
  }
});
