const boutonMenu = document.querySelector(".header__bouton");
const menu = document.querySelector(".header__menu");
const header = boutonMenu ? boutonMenu.closest(".header") : null;
const iconeMenu = boutonMenu ? boutonMenu.querySelector("img") : null;

if (boutonMenu && menu && header && iconeMenu) {
    function definirEtatMenu(menuOuvert) {
        menu.hidden = !menuOuvert;
        header.classList.toggle("header--ouvert", menuOuvert);
        document.body.classList.toggle("menu-ouvert", menuOuvert);
        boutonMenu.setAttribute("aria-expanded", String(menuOuvert));
        boutonMenu.setAttribute(
            "aria-label",
            menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
        );
        iconeMenu.src = menuOuvert
            ? "/medias/icons/fleche.svg"
            : "/medias/icons/fermer.svg";
    }

    boutonMenu.addEventListener("click", function () {
        const menuOuvert = boutonMenu.getAttribute("aria-expanded") === "true";
        definirEtatMenu(!menuOuvert);
    });

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape"
            && boutonMenu.getAttribute("aria-expanded") === "true"
        ) {
            definirEtatMenu(false);
            boutonMenu.focus();
        }
    });

    boutonMenu.hidden = false;
    definirEtatMenu(false);
}
