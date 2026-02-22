// CONTACT FORM HANDLING
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    alert(`Thank you, ${name}! Your message has been sent successfully.`);

    form.reset();
});

// NAVBAR ACTIVE LINK ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});
// MOBILE NAV TOGGLE
const menuToggle = document.getElementById("menu-toggle");
const navLink = document.getElementById("nav-link");
const closeBtn = document.getElementById("close-btn");

if(menuToggle && navLink && closeBtn){



menuToggle.addEventListener("click", () => {
    navLink.classList.add("active");
    
   
});

closeBtn.addEventListener("click", () => {
    navLink.classList.remove("active");
});

// CLOSE MENU WHEN LINK IS CLICKED
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLink.classList.remove("active");
    });
})
};
