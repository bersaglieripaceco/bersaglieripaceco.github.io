
document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // GOATCOUNTER
    // ==========================================

    const goatScript = document.createElement("script");

    goatScript.setAttribute(
        "data-goatcounter",
        "https://bersaglieripaceco.goatcounter.com/count"
    );

    goatScript.async = true;
    goatScript.src = "https://gc.zgo.at/count.js";

    document.head.appendChild(goatScript);


    // ==========================================
    // SHINYSTAT
    // ==========================================

    function caricaShinyStat() {

        const contenitore =
            document.getElementById("shinystat-container");

        if (
            !contenitore ||
            document.getElementById("shinystat-script")
        ) {
            return;
        }

        const shinyScript = document.createElement("script");

        shinyScript.id = "shinystat-script";

        shinyScript.src =
            "https://codice.shinystat.com/cgi-bin/getcod.cgi?USER=SS-56721945-e05b5";

        shinyScript.async = true;

        contenitore.appendChild(shinyScript);
    }


    // ==========================================
    // MENU COMUNE E MENU HAMBURGER
    // ==========================================

    const contenitoreMenu =
        document.getElementById("menu-comune");

    if (contenitoreMenu) {

        fetch("/menu.html")

            .then(response => {

                if (!response.ok) {
                    throw new Error("Errore nel caricamento del menu");
                }

                return response.text();
            })

            .then(menu => {

                contenitoreMenu.innerHTML = menu;

                const navigazione =
                    contenitoreMenu.querySelector("#menu");

                if (!navigazione) return;

                const elenco =
                    navigazione.querySelector(":scope > ul");

                if (!elenco) return;


                // PULSANTE HAMBURGER

                const pulsanteMenu =
                    document.createElement("button");

                pulsanteMenu.type = "button";
                pulsanteMenu.id = "menu-toggle";
                pulsanteMenu.className = "menu-hamburger";
                pulsanteMenu.innerHTML = "☰ Menu";

                pulsanteMenu.setAttribute(
                    "aria-expanded",
                    "false"
                );

                pulsanteMenu.setAttribute(
                    "aria-label",
                    "Apri o chiudi il menu"
                );

                navigazione.insertBefore(
                    pulsanteMenu,
                    elenco
                );


                // APERTURA E CHIUSURA MENU PRINCIPALE

                pulsanteMenu.addEventListener("click", function () {

                    const aperto =
                        navigazione.classList.toggle("menu-aperto");

                    pulsanteMenu.setAttribute(
                        "aria-expanded",
                        aperto ? "true" : "false"
                    );

                    pulsanteMenu.innerHTML =
                        aperto ? "✕ Chiudi" : "☰ Menu";
                });


                // PULSANTI PER TUTTI I SOTTOMENU

                const vociConSottomenu =
                    navigazione.querySelectorAll("li");

                vociConSottomenu.forEach(function (voce, indice) {

                    const sottoMenu =
                        Array.from(voce.children).find(
                            elemento => elemento.tagName === "UL"
                        );

                    if (!sottoMenu) return;

                    const collegamento =
                        Array.from(voce.children).find(
                            elemento => elemento.tagName === "A"
                        );

                    if (!collegamento) return;

                    const pulsante =
                        document.createElement("button");

                    pulsante.type = "button";
                    pulsante.className = "menu-toggle-sottomenu";
                    pulsante.innerHTML = "▾";

                    pulsante.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                    pulsante.setAttribute(
                        "aria-label",
                        "Apri il sottomenu"
                    );

                    pulsante.setAttribute(
                        "aria-controls",
                        "sottomenu-" + indice
                    );

                    sottoMenu.id = "sottomenu-" + indice;

                    collegamento.insertAdjacentElement(
                        "afterend",
                        pulsante
                    );

                    pulsante.addEventListener(
                        "click",
                        function (event) {

                            event.preventDefault();
                            event.stopPropagation();

                            const aperto =
                                voce.classList.toggle(
                                    "sottomenu-aperto"
                                );

                            pulsante.setAttribute(
                                "aria-expanded",
                                aperto ? "true" : "false"
                            );

                            pulsante.innerHTML =
                                aperto ? "▴" : "▾";
                        }
                    );

                });


                // CHIUSURA MENU DOPO AVER SCELTO UNA PAGINA

                navigazione.querySelectorAll("a").forEach(
                    function (collegamento) {

                        collegamento.addEventListener(
                            "click",
                            function () {

                                if (
                                    window.matchMedia(
                                        "(max-width: 600px)"
                                    ).matches
                                ) {

                                    navigazione.classList.remove(
                                        "menu-aperto"
                                    );

                                    pulsanteMenu.setAttribute(
                                        "aria-expanded",
                                        "false"
                                    );

                                    pulsanteMenu.innerHTML =
                                        "☰ Menu";
                                }
                            }
                        );
                    }
                );

            })

            .catch(error => console.error(error));
    }


    // ==========================================
    // COLONNE LATERALI COMUNI
    // ==========================================

    const areaContenuto =
        document.getElementById("contenuto");

    const centrale =
        document.getElementById("centrale");

    if (areaContenuto && centrale) {

        fetch("/colonne.html")

            .then(response => {

                if (!response.ok) {
                    throw new Error("Errore nel caricamento delle colonne");
                }

                return response.text();
            })

            .then(html => {

                const contenitoreTemporaneo =
                    document.createElement("div");

                contenitoreTemporaneo.innerHTML = html;

                const sinistra =
                    contenitoreTemporaneo.querySelector("#sinistra");

                const destra =
                    contenitoreTemporaneo.querySelector("#destra");


                // COLONNA SINISTRA

                if (
                    sinistra &&
                    !areaContenuto.querySelector("#sinistra")
                ) {
                    areaContenuto.insertBefore(
                        sinistra,
                        centrale
                    );
                }


                // COLONNA DESTRA

                if (
                    destra &&
                    !areaContenuto.querySelector("#destra")
                ) {
                    centrale.insertAdjacentElement(
                        "afterend",
                        destra
                    );
                }

                aggiornaDataOra();

                // SHINYSTAT DOPO IL CARICAMENTO DELLE COLONNE

                caricaShinyStat();

            })

            .catch(error => console.error(error));
    }


    // ==========================================
    // PIE' DI PAGINA COMUNE
    // ==========================================

    const contenitoreContenuto =
        document.getElementById("contenuto");

    if (
        contenitoreContenuto &&
        !document.getElementById("footer-comune")
    ) {

        fetch("/footer.html")

            .then(response => {

                if (!response.ok) {
                    throw new Error(
                        "Errore nel caricamento del piè di pagina"
                    );
                }

                return response.text();
            })

            .then(footer => {

                contenitoreContenuto.insertAdjacentHTML(
                    "afterend",
                    footer
                );

            })

            .catch(error => console.error(error));
    }


    // ==========================================
    // DATA E ORA
    // ==========================================

    function aggiornaDataOra() {

        const elemento =
            document.getElementById("data-ora");

        if (!elemento) return;

        const adesso = new Date();

        const data = adesso.toLocaleDateString(
            "it-IT",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

        const ora = adesso.toLocaleTimeString(
            "it-IT",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );

        elemento.innerHTML =
            data.charAt(0).toUpperCase() +
            data.slice(1) +
            "<br>Ore " + ora;
    }


    aggiornaDataOra();

    setInterval(aggiornaDataOra, 1000);

});
