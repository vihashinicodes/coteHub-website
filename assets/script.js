document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("show");

            menuBtn.setAttribute("aria-expanded", isOpen);

            menuBtn.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';

        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");

                menuBtn.setAttribute("aria-expanded", "false");

                menuBtn.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';

            });

        });

    }

});

    /* ==========================
       FAQ ACCORDION
    ========================== */

    const faqBoxes = document.querySelectorAll(".faq-box");

    faqBoxes.forEach(function (box) {

        const question = box.querySelector(".faq-question");

        if (question) {

            question.addEventListener("click", function () {

                const active = box.classList.contains("active");

                faqBoxes.forEach(function (item) {
                    item.classList.remove("active");
                });

                if (!active) {
                    box.classList.add("active");
                }

            });

        }

    });

    /* ==========================
       BENEFITS SLIDER
    ========================== */

    const track = document.getElementById("benefitsTrack");
    const dotsWrap = document.getElementById("benefitsDots");

    if (track && dotsWrap) {

        const slides = track.querySelectorAll(".benefits-slide");

        let current = 0;
        let autoPlay;

        slides.forEach(function (_, index) {

            const dot = document.createElement("button");

            dot.className = index === 0 ? "dot active" : "dot";

            dot.setAttribute("aria-label", "Go to slide " + (index + 1));

            dot.addEventListener("click", function () {
                goToSlide(index);
                resetAutoPlay();
            });

            dotsWrap.appendChild(dot);

        });

        const dots = dotsWrap.querySelectorAll(".dot");

        function goToSlide(index) {

            current = index;

            track.style.transform =
                "translateX(-" + (100 * index) + "%)";

            dots.forEach(function (dot, i) {

                dot.classList.toggle("active", i === index);

            });

        }

        function nextSlide() {

            current = (current + 1) % slides.length;

            goToSlide(current);

        }

        function resetAutoPlay() {

            clearInterval(autoPlay);

            autoPlay = setInterval(nextSlide, 5000);

        }

        resetAutoPlay();

    }

  
