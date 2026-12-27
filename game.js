// ================== AMÉLIORATIONS ==================
// Chaque amélioration = un objet (comme un tableau de structs en C)
const AMELIORATIONS = [
    {
        id: "prompt", nom: "Prompt structuré", prix: 15, robot: "🤖",
        desc: "Contexte + objectif + format : clic ×2",
        effet: () => { etat.gainParClic = 2; }
    },
    {
        id: "biblio", nom: "Bibliothèque de prompts", prix: 40, robot: "🤖",
        desc: "Clic ×3, le robot chauffe 30 % moins",
        effet: () => { etat.gainParClic = 3; etat.multChaleur = 0.7; }
    },
    {
        id: "formation", nom: "Formation de l'équipe", prix: 100, robot: "🦾",
        desc: "Toute l'équipe utilise l'IA : +2 h/s",
        effet: () => { etat.gainParSeconde += 2; etat.formation = true; }
    },
    {
        id: "devis", nom: "Automatisation des devis", prix: 250, robot: "🦾",
        desc: "Les devis se préparent tout seuls : +6 h/s",
        effet: () => { etat.gainParSeconde += 6; etat.autoDevis = true; }
    },
    {
        id: "mails", nom: "Automatisation mails & relances", prix: 500, robot: "🚀",
        desc: "Tri des mails et relances : +12 h/s",
        effet: () => { etat.gainParSeconde += 12; }
    },
    {
        id: "agent", nom: "Agent IA + validation humaine", prix: 900, robot: "🧠",
        desc: "+25 h/s, et un humain valide : plus d'erreurs graves",
        effet: () => { etat.gainParSeconde += 25; etat.validationHumaine = true; }
    }
];


// ================== RÉGLAGES ==================
const DUREE_PARTIE = 120;        // secondes (2 min = 12 mois)
const CHALEUR_PAR_CLIC = 8;
const REFROIDISSEMENT = 15;      // chaleur perdue par seconde
const DUREE_SURCHAUFFE = 3;      // secondes de blocage

// ================== ÉTAT DU JEU ==================
// Comme une struct en C : tout ce qui décrit la partie en cours
let etat = {};

function nouvellePartie() {
    etat = {
        temps: 0,          // secondes écoulées
        heures: 0,         // monnaie + score
        confiance: 100,    // 0 = partie perdue
        chaleur: 0,        // 0 à 100
        surchauffe: 0,     // secondes de blocage restantes
        gainParClic: 1,
        gainParSeconde: 0,
        enCours: true,
        multChaleur: 1,
        formation: false,
        autoDevis: false,
        validationHumaine: false,
        achats: []          // id des améliorations achetées
    };
}

// ================== ÉCRANS ==================
const ecrans = ["ecran-titre", "ecran-jeu", "ecran-fin"];

function afficherEcran(id) {
    const actuel = ecrans.map(e => document.getElementById(e))
        .find(el => !el.classList.contains("cache"));
    const suivant = document.getElementById(id);
    if (!actuel || actuel === suivant) {
        suivant.classList.remove("cache");
        return;
    }
    actuel.classList.add("sortie");              // fondu de sortie
    setTimeout(() => {
        actuel.classList.remove("sortie");
        actuel.classList.add("cache");
        suivant.classList.remove("cache");         // l'animation d'apparition se lance toute seule
    }, 250);
}

// ================== CLIC SUR LE ROBOT ==================
function clicRobot() {
    if (!etat.enCours || etat.surchauffe > 0) return; // bloqué

    etat.heures += etat.gainParClic;
    etat.chaleur += CHALEUR_PAR_CLIC * etat.multChaleur;

    if (etat.chaleur >= 100) {
        etat.chaleur = 100;
        etat.surchauffe = DUREE_SURCHAUFFE;
        etat.confiance -= 10;
        afficherMessage("🔥 Surchauffe ! Ton robot a fait une erreur.");
    }
}

// ================== MISE À JOUR (logique) ==================
function update(dt) {               // dt = temps écoulé depuis la dernière image, en secondes
    etat.temps += dt;
    etat.heures += etat.gainParSeconde * dt;

    // Le robot refroidit tout seul
    etat.chaleur = Math.max(0, etat.chaleur - REFROIDISSEMENT * dt);

    // Fin de la surchauffe
    if (etat.surchauffe > 0) etat.surchauffe -= dt;

    // Conditions de fin
    if (etat.temps >= DUREE_PARTIE || etat.confiance <= 0) finPartie();
}

// ================== AFFICHAGE ==================
function render() {
    const mois = Math.min(12, Math.floor(etat.temps / (DUREE_PARTIE / 12)) + 1);
    document.getElementById("mois").textContent = mois;
    document.getElementById("heures").textContent = Math.floor(etat.heures);
    document.getElementById("barre-confiance").style.width = Math.max(0, etat.confiance) + "%";
    document.getElementById("barre-chaleur").style.width = etat.chaleur + "%";
    document.getElementById("robot").style.opacity = etat.surchauffe > 0 ? 0.4 : 1;
    document.querySelectorAll(".amelioration").forEach(btn => {
        const a = AMELIORATIONS.find(x => x.id === btn.dataset.id);
        btn.disabled = etat.heures < a.prix;
    });
}

function afficherMessage(texte) {
    const m = document.getElementById("message");
    m.textContent = texte;
    setTimeout(() => { if (m.textContent === texte) m.textContent = ""; }, 2000);
}

// ================== BOUCLE DE JEU ==================
// Équivalent du while(!WindowShouldClose()) de raylib
let dernierTemps = 0;
let idBoucle = null;

function boucle(maintenant) {
    if (!etat.enCours) return;
    const dt = (maintenant - dernierTemps) / 1000;
    dernierTemps = maintenant;
    update(dt);
    render();

        idBoucle = requestAnimationFrame(boucle);
}

// ================== BOUTIQUE ==================
function afficherBoutique() {
    const liste = document.getElementById("liste-ameliorations");
    liste.innerHTML = "";
    AMELIORATIONS.forEach(a => {
        if (etat.achats.includes(a.id)) return;          // déjà achetée : on ne l'affiche plus
        const btn = document.createElement("button");
        btn.className = "amelioration";
        btn.dataset.id = a.id;
        btn.innerHTML = `<strong>${a.nom}</strong><span>${a.desc}</span><em>${a.prix} h</em>`;
        btn.addEventListener("click", () => acheter(a));
        liste.appendChild(btn);
    });

    // Colonne de gauche : ce qui est déjà acheté
    const actives = document.getElementById("liste-actives");
    actives.innerHTML = etat.achats
        .map(id => `<li>✅ ${AMELIORATIONS.find(a => a.id === id).nom}</li>`)
        .join("");
}

function acheter(a) {
    if (etat.heures < a.prix) return;
    etat.heures -= a.prix;
    etat.achats.push(a.id);
    a.effet();
    document.getElementById("robot").textContent = a.robot;   // le robot évolue
    afficherMessage(`✨ ${a.nom} débloqué !`);
    afficherBoutique();
}

// ================== DÉBUT / FIN ==================
function lancerPartie() {
    nouvellePartie();
    // Remise à zéro de l'affichage
    document.getElementById("robot").textContent = "🤖";
    document.getElementById("message").textContent = "";
    afficherBoutique();
    afficherEcran("ecran-jeu");
    dernierTemps = performance.now();
    cancelAnimationFrame(idBoucle);   // stoppe une éventuelle ancienne boucle
    idBoucle = requestAnimationFrame(boucle);
}

function animerScore(cible) {
    const el = document.getElementById("score-final");
    const duree = 1200;                       // ms
    const debut = performance.now();
    function etape(t) {
        const p = Math.min(1, (t - debut) / duree);
        el.textContent = Math.floor(cible * p);
        if (p < 1) requestAnimationFrame(etape);
    }
    requestAnimationFrame(etape);
}

function finPartie() {
    etat.enCours = false;
    const score = Math.floor(etat.heures);
    animerScore(score);
    document.getElementById("rang").textContent = calculerRang(score);
    afficherEcran("ecran-fin");
}

function calculerRang(score) {
    if (score < 200) return "Stagiaire du prompt";
    if (score < 1000) return "Bricoleur de l'IA";
    if (score < 3000) return "Manager augmenté";
    return "Dirigeant augmenté";
}

// ================== BRANCHEMENT DES BOUTONS ==================
document.getElementById("btn-jouer").addEventListener("click", lancerPartie);
document.getElementById("btn-rejouer").addEventListener("click", lancerPartie);
document.getElementById("robot").addEventListener("click", clicRobot);