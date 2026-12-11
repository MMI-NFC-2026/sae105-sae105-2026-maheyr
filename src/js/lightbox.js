/*
 * Documentation du dialogue natif :
 * https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
 * https://developer.mozilla.org/docs/Web/API/HTMLDialogElement
 */
(function () {
    const declencheurs = document.querySelectorAll(
        ".fiche__figure .lightbox__declencheur, .galerie__liste .lightbox__declencheur"
    );
    const visionneuse = document.querySelector(".lightbox");

    if (!visionneuse || declencheurs.length !== 3) {
        console.error("La visionneuse attend un dialogue et trois photos.");
        return;
    }

    if (typeof visionneuse.showModal !== "function") {
        console.error("Ce navigateur ne prend pas en charge le dialogue HTML natif.");
        return;
    }

    const imageAgrandie = visionneuse.querySelector(".lightbox__image");
    const legendeAgrandie = visionneuse.querySelector(".lightbox__legende");
    const boutonPrecedent = visionneuse.querySelector(".lightbox__bouton--precedent");
    const boutonSuivant = visionneuse.querySelector(".lightbox__bouton--suivant");
    const boutonFermer = visionneuse.querySelector(".lightbox__bouton--fermer");

    if (
        !imageAgrandie
        || !legendeAgrandie
        || !boutonPrecedent
        || !boutonSuivant
        || !boutonFermer
    ) {
        console.error("Un élément nécessaire à la visionneuse est manquant.");
        return;
    }

    for (let i = 0; i < declencheurs.length; i++) {
        if (!declencheurs[i].querySelector("img")) {
            console.error("Une photo de la visionneuse est manquante.");
            return;
        }
    }

    let indexActuel = 0;
    let declencheurOrigine = null;
    let positionDefilement = 0;
    let debordementInitial = "";

    function afficherPhoto(index) {
        indexActuel = (index + declencheurs.length) % declencheurs.length;

        const declencheur = declencheurs[indexActuel];
        const photo = declencheur.querySelector("img");
        imageAgrandie.src = photo.src;
        imageAgrandie.alt = photo.alt;

        const figure = declencheur.closest(".fiche__figure");
        const legende = figure ? figure.querySelector(".fiche__legende") : null;

        if (legende) {
            legendeAgrandie.textContent = legende.textContent.trim();
            legendeAgrandie.hidden = false;
        } else {
            legendeAgrandie.textContent = "";
            legendeAgrandie.hidden = true;
        }
    }

    function ouvrirVisionneuse(index, declencheur) {
        declencheurOrigine = declencheur;
        positionDefilement = window.scrollY;
        debordementInitial = document.body.style.overflow;

        afficherPhoto(index);
        document.body.style.overflow = "hidden";
        visionneuse.showModal();
        boutonFermer.focus();
    }

    for (let i = 0; i < declencheurs.length; i++) {
        declencheurs[i].addEventListener("click", function (event) {
            event.preventDefault();
            ouvrirVisionneuse(i, declencheurs[i]);
        });
    }

    boutonPrecedent.addEventListener("click", function () {
        afficherPhoto(indexActuel - 1);
    });

    boutonSuivant.addEventListener("click", function () {
        afficherPhoto(indexActuel + 1);
    });

    boutonFermer.addEventListener("click", function () {
        visionneuse.close();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && visionneuse.open) {
            event.preventDefault();
            visionneuse.close();
        }
    });

    visionneuse.addEventListener("close", function () {
        document.body.style.overflow = debordementInitial;
        window.scrollTo(0, positionDefilement);

        if (declencheurOrigine) {
            declencheurOrigine.focus();
            declencheurOrigine = null;
        }
    });
})();
