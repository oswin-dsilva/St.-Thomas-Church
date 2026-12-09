
/*=====================================================================
    ST. THOMAS CHURCH, SANDOR
    COMPLETE MAIN JAVASCRIPT
======================================================================*/


/*=====================================================================
    1. DOM READY
======================================================================*/

document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector(".header");
    const navbar = document.querySelector(".navbar");
    const menuBtn = document.querySelector(".menu-btn");

    const hero = document.querySelector(".hero");
    const heroImage = document.querySelector(".hero-image");
    const schedule = document.querySelector(".schedule");

    const preloader = document.querySelector(".preloader");


    /*=================================================================
        2. MOBILE MENU
    =================================================================*/

    function closeMobileMenu() {

        document.body.classList.remove("menu-open");

        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuBtn) {

            menuBtn.classList.remove("open");

            menuBtn.setAttribute(
                "aria-expanded",
                "false"
            );

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        }

    }


    function openMobileMenu() {

        document.body.classList.add("menu-open");

        if (navbar) {
            navbar.classList.add("active");
        }

        if (menuBtn) {

            menuBtn.classList.add("open");

            menuBtn.setAttribute(
                "aria-expanded",
                "true"
            );

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

            }

        }

    }


    // Always start with the menu closed.

    closeMobileMenu();


    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", function () {

            const isOpen =
                document.body.classList.contains("menu-open");

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }

        });

    }


    // Close menu after clicking a navigation link.

    if (navbar) {

        navbar.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMobileMenu();

            });

        });

    }


    // Close menu when clicking outside it.

    document.addEventListener("click", function (event) {

        if (!navbar || !menuBtn) {
            return;
        }

        const clickedInsideMenu =
            navbar.contains(event.target);

        const clickedMenuButton =
            menuBtn.contains(event.target);

        if (
            !clickedInsideMenu &&
            !clickedMenuButton &&
            document.body.classList.contains("menu-open")
        ) {

            closeMobileMenu();

        }

    });


    /*=================================================================
        3. HEADER SCROLL BEHAVIOUR
    =================================================================*/

    function handleHeaderScroll() {

        if (!header || !hero) {
            return;
        }

        const heroBottom =
            hero.offsetTop + hero.offsetHeight;

        // Header scroll state.

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }


        // Hide desktop navigation after leaving the homepage.

        if (window.scrollY >= heroBottom - 80) {

            header.classList.add("nav-hidden");

        } else {

            header.classList.remove("nav-hidden");

        }

    }


    /*=================================================================
        4. HERO IMAGE TRANSITION
    =================================================================*/

    function handleHeroTransition() {

        if (!hero || !schedule) {
            return;
        }

        const scrollPosition = window.scrollY;

        const heroHeight = hero.offsetHeight;

        const transitionStart =
            heroHeight * 0.55;

        const transitionDistance =
            heroHeight * 0.45;

        let progress =
            (scrollPosition - transitionStart) /
            transitionDistance;

        progress = Math.max(
            0,
            Math.min(1, progress)
        );


        // Gradually zoom the Hero GIF.

        if (heroImage) {

            const zoom = 1 + (progress * 0.07);

            heroImage.style.transform =
                `scale(${zoom})`;

        }


        // Desktop Mass Timings background transition.
        // Mobile background remains controlled by CSS.

        if (window.innerWidth > 900) {

            const backgroundPosition =
                50 - (progress * 3);

            schedule.style.backgroundPosition =
                `center ${backgroundPosition}%`;

        }

    }


    /*=================================================================
        5. ACTIVE NAVIGATION
    =================================================================*/

    const sections = document.querySelectorAll("section[id]");

    const navigationLinks =
        document.querySelectorAll(".navbar a");


    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop =
                section.offsetTop - 150;

            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navigationLinks.forEach(function (link) {

            link.classList.remove("current");

            const href = link.getAttribute("href");

            if (href === "#" + currentSection) {

                link.classList.add("current");

            }

        });

    }


    /*=================================================================
        6. COMBINED SCROLL HANDLER
    =================================================================*/

    function handleScroll() {

        handleHeaderScroll();

        handleHeroTransition();

        updateActiveNavigation();

    }


    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    handleScroll();


    /*=================================================================
        7. SMOOTH ANCHOR SCROLLING
    =================================================================*/

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId =
                this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            closeMobileMenu();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });


    /*=================================================================
        8. PRELOADER
    =================================================================*/

    window.addEventListener("load", function () {

        if (preloader) {

            preloader.classList.add("loaded");

        }

    });


    /*=================================================================
        9. RESIZE HANDLING
    =================================================================*/

    window.addEventListener("resize", function () {

        handleHeaderScroll();

        handleHeroTransition();

        updateActiveNavigation();


        // Close mobile menu when returning to desktop.

        if (window.innerWidth > 900) {

            closeMobileMenu();

        }

    });


    /*=================================================================
        10. PAGE RESTORE
    =================================================================*/

    window.addEventListener("pageshow", function () {

        closeMobileMenu();

        handleScroll();

    });

});


/*=====================================================================
    11. ONE-SECTION-AT-A-TIME DESKTOP SCROLL

    Desktop mouse/trackpad only.
    Mobile touch scrolling is not intercepted.
======================================================================*/

document.addEventListener("DOMContentLoaded", function () {


    /*-----------------------------------------------------------------
        PAGE SECTIONS
    -----------------------------------------------------------------*/

    const pageSections = [

        document.querySelector(".hero"),

        document.querySelector(".schedule"),

        document.querySelector(".about"),

        document.querySelector(".gallery"),

        document.querySelector(".reviews"),

        document.querySelector(".suvarta"),

        document.querySelector(".contact"),

        document.querySelector(".footer")

    ].filter(Boolean);


    if (!pageSections.length) {
        return;
    }


    let currentSection = 0;

    let isScrolling = false;


    /*-----------------------------------------------------------------
        FIND CURRENT SECTION
    -----------------------------------------------------------------*/

    function updateCurrentSection() {

        const position =
            window.scrollY + (window.innerHeight * 0.5);

        pageSections.forEach(function (section, index) {

            const top = section.offsetTop;

            const bottom =
                top + section.offsetHeight;

            if (
                position >= top &&
                position < bottom
            ) {

                currentSection = index;

            }

        });

    }


    /*-----------------------------------------------------------------
        MOVE TO SECTION
    -----------------------------------------------------------------*/

    function goToSection(index) {

        if (
            index < 0 ||
            index >= pageSections.length
        ) {

            return;

        }

        if (
            isScrolling ||
            index === currentSection
        ) {

            return;

        }

        currentSection = index;

        isScrolling = true;


        pageSections[currentSection].scrollIntoView({

            behavior: "smooth",

            block: "start"

        });


        setTimeout(function () {

            isScrolling = false;

            updateCurrentSection();

        }, 1000);

    }


    /*-----------------------------------------------------------------
        DESKTOP WHEEL SCROLL
    -----------------------------------------------------------------*/

    window.addEventListener(
        "wheel",
        function (event) {

            const desktopPointer =
                window.matchMedia(
                    "(hover: hover) and (pointer: fine)"
                ).matches;


            // Do not interfere with mobile/touch devices.

            if (!desktopPointer) {
                return;
            }


            if (Math.abs(event.deltaY) < 20) {
                return;
            }


            if (isScrolling) {

                event.preventDefault();

                return;

            }


            updateCurrentSection();

            const nextIndex =
                event.deltaY > 0
                    ? currentSection + 1
                    : currentSection - 1;


            /*
                At the beginning or end of the page,
                allow normal browser scrolling.

                This also ensures that the footer
                remains accessible.
            */

            if (
                nextIndex < 0 ||
                nextIndex >= pageSections.length
            ) {

                return;

            }


            event.preventDefault();

            goToSection(nextIndex);

        },
        {
            passive: false
        }
    );


    /*-----------------------------------------------------------------
        NORMAL SCROLL SYNCHRONIZATION
    -----------------------------------------------------------------*/

    window.addEventListener(
        "scroll",
        function () {

            if (!isScrolling) {

                updateCurrentSection();

            }

        },
        {
            passive: true
        }
    );


    /*-----------------------------------------------------------------
        RESIZE
    -----------------------------------------------------------------*/

    window.addEventListener("resize", function () {

        updateCurrentSection();

    });


    updateCurrentSection();

});
