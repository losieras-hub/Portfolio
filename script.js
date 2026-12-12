

document.addEventListener("DOMContentLoaded", function() {

    const themeButton = document.getElementById("theme-toggle");

    // Dark Mode
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    if (themeButton) {
        themeButton.textContent = document.body.classList.contains("dark-mode")
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";

        themeButton.addEventListener("click", function() {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("theme", "dark");
                themeButton.textContent = "☀️ Light Mode";
            } else {
                localStorage.setItem("theme", "light");
                themeButton.textContent = "🌙 Dark Mode";
            }
        });
    }

    // Scroll Reveal Animations
    if (typeof ScrollReveal !== "undefined") {

        const reveal = ScrollReveal({
            distance: "40px",
            duration: 1000,
            delay: 200,
            origin: "bottom",
            reset: false
        });

        reveal.reveal("main section", {
            interval: 200
        });

        reveal.reveal("main article", {
            interval: 200
        });

        reveal.reveal("h1", {
            distance: "30px",
            duration: 800,
            origin: "top"
        });

        reveal.reveal("header img", {
            distance: "30px",
            duration: 800,
            origin: "top"
        });

    }

});