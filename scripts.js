document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    toggleBtn.innerHTML = navLinks.classList.contains("active")
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });
});

function updateScrollMargins() {
  const header = document.getElementById("header");
  const headerHeight = header.offsetHeight;
  const extraGap = 20; // adjust this value to your liking

  document.querySelectorAll('[data-scroll]').forEach(section => {
    section.style.scrollMarginTop = `${headerHeight + extraGap}px`;
  });
}

window.addEventListener("DOMContentLoaded", updateScrollMargins);
window.addEventListener("resize", updateScrollMargins);

document.querySelectorAll('.tab-links').forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active class from all tabs
    document.querySelectorAll('.tab-links').forEach(t => t.classList.remove('active'));
    // Add active to clicked tab
    tab.classList.add('active');

    // Hide all tab panels
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));

    // Show the related panel
    const target = tab.getAttribute('data-tab');
    document.getElementById(target).classList.add('active');
  });
});

function toggleCard(header) {
  const content = header.nextElementSibling;
  const isOpen = content.style.maxHeight;

  // Close all other cards
  document.querySelectorAll(".experience-card-content").forEach(panel => {
    panel.style.maxHeight = null;
    panel.previousElementSibling.classList.remove("active");
    panel.previousElementSibling.querySelector(".toggle-icon").textContent = "+";
  });

  // Toggle clicked card
  if (!isOpen) {
    content.style.maxHeight = content.scrollHeight + "px";
    header.classList.add("active");
    header.querySelector(".toggle-icon").textContent = "–"; // show minus when open
  }
}

const skills = ["JAVA", "ANGULAR", "AWS"];
let i = 0;
let j = 0;
let currentText = "";
let deleting = false;

function type() {
  const textElement = document.getElementById("animated-text");
  
  if (!deleting) {
    currentText = skills[i].substring(0, j + 1);
    j++;
    textElement.textContent = currentText;
    if (j === skills[i].length) {
      deleting = true;
      setTimeout(type, 1000); // pause at full word
      return;
    }
  } else {
    currentText = skills[i].substring(0, j - 1);
    j--;
    textElement.textContent = currentText;
    if (j === 0) {
      deleting = false;
      i = (i + 1) % skills.length; // move to next skill
    }
  }
  
  setTimeout(type, deleting ? 100 : 200);
}

type();



document.addEventListener("DOMContentLoaded", function() {
  // Initialize EmailJS
  emailjs.init("VrZ466DLjb3w6T7iU");

  // Handle form submission
  document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    emailjs.send(
      "service_xotgg5g",
      "template_8ro6exa",
      {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value,
        reply_to: document.getElementById("email").value
      }
    )
    .then(function(response) {
       alert("✅ Message sent successfully!");
       document.getElementById("contact-form").reset();
    }, function(error) {
       alert("❌ Failed to send message. Please try again later.");
    });
  });
});







