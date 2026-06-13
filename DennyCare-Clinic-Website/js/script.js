document.addEventListener("DOMContentLoaded", function () {

    // ===============================
    // FAQ ACCORDION
    // ===============================
    document.querySelectorAll(".faq-question").forEach(button => {
        button.addEventListener("click", function () {
            const answer = this.nextElementSibling;
            if (!answer) return;

            answer.style.display =
                answer.style.display === "block" ? "none" : "block";
        });
    });

    // ===============================
    // LIGHTBOX GALLERY
    // ===============================
    const images = document.querySelectorAll(".gallery-img");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const closeBtn = document.getElementById("closeBtn");

    if (images && lightbox && lightboxImg) {
        images.forEach(img => {
            img.addEventListener("click", function () {
                lightbox.style.display = "flex";
                lightboxImg.src = this.src;
            });
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            lightbox.style.display = "none";
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", function (e) {
            if (e.target === lightbox) {
                lightbox.style.display = "none";
            }
        });
    }

    // ===============================
    // COUNTERS
    // ===============================
    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0) {
        counters.forEach(counter => {
            counter.innerText = "0";

            const updateCounter = () => {
                const target = +counter.getAttribute("data-target");
                const current = +counter.innerText;
                const increment = target / 100;

                if (current < target) {
                    counter.innerText = Math.ceil(current + increment);
                    setTimeout(updateCounter, 20);
                } else {
                    counter.innerText = target;
                }
            };

            updateCounter();
        });
    }

    // ===============================
    // COST ESTIMATOR
    // ===============================
    const serviceDropdown = document.getElementById("service");
    const estimatedCost = document.getElementById("estimatedCost");

    if (serviceDropdown && estimatedCost) {
        serviceDropdown.addEventListener("change", function () {
            if (this.value === "") {
                estimatedCost.innerHTML =
                    "Select a service to view estimated cost.";
            } else {
                estimatedCost.innerHTML =
                    "Estimated Cost: <strong>R" + this.value + "</strong>";
            }
        });
    }

    // ===============================
    // SERVICE SEARCH FILTER
    // ===============================
    const searchInput = document.getElementById("serviceSearch");

    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            let filter = this.value.toLowerCase();
            let cards = document.querySelectorAll(".service-card");

            cards.forEach(card => {
                let text = card.textContent.toLowerCase();
                card.style.display = text.includes(filter) ? "block" : "none";
            });
        });
    }

    // ===============================
    // CONTACT FORM VALIDATION (SAFE VERSION)
    // ===============================
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("contactName");
            let email = document.getElementById("contactEmail");
            let phone = document.getElementById("contactPhone");
            let type = document.getElementById("messageType");
            let message = document.getElementById("contactMessage");

            let valid = true;

            if (name.value.trim().length < 3) valid = false;
            if (!email.value.includes("@")) valid = false;
            if (!/^[0-9]{10}$/.test(phone.value)) valid = false;
            if (type.value === "") valid = false;
            if (message.value.trim().length < 10) valid = false;

            if (valid) {
                const subject =
                    encodeURIComponent(type.value + " - " + name.value);

                const body =
                    encodeURIComponent(
                        "Name: " + name.value +
                        "\nEmail: " + email.value +
                        "\nPhone: " + phone.value +
                        "\nMessage:\n" + message.value
                    );

                window.location.href =
                    "mailto:info@dennycareclinic.co.za?subject="
                    + subject + "&body=" + body;
            }
        });
    }

    // ===============================
    // ENQUIRY FORM VALIDATION
    // ===============================
    const enquiryForm = document.getElementById("enquiryForm");

    if (enquiryForm) {
        enquiryForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let name = document.getElementById("enqName");
            let service = document.getElementById("serviceType");
            let message = document.getElementById("enqMessage");
            let response = document.getElementById("enquiryResponse");

            if (!name || !service || !message) return;

            if (!name.value || !service.value || !message.value) {
                response.textContent = "Please fill in all fields.";
                response.style.color = "red";
                return;
            }

            response.textContent =
                "Thank you " + name.value + ", we received your enquiry.";
            response.style.color = "green";

            enquiryForm.reset();
        });
    }

});