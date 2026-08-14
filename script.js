// script.js

document.addEventListener("DOMContentLoaded", function () {

    /* ==============================
       MOBILE NAVIGATION
    ============================== */

    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("show");

            if (navbar.classList.contains("show")) {
                menuToggle.textContent = "✕";
            } else {
                menuToggle.textContent = "☰";
            }
        });

        const navLinks = navbar.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("show");
                menuToggle.textContent = "☰";
            });
        });
    }


    /* ==============================
       CURRENT YEAR
    ============================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* ==============================
       BACK TO TOP BUTTON
    ============================== */

    const topButton = document.getElementById("topButton");

    if (topButton) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {
                topButton.style.display = "block";
            } else {
                topButton.style.display = "none";
            }

        });

        topButton.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    /* ==============================
       SCROLL REVEAL ANIMATION
    ============================== */

    const revealElements = document.querySelectorAll(".reveal");

    function revealOnScroll() {

        revealElements.forEach(function (element) {

            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight - 100;

            if (elementPosition < screenPosition) {
                element.classList.add("show");
            }

        });
    }

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();


    /* ==============================
       ACADEMIC SUBJECT SEARCH
    ============================== */

    const subjectSearch = document.getElementById("subjectSearch");
    const subjectCards = document.querySelectorAll(".subject-card");
    const noSubjects = document.getElementById("noSubjects");

    if (subjectSearch) {

        subjectSearch.addEventListener("input", function () {

            const searchValue = subjectSearch.value.toLowerCase().trim();
            let found = false;

            subjectCards.forEach(function (card) {

                const subjectName =
                    card.getAttribute("data-subject").toLowerCase();

                if (subjectName.includes(searchValue)) {
                    card.style.display = "block";
                    found = true;
                } else {
                    card.style.display = "none";
                }

            });

            if (noSubjects) {
                if (found) {
                    noSubjects.style.display = "none";
                } else {
                    noSubjects.style.display = "block";
                }
            }
        });
    }


    /* ==============================
       FAQ ACCORDION
    ============================== */

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem =
                question.parentElement;

            const allItems =
                document.querySelectorAll(".faq-item");

            allItems.forEach(function (item) {

                if (item !== currentItem) {
                    item.classList.remove("open");
                }

            });

            currentItem.classList.toggle("open");
        });

    });


    /* ==============================
       CONTACT FORM VALIDATION
    ============================== */

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("name");

            const email =
                document.getElementById("email");

            const subject =
                document.getElementById("subject");

            const message =
                document.getElementById("message");

            const nameError =
                document.getElementById("nameError");

            const emailError =
                document.getElementById("emailError");

            const subjectError =
                document.getElementById("subjectError");

            const messageError =
                document.getElementById("messageError");

            const formSuccess =
                document.getElementById("formSuccess");

            let valid = true;


            /* Clear previous errors */

            nameError.textContent = "";
            emailError.textContent = "";
            subjectError.textContent = "";
            messageError.textContent = "";

            formSuccess.textContent = "";

            name.classList.remove("invalid");
            email.classList.remove("invalid");
            subject.classList.remove("invalid");
            message.classList.remove("invalid");


            /* Validate Name */

            if (name.value.trim() === "") {

                nameError.textContent =
                    "Please enter your full name.";

                name.classList.add("invalid");

                valid = false;
            }


            /* Validate Email */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email.value.trim() === "") {

                emailError.textContent =
                    "Please enter your email.";

                email.classList.add("invalid");

                valid = false;

            } else if (!emailPattern.test(email.value.trim())) {

                emailError.textContent =
                    "Please enter a valid email address.";

                email.classList.add("invalid");

                valid = false;
            }


            /* Validate Subject */

            if (subject.value.trim() === "") {

                subjectError.textContent =
                    "Please enter a subject.";

                subject.classList.add("invalid");

                valid = false;
            }


            /* Validate Message */

            if (message.value.trim() === "") {

                messageError.textContent =
                    "Please enter your message.";

                message.classList.add("invalid");

                valid = false;

            } else if (message.value.trim().length < 10) {

                messageError.textContent =
                    "Message should contain at least 10 characters.";

                message.classList.add("invalid");

                valid = false;
            }


            /* Successful Submission */

            if (valid) {

                formSuccess.textContent =
                    "Thank you! Your message has been received successfully.";

                contactForm.reset();
            }

        });
    }

});