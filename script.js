// DOM Elements
const themeToggle = document.getElementById("theme-toggle")
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
const mobileMenu = document.querySelector(".mobile-menu")
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link")
const contactForm = document.getElementById("contact-form")
const currentYearElement = document.getElementById("current-year")

// year update 
currentYearElement.textContent = new Date().getFullYear()

// Theme mode 
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode")

  // Save theme preference to localStorage
  const isDarkMode = document.body.classList.contains("dark-mode")
  localStorage.setItem("darkMode", isDarkMode)
})

// Check for saved theme preference
const savedDarkMode = localStorage.getItem("darkMode")
if (savedDarkMode === "true") {
  document.body.classList.add("dark-mode")
}

// Mobile Menu Toggle
mobileMenuToggle.addEventListener("click", () => {
  mobileMenuToggle.classList.toggle("active")
  mobileMenu.classList.toggle("active")
  document.body.classList.toggle("menu-open")
})

// Close mobile menu when clicking a link
mobileNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuToggle.classList.remove("active")
    mobileMenu.classList.remove("active")
    document.body.classList.remove("menu-open")
  })
})


const timelineItems = document.querySelectorAll('.timeline-item');

const animateTimeline = () => {
  timelineItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    const screenPos = window.innerHeight / 1.2;

    if (rect.top < screenPos) {
      item.classList.add('visible');
    }
  });
};

window.addEventListener('scroll', animateTimeline);
window.addEventListener('load', animateTimeline);


// Contact Form Submission
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

   
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const subject = document.getElementById("subject").value
    const message = document.getElementById("message").value

    
    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields")
      return
    }

    // Change submit button text
    const submitButton = contactForm.querySelector(".btn-submit")
    const originalButtonText = submitButton.innerHTML
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...'
    submitButton.disabled = true

    // Simulate form submission (would be replaced with actual API call)
    setTimeout(() => {
      // Reset form
      contactForm.reset()

      // Show success message
      alert("Thank you for your message! I will get back to you soon.")

      

      // Reset button
      submitButton.innerHTML = originalButtonText
      submitButton.disabled = false
    }, 1500)
  })
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()

    const targetId = this.getAttribute("href")
    if (targetId === "#") return

    const targetElement = document.querySelector(targetId)
    if (targetElement) {
      const headerHeight = document.querySelector(".header").offsetHeight
      const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }
  })
})

// Animate skill bars on scroll
const skillBars = document.querySelectorAll(".skill-progress");
const animateSkillBars = () => {
  skillBars.forEach((bar) => {
    const barPosition = bar.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;

    if (barPosition < screenPosition && !bar.classList.contains("animated")) {
      const computedWidth = getComputedStyle(bar).width;
      bar.style.width = "0";
      bar.classList.add("animated");

      setTimeout(() => {
        bar.style.transition = "width 1s ease";
        bar.style.width = computedWidth;
      }, 100);
    }
  });
};


// Animate elements on scroll
window.addEventListener("scroll", () => {
  animateSkillBars()
})

// Initialize animations on page load
window.addEventListener("load", () => {
  animateSkillBars()
})

