// Update copyright year
const yearElement = document.getElementById("year");
if (yearElement) {
  const now = new Date();
  yearElement.textContent = now.getFullYear();
}

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Reveal animations on scroll
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  const elementVisible = 100;
  
  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// Advanced skills animation
const skillElements = document.querySelectorAll(".skill");
skillElements.forEach((skill) => {
  skill.style.opacity = 0;
  skill.style.transform = "translateY(20px)";
});

const animateSkills = () => {
  const skillsSection = document.getElementById("skills");
  if (!skillsSection) return;
  
  const sectionTop = skillsSection.getBoundingClientRect().top;
  
  if (sectionTop < window.innerHeight - 100) {
    skillElements.forEach((skill, index) => {
      setTimeout(() => {
        skill.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
        skill.style.opacity = 1;
        skill.style.transform = "translateY(0)";
      }, 150 * index);
    });
    // Remove listener once animated
    window.removeEventListener('scroll', animateSkills);
  }
};

window.addEventListener('scroll', animateSkills);
animateSkills(); // Check on load
