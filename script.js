/* ==========================================================================
   script.js — JavaScript & jQuery Interactive Features
   Web Technology Lab Assignment 1
   ========================================================================== */

/* --------------------------------------------------------------------------
   PART 1: VANILLA JAVASCRIPT (Runs when HTML document finishes loading)
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {

    // 1. Display the current year automatically in the footer
    const yearElement = document.getElementById("currentYear");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 2. Highlight the active navigation link based on the current page URL
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navAnchors = document.querySelectorAll(".nav-links a");

    navAnchors.forEach(function (link) {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // 3. Dynamic time-based welcome greeting on the Home page
    const greetingText = document.getElementById("dynamicGreeting");
    if (greetingText) {
        const currentHour = new Date().getHours();
        let message = "Welcome to My Portfolio";

        if (currentHour < 12) {
            message = "Good Morning! Welcome to My Portfolio";
        } else if (currentHour < 17) {
            message = "Good Afternoon! Welcome to My Portfolio";
        } else {
            message = "Good Evening! Welcome to My Portfolio";
        }

        greetingText.textContent = message;
    }

    // 4. Add subtle shadow to the sticky navbar when scrolling down
    const header = document.querySelector(".site-header");
    window.addEventListener("scroll", function () {
        if (!header) return;
        if (window.scrollY > 15) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 5. Print / Save as PDF buttons (Resume and Bio-data pages)
    const printButtons = document.querySelectorAll(".js-print-btn");
    printButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            window.print();
        });
    });

    // 6. Copy-to-Clipboard buttons on the Contact page
    const copyButtons = document.querySelectorAll(".js-copy-btn");
    copyButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const textToCopy = button.getAttribute("data-copy");
            const label = button.getAttribute("data-label") || "Value";

            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(textToCopy).then(function () {
                    showToast(label + " copied to clipboard!");
                }).catch(function () {
                    fallbackCopy(textToCopy, label);
                });
            } else {
                fallbackCopy(textToCopy, label);
            }
        });
    });

    // Fallback copy method for local file:// URLs or older browsers
    function fallbackCopy(text, label) {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
            document.execCommand("copy");
            showToast(label + " copied to clipboard!");
        } catch (err) {
            showToast("Copy failed. Please copy manually.");
        }
        document.body.removeChild(tempInput);
    }

    // Helper function to show a temporary toast notification
    function showToast(message) {
        const toast = document.getElementById("toastMsg");
        if (!toast) return;

        toast.textContent = message;
        if (window.jQuery) {
            window.jQuery(toast).stop(true, true).fadeIn(200).delay(2200).fadeOut(300);
        } else {
            toast.style.display = "block";
            setTimeout(function () {
                toast.style.display = "none";
            }, 2400);
        }
    }

    // Fallbacks if jQuery CDN is unavailable offline
    if (typeof window.jQuery === "undefined") {
        const menuToggle = document.getElementById("menuToggle");
        const navMenu = document.getElementById("navMenu");
        if (menuToggle && navMenu) {
            menuToggle.addEventListener("click", function () {
                menuToggle.classList.toggle("open");
                navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
            });
        }

        // Set skill bar widths directly when offline
        document.querySelectorAll(".skill-fill").forEach(function (bar) {
            const target = bar.getAttribute("data-percent");
            if (target) {
                bar.style.width = target;
            }
        });
    }
});

/* --------------------------------------------------------------------------
   PART 2: JQUERY FEATURES & ANIMATIONS
   Safely checks if jQuery loaded successfully from the CDN.
   -------------------------------------------------------------------------- */
if (typeof window.jQuery !== "undefined") {
    $(document).ready(function () {

        // 1. Mobile Navigation Menu Toggle using jQuery slideToggle()
        $("#menuToggle").on("click", function () {
            const isExpanded = $(this).attr("aria-expanded") === "true";
            $(this).attr("aria-expanded", !isExpanded);
            $(this).toggleClass("open");
            $("#navMenu").stop(true, true).slideToggle(260);
        });

        // Automatically reset inline menu style when resizing back to desktop
        $(window).on("resize", function () {
            if ($(window).width() > 720) {
                $("#navMenu").removeAttr("style");
                $("#menuToggle").removeClass("open").attr("aria-expanded", "false");
            }
        });

        // 2. Smooth Hero Entrance Animation on Home page
        $(".hero-text").hide().fadeIn(750);
        $(".photo-frame").hide().fadeIn(950);

        // 3. Interactive Welcome Note Toggle on Home page
        $("#welcomeNoteBtn").on("click", function () {
            const $box = $("#welcomeNoteBox");
            const $btn = $(this);

            $box.stop(true, true).slideToggle(320, function () {
                if ($box.is(":visible")) {
                    $btn.text("Hide Welcome Note");
                } else {
                    $btn.text("Click for a Quick Welcome Note");
                }
            });
        });

        // 4. Smooth Scrolling for In-Page Anchor Links (e.g., Resume jump menu)
        $('a[href^="#"]').on("click", function (event) {
            const targetId = $(this).attr("href");
            if (targetId.length > 1 && $(targetId).length) {
                event.preventDefault();
                $("html, body").animate(
                    {
                        scrollTop: $(targetId).offset().top - 88
                    },
                    600
                );
            }
        });

        // 5. Floating "Back to Top" Button (fadeIn / fadeOut + smooth scroll)
        const $backToTop = $("#backToTop");
        let isBackToTopVisible = false;
        $(window).on("scroll", function () {
            const shouldShow = $(this).scrollTop() > 260;
            if (shouldShow && !isBackToTopVisible) {
                isBackToTopVisible = true;
                $backToTop.stop(true, true).css("display", "flex").hide().fadeIn(220);
            } else if (!shouldShow && isBackToTopVisible) {
                isBackToTopVisible = false;
                $backToTop.stop(true, true).fadeOut(220);
            }
        });

        $backToTop.on("click", function () {
            $("html, body").animate({ scrollTop: 0 }, 550);
        });

        // 6. Animate Technical Skill Progress Bars on the Resume page
        $(".skill-fill").each(function () {
            const targetPercent = $(this).attr("data-percent");
            $(this).animate({ width: targetPercent }, 950);
        });

        // Helper to keep the "Expand/Collapse All Projects" button label accurate
        function updateToggleAllLabel() {
            const anyHidden = $(".project-details").filter(":hidden").length > 0;
            $("#toggleAllProjects").text(anyHidden ? "Expand All Projects" : "Collapse All Projects");
        }

        // 7. Collapsible Project Details on the Resume page
        $(".project-toggle").on("click", function () {
            const $btn = $(this);
            const $details = $btn.closest(".project-card").find(".project-details");

            $details.stop(true, true).slideToggle(280, function () {
                $btn.text($details.is(":visible") ? "Hide Details" : "View Details");
                updateToggleAllLabel();
            });
        });

        // Expand or Collapse all project details together
        $("#toggleAllProjects").on("click", function () {
            const $allDetails = $(".project-details");
            const anyHidden = $allDetails.filter(":hidden").length > 0;

            if (anyHidden) {
                $allDetails.stop(true, true).slideDown(280);
                $(".project-toggle").text("Hide Details");
                $(this).text("Collapse All Projects");
            } else {
                $allDetails.stop(true, true).slideUp(280);
                $(".project-toggle").text("View Details");
                $(this).text("Expand All Projects");
            }
        });

        // 8. Interactive Contact Form Validation & Animated Feedback
        $("#contactForm").on("submit", function (event) {
            event.preventDefault(); // Prevents page reload (client-side demo form)

            const name = $.trim($("#senderName").val());
            const email = $.trim($("#senderEmail").val());
            const subject = $.trim($("#senderSubject").val());
            const message = $.trim($("#senderMessage").val());
            const $feedback = $("#formFeedback");

            // Basic email format pattern
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !subject || !message) {
                $feedback
                    .removeClass("success")
                    .addClass("error")
                    .html("<strong>Please fill in all fields</strong> before sending your message.")
                    .hide()
                    .slideDown(260);
                return;
            }

            if (!emailPattern.test(email)) {
                $feedback
                    .removeClass("success")
                    .addClass("error")
                    .html("<strong>Invalid email address.</strong> Please enter a valid email (example: name@example.com).")
                    .hide()
                    .slideDown(260);
                return;
            }

            // Show friendly confirmation message with jQuery slideDown animation
            $feedback
                .removeClass("error")
                .addClass("success")
                .html(
                    "<strong>Thank you, " +
                        $("<div>").text(name).html() +
                        "!</strong> Your message has been validated and recorded in this demo form. For real contact, please email nikhita3005@gmail.com directly."
                )
                .hide()
                .slideDown(300);

            // Reset the form inputs after successful demo submission
            this.reset();
        });
    });
}
