(function () {

    "use strict";

    function initialiseWebsite() {

        const pages = [

            ["index.html", "Home"],
            ["about.html", "My Story"],
            ["daily-walk.html", "The Daily Walk"],
            ["hot-topics.html", "Hot Topics"],
            ["journal.html", "Dear Diary"],
            ["read-with-me.html", "Read With Me"],
            ["pray-with-me.html", "The Secret Place"],
            ["sunday-teachings.html", "Sunday Teachings"],
            ["testimonies.html", "Testimonies"],
            ["bible-in-practice.html", "Lessons Along the Way"],
            ["poetry.html", "Poetry"],
            ["salvation.html", "Come to Jesus"]

        ];

        const pageNames = new Map(pages);

        const currentPage =
            window.location.pathname.split("/").pop()
            || "index.html";

        const navigation = document.querySelector("nav");

        if (navigation) {

            navigation.id = "main-navigation";

            navigation.replaceChildren();

            pages.forEach(function (page) {

                const link = document.createElement("a");

                link.href = page[0];

                link.textContent = page[1];

                if (page[0] === currentPage) {

                    link.classList.add("active");

                    link.setAttribute("aria-current", "page");

                }

                navigation.appendChild(link);

            });

            const menu = document.createElement("button");

            menu.type = "button";

            menu.className = "mobile-menu";

            menu.textContent = "☰ Explore Becoming Slowly";

            menu.setAttribute("aria-controls", "main-navigation");

            menu.setAttribute("aria-expanded", "false");

            navigation.before(menu);

            menu.addEventListener("click", function () {

                const isOpen =
                    navigation.classList.toggle("menu-open");

                menu.setAttribute(
                    "aria-expanded",
                    String(isOpen)
                );

                menu.textContent = isOpen
                    ? "× Close menu"
                    : "☰ Explore Becoming Slowly";

            });

        }


        // Correct earlier page labels.

        document.querySelectorAll("a[href]").forEach(
            function (link) {

                const href = link.getAttribute("href");

                const text = link.textContent.trim();

                if (
                    href === "pray-with-me.html" &&
                    text.toLowerCase().includes("pray with me")
                ) {

                    link.textContent = text.replace(
                        /pray with me/gi,
                        "The Secret Place"
                    );

                }

                if (
                    href === "bible-in-practice.html" &&
                    text.toLowerCase().includes("faith in practice")
                ) {

                    link.textContent = text.replace(
                        /faith in practice/gi,
                        "Lessons Along the Way"
                    );

                }

            }
        );


        // Update copyright year.

        document.querySelectorAll("footer p").forEach(
            function (paragraph) {

                if (
                    paragraph.textContent.includes(
                        "© 2026 Becoming Slowly"
                    )
                ) {

                    paragraph.textContent =
                        "© " +
                        new Date().getFullYear() +
                        " Becoming Slowly";

                }

            }
        );


        // Back-to-top button.

        const backToTop = document.createElement("button");

        backToTop.type = "button";

        backToTop.className = "back-to-top";

        backToTop.textContent = "↑";

        backToTop.setAttribute(
            "aria-label",
            "Return to top of page"
        );

        backToTop.hidden = true;

        document.body.appendChild(backToTop);

        function updateBackToTop() {

            backToTop.hidden = window.scrollY < 500;

        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "instant" : "smooth"
            });

        });


        // Shared mobile styling.

        const styles = document.createElement("style");

        styles.textContent = `

            .mobile-menu {
                display: none;
                width: 100%;
                padding: 18px;
                background: #fffaf6;
                color: #49363c;
                border: none;
                border-bottom: 1px solid #b69758;
                font-family: Georgia, serif;
                font-size: 15px;
                cursor: pointer;
            }

            .back-to-top {
                position: fixed;
                bottom: 25px;
                right: 20px;
                width: 45px;
                height: 45px;
                border-radius: 50%;
                background: #a34f70;
                color: white;
                border: 1px solid #b69758;
                font-size: 22px;
                cursor: pointer;
                z-index: 100;
                box-shadow: 0 4px 15px
                    rgba(73,54,60,0.15);
            }

            .back-to-top[hidden] {
                display: none;
            }

            @media(max-width: 700px) {

                .mobile-menu {
                    display: block;
                }

                #main-navigation {
                    display: none;
                    flex-direction: column;
                    text-align: center;
                    gap: 5px;
                    padding: 15px 25px;
                }

                #main-navigation.menu-open {
                    display: flex;
                }

                #main-navigation a {
                    padding: 12px;
                    font-size: 15px;
                }

            }

            @media(prefers-reduced-motion: reduce) {

                html {
                    scroll-behavior: auto;
                }

            }

        `;

        document.head.appendChild(styles);

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseWebsite
        );

    } else {

        initialiseWebsite();

    }

})();
