document.addEventListener("DOMContentLoaded", () => {
    // Objet associant chaque fichier image à son texte descriptif
    const descriptions = {
        "Image/droit.jpg": "La Faculté de Droit, des Sciences Économiques et de Gestion propose des formations d'excellence en droit, économie et management sur les campus de Lorient et Vannes.",
        "Image/iut vannes.jpg": "L'IUT de Vannes forme des techniciens supérieurs et des cadres intermédiaires dans les secteurs du commerce, de la gestion, de l'informatique et de la statistique.",
        "Image/sciences.jpg": "La Faculté des Sciences et Sciences de l'Ingénieur offre des parcours innovants en biologie, informatique, mathématiques, physique et ingénierie.",
        "Image/ensibs_lorient.jpg": "L'ENSIBS est l'école d'ingénieurs de l'UBS, spécialisée en cyberdéfense, mécatronique, génie industriel et informatique.",
        "Image/lettres.jpg": "La Faculté des Lettres, Langues, Sciences Humaines et Sociales propose des cursus en langues étrangères, histoire, géographie et action sociale.",
        "Image/pontivy.jpg": "Le site de Pontivy accueille des formations spécialisées en génie chimique, génie des procédés et agroalimentaire.",
        "Image/iae.jpeg": "L'IAE Bretagne Sud propose une offre de formation diversifiée, allant de la 1ère année de Licence au Doctorat, en adéquation avec les besoins des entreprises, pour préparer les managers de demain."
    };

    // Sélection de la zone de texte
    const zone = document.getElementById("description-text");

    // Ajout d'un écouteur d'événement sur tout le document
    document.addEventListener("click", (e) => {
        // On vérifie si l'élément cliqué est une image (balise <img>)
        if (e.target.tagName === "IMG") {
            // Récupération de l'attribut src de l'image
            const nom = e.target.getAttribute("src");
            
            // Mise à jour de la zone de description
            // Si le nom existe dans l'objet, on affiche le texte, sinon le message par défaut
            if (descriptions[nom]) {
                zone.textContent = descriptions[nom];
            } else {
                zone.textContent = "Aucune description disponible.";
            }
        }
    });
});
