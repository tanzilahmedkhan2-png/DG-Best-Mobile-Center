document.addEventListener("DOMContentLoaded", function () {

    // ===== Service Details Buttons =====
    const detailsButtons = document.querySelectorAll(".detailsBtn");

    detailsButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const service = button.dataset.service;

            if (service === "Display Repair") {

                alert(
                    "📱 DISPLAY REPAIR\n\n" +
                    "We repair damaged, broken and faulty mobile screens with quality service."
                );

            } else if (service === "Battery Replacement") {

                alert(
                    "🔋 BATTERY REPAIR\n\n" +
                    "We repair mobile battery problems and help solve battery backup issues."
                );

            } else if (service === "Charging Repair") {

                alert(
                    "🔌 CHARGING REPAIR\n\n" +
                    "We repair charging ports and solve mobile charging problems."
                );

            }

        });

    });


    // ===== Contact Form =====
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !phone || !message) {

                alert("⚠️ Please fill in all fields!");
                return;

            }

            // WhatsApp Number
            const whatsappNumber = "923472328380";

            // WhatsApp Message
            const whatsappMessage =
                "🏢 DG BEST MOBILE REPAIRING CENTER\n" +
                "━━━━━━━━━━━━━━━━━━\n\n" +
                "📩 NEW CUSTOMER REQUEST\n\n" +
                "👤 Customer Name: " + name + "\n" +
                "📱 Phone Number: " + phone + "\n\n" +
                "🔧 Problem Details:\n" +
                message + "\n\n" +
                "━━━━━━━━━━━━━━━━━━\n" +
                "Thank you for contacting us!";

            const whatsappURL =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(whatsappMessage);

            window.open(whatsappURL, "_blank");

        });

    }


    // ===== Back To Top Button =====
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {

                backToTop.style.display = "block";

            } else {

                backToTop.style.display = "none";

            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // ===== About Us Learn More Button =====
    const aboutButton = document.getElementById("aboutBtn");

    if (aboutButton) {

        aboutButton.addEventListener("click", function () {

            alert(
                "🎉 Welcome to DG Best Mobile Repairing Center! 📱🔧\n\n" +
                "✨ Professional Mobile Repair Services!\n" +
                "👨‍🔧 Expert Technicians\n" +
                "⭐ Quality Service\n\n" +
                "Thank You for Visiting Us! ❤️"
            );

        });

    }

});