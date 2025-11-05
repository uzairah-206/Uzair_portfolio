// Mobile Menu Toggle
const hamburger = document.getElementById("hamburger")
const navMenu = document.getElementById("navMenu")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navMenu.classList.toggle("active")
})

// Close menu when a link is clicked
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active")
    navMenu.classList.remove("active")
  })
})

// Contact Form Handling
const contactForm = document.getElementById("contactForm")
const formStatus = document.getElementById("formStatus")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("formName").value
    const email = document.getElementById("formEmail").value
    const subject = document.getElementById("formSubject").value
    const message = document.getElementById("formMessage").value

    // Validate form
    if (!name || !email || !subject || !message) {
      formStatus.textContent = "Please fill out all fields"
      formStatus.classList.add("error")
      formStatus.classList.remove("success")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      formStatus.textContent = "Please enter a valid email address"
      formStatus.classList.add("error")
      formStatus.classList.remove("success")
      return
    }

    // Simulate form submission
    formStatus.textContent = "Sending your message..."
    formStatus.classList.remove("error")
    formStatus.classList.remove("success")

    // Simulate delay
    setTimeout(() => {
      formStatus.textContent = "Message sent successfully! Thank you for reaching out."
      formStatus.classList.remove("error")
      formStatus.classList.add("success")

      // Reset form
      contactForm.reset()

      // Remove status message after 5 seconds
      setTimeout(() => {
        formStatus.textContent = ""
        formStatus.classList.remove("success")
      }, 5000)
    }, 1000)
  })
}

// Smooth scroll adjustment for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault()
      const element = document.querySelector(href)
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})
