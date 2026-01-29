// Funzione per cambiare il titolo H1
function cambiaTitolo() {
    const h1 = document.querySelector("h1");
    h1.innerText = "Benvenuto nel Premium Store!";
    console.log("Log: Titolo cambiato in 'Benvenuto nel Premium Store!'");
}

// Funzione per cambiare lo sfondo della pagina
function cambiaBackground() {
    const body = document.body;
    // Alterna tra grigio chiaro e un azzurro tenue
    const isGray = body.style.backgroundColor === "rgb(244, 247, 246)";
    body.style.backgroundColor = isGray ? "#d1d8e0" : "#f4f7f6";
    console.log("Log: Colore di sfondo aggiornato a " + body.style.backgroundColor);
}

// Funzione per cambiare l'indirizzo nel footer
function cambiaIndirizzo() {
    const footer = document.getElementById("footer-text");
    footer.innerText = "Tech Store - Piazza del Duomo 1, Milano (MI)";
    console.log("Log: Indirizzo footer modificato con successo.");
}

// Funzione per aggiungere/rimuovere lo stile ai link
function aggiungiClasseAmazon() {
    const links = document.querySelectorAll(".amazon-btn");
    links.forEach(link => {
        link.classList.toggle("highlight-link");
    });
    console.log("Log: Classe 'highlight-link' applicata/rimossa a tutti i link.");
}

// Funzione per mostrare o nascondere le immagini
function toggleImmagini() {
    const immagini = document.querySelectorAll(".item-img");
    immagini.forEach(img => {
        img.classList.toggle("hidden");
    });
    const stato = immagini[0].classList.contains("hidden") ? "Nascoste" : "Visibili";
    console.log("Log: Visibilità immagini cambiata in: " + stato);
}

// Funzione per cambiare il colore dei prezzi in modo casuale
function cambiaColorePrezzi() {
    const prezzi = document.querySelectorAll(".prezzo");
    prezzi.forEach(prezzo => {
        const randomColor = "#" + Math.floor(Math.random()*16777215).toString(16);
        prezzo.style.color = randomColor;
    });
    console.log("Log: Generati nuovi colori casuali per i prezzi.");
}

// Console log iniziale per confermare il caricamento del file CSS e JS
console.log("Sistema Pronto: Layout a card caricato. Hover attivo sulle product-card.");