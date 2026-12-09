
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
const getStarted = document.querySelector(".nav-button");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const currentId = entry.target.id;

            // Remove active class from all navigation links
            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            // Highlight the current navigation link
            const activeLink = document.querySelector(
                `.nav-links a[href="#${currentId}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

            // Highlight Get Started when Contact is visible
            if (getStarted) {
                getStarted.classList.toggle(
                    "active",
                    currentId === "contact"
                );
            }
        }

    });

}, {
    rootMargin: "-25% 0px -60% 0px"
});

sections.forEach((section) => {
    observer.observe(section);
});
