const academyMenuToggle = document.querySelector(".academy-menu-toggle");
const academyLinks = document.querySelector(".academy-links");

academyMenuToggle.addEventListener("click", function () {

    academyLinks.classList.toggle("active");

    const isOpen = academyLinks.classList.contains("active");

    academyMenuToggle.setAttribute("aria-expanded", isOpen);

});

const academyNavItems = document.querySelectorAll(".academy-links a");

academyNavItems.forEach(function(item) {

    item.addEventListener("click", function() {

        academyLinks.classList.remove("active");

        academyMenuToggle.setAttribute("aria-expanded", "false");

    });

});

// PAGE NAVIGATION TRANSITION

const pageLinks = document.querySelectorAll('a[href]');

pageLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const destination = link.getAttribute("href");

        if (
            destination &&
            !destination.startsWith("#") &&
            !destination.startsWith("mailto:") &&
            !destination.startsWith("tel:") &&
            link.target !== "_blank" &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.shiftKey &&
            !event.altKey
        ) {
            event.preventDefault();

            document.body.classList.add("page-exit");

            setTimeout(function() {
                window.location.href = destination;
            }, 500);
        }

    });

});