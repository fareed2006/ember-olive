
// EMBER & OLIVE - COMPLETE JAVASCRIPT

// LOADER
const loader = document.getElementById("loader");

function hideLoader() {
    if (loader) {
        loader.classList.add("hidden");
        setTimeout(() => {
            loader.style.display = "none";
        }, 450);
    }
}

if (document.readyState === "complete") {
    hideLoader();
} else {
    window.addEventListener("load", hideLoader, { once: true });
}

// Backup: loader will never stay forever
setTimeout(hideLoader, 1800);


// MOBILE MENU
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });
}


// MENU FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        menuCards.forEach(card => {
            const visible =
                category === "all" ||
                card.dataset.category === category;

            card.style.display = visible ? "" : "none";
        });
    });
});


// NAVBAR SHADOW
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
    }
});


// DATE VALIDATION
const dateInput = document.getElementById("date");

if (dateInput) {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localDate;
}


// RESERVATION THROUGH WHATSAPP
// Change this to the restaurant owner's real WhatsApp number.
const whatsappNumber = "919876543210";

const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
    reservationForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const guests = document.getElementById("guests").value;

        if (!name || !phone || !date || !time || !guests) {
            alert("Please fill all the details.");
            return;
        }

        const message = `Hello EMBER & OLIVE!

I would like to reserve a table.

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}`;

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(url, "_blank", "noopener");
    });
}


// FLOATING WHATSAPP
const whatsappBtn = document.getElementById("whatsappBtn");

if (whatsappBtn) {
    whatsappBtn.href =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            "Hello EMBER & OLIVE! I would like to know more about your restaurant."
        )}`;
}


// REVEAL ELEMENTS - SAFE
// All content is visible even if animations are unavailable.
document.querySelectorAll(".reveal").forEach(element => {
    element.classList.add("visible");
});

console.log("EMBER & OLIVE website loaded successfully!");
