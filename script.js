const bouton = document.getElementById("btn-suggestion");
const zoneTexte = document.getElementById("affichage-plat-jour");
let indexActuel = 0;

const platsDuJour = [
    "Couscous Royal à l'agneau - 18 €",
    "Filet de dorade grillé et légumes - 17 €",
    "Lasagnes bolognaises maison - 15 €",
    "Pavé de saumon sauce citronnée - 19 €"
];

function afficherPlatSuivant() {
    let platChoisi = platsDuJour[indexActuel];
    zoneTexte.textContent = "Suggestion du chef : " + platChoisi;
    zoneTexte.style.fontWeight = "bold";
    zoneTexte.style.color = "#8b2635";

    indexActuel = (indexActuel + 1) % platsDuJour.length;
}

bouton.addEventListener("click", afficherPlatSuivant);