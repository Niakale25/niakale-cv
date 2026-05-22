// Navigation simple
const btnToCv = document.getElementById("btnToCv");
if (btnToCv) {
    btnToCv.addEventListener("click", () => window.location.href = "cv.html");
}

const btnToIndex = document.getElementById("btnToIndex");
if (btnToIndex) {
    btnToIndex.addEventListener("click", () => window.location.href = "index.html");
}

// Changement de couleur dynamique
const colorInput = document.getElementById("color");
if (colorInput) {
    colorInput.addEventListener("input", (e) => {
        // Mise à jour de la variable CSS --main-color
        document.documentElement.style.setProperty('--main-color', e.target.value);
    });
}

// Téléchargement PDF optimisé (1 page, haute qualité)
const btnTelecharger = document.getElementById("btnTelecharger");
if (btnTelecharger) {
    btnTelecharger.addEventListener("click", function () {
        const element = document.getElementById("cv");

        const options = {
            margin: 0,
            filename: 'CV_Niakalé_Diakité.pdf',
            image: { 
                type: 'jpeg', 
                quality: 1 // Qualité maximale pour des couleurs nettes
            }, 
            html2canvas: { 
                scale: 3, // Échelle augmentée pour éviter l'effet flou
                useCORS: true,
                scrollY: 0
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait' 
            }
        };

        html2pdf().set(options).from(element).save();
    });
}

// Le code d'animation pour l'index (si tu l'utilises)
function animateTextByLetter(id) {
    const textEl = document.getElementById(id);
    if(!textEl) return;
    
    const text = textEl.textContent.trim();
    textEl.innerHTML = "";
    const words = text.split(" ");

    words.forEach((word, wordIndex) => {
        const wordSpan = document.createElement("span");
        wordSpan.style.display = "inline-block";
        wordSpan.style.marginRight = "5px";

        [...word].forEach((letter, letterIndex) => {
            const letterSpan = document.createElement("span");
            letterSpan.classList.add("letter");
            const totalIndex = wordIndex * 5 + letterIndex;
            letterSpan.style.animationDelay = `${totalIndex * 0.05}s`;
            letterSpan.textContent = letter;
            wordSpan.appendChild(letterSpan);
        });

        textEl.appendChild(wordSpan);
    });
}

window.addEventListener("DOMContentLoaded", () => {
    // Si on est sur l'index, lancer l'animation
    if(document.getElementById("animatedText")) {
        animateTextByLetter("animatedText");
        animateTextByLetter("animateText");
    }
});