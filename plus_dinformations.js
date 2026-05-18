function showAddress() {
    const banner = document.getElementById("address-banner");
    const msg = document.getElementById("info-contact-msg");
    
    if (banner) banner.style.display = "block";
    if (msg) msg.style.display = "none";
    
    // Also trigger the text change if the function exists
    AffichageTexte();
}

// Check for the button and add event listener if it doesn't already have one in HTML
// But since we use onclick in HTML, we can just ensure AffichageTexte works.
// Let's keep the logic simple.

// Handling date button
const btnDate = document.getElementById("btn-date");
if (btnDate) {
    btnDate.addEventListener("click", function () {
        const display = document.getElementById("date-display");
        if (display) {
            display.textContent = new Date().toLocaleString("fr-FR", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });
        }
    });
}

// The address will now only appear when the button is clicked.
function AffichageTexte() {
    const el = document.getElementById("xxx");
    el.innerHTML = "Adresse : 17 Bd Flandres Dunkerque 1940, 56100 Lorient";
    
    // On ajoute la classe pour le fond bleu et on s'assure qu'il soit affiché
    el.className = "info-address-banner";
    el.style.display = "block";
}