// ================== AMÉLIORATIONS ==================
// Chaque amélioration = un objet (comme un tableau de structs en C)
const AMELIORATIONS = [
    {
        id: "prompt", nom: "Prompt structuré", prix: 15, robot: "img/robot1.webp",
        desc: "Contexte + objectif + format : l'IA rapporte ×2",
        effet: () => { etat.gainParClic = 2; }
    },
    {
        id: "biblio", nom: "Bibliothèque de prompts", prix: 40, robot: "img/robot1.webp",
        desc: "L'IA rapporte ×3 et chauffe 30 % moins",
        effet: () => { etat.gainParClic = 3; etat.multChaleur = 0.7; }
    },
    {
        id: "formation", nom: "Formation de l'équipe", prix: 80, robot: "img/robot2.webp",
        desc: "Toute l'équipe utilise l'IA : +2 h/s",
        effet: () => { etat.gainParSeconde += 2; etat.formation = true; }
    },
    {
        id: "devis", nom: "Automatisation des devis", prix: 150, robot: "img/robot2.webp",
        desc: "Les devis se préparent tout seuls : +6 h/s",
        effet: () => { etat.gainParSeconde += 6; etat.autoDevis = true; }
    },
    {
        id: "mails", nom: "Automatisation mails & relances", prix: 250, robot: "img/robot3.webp",
        desc: "Tri des mails et relances : +12 h/s",
        effet: () => { etat.gainParSeconde += 12; etat.autoMails = true; }
    },
    {
        id: "agent", nom: "Agent IA + validation humaine", prix: 400, robot: "img/robot3.webp",
        desc: "+25 h/s, et un humain valide : plus d'erreurs graves",
        effet: () => { etat.gainParSeconde += 25; etat.validationHumaine = true; }
    }

];

// ================== ÉVÉNEMENTS ==================
const EVENEMENTS = [
    {
        id: "hallucination",
        titre: "⚠️ Le robot a inventé un chiffre dans un devis !",
        texte: "Le montant semble crédible… mais il ne vient de nulle part.",
        protegePar: "validationHumaine",            // si acheté : bloqué automatiquement
        choix: [
            { label: "Vérifier avant d'envoyer (−5 h)", action: () => { etat.heures -= 5; return "Bonne idée : erreur corrigée."; } },
            {
                label: "Envoyer quand même", action: () => {
                    if (Math.random() < 0.5) { etat.confiance -= 30; return "Le client a vu l'erreur… −30 confiance."; }
                    return "Ouf, ça passe cette fois. Mais c'était risqué.";
                }
            }
        ]
    },
    {
        id: "donnees",
        titre: "🔓 Un salarié a collé des données clients dans une IA publique",
        texte: "Il voulait juste gagner du temps.",
        choix: [
            { label: "Former l'équipe aux bonnes pratiques (−20 h)", action: () => { etat.heures -= 20; return "L'équipe sait maintenant quoi ne pas partager."; } },
            { label: "Ignorer", action: () => { etat.confiance -= 20; return "Les clients l'apprennent… −20 confiance."; } }
        ]
    },
    {
        id: "urgent",
        titre: "📩 Un client demande un devis urgent",
        texte: "Il le veut avant ce soir.",
        choix: [
            {
                label: "Répondre", action: () => {
                    if (etat.autoDevis) { etat.heures += 50; return "Devis automatisé envoyé en 2 minutes : +50 h !"; }
                    return "Sans automatisation, trop tard… client perdu.";
                }
            }
        ]
    }
];

// ================== QUIZ ==================
const QUIZ = [
    {
        q: "Tu peux coller le fichier clients complet dans un ChatGPT gratuit pour qu'il le trie ?",
        r: ["Oui, c'est rapide", "Non, pas de données sensibles dans une IA non validée par l'entreprise", "Oui si tu supprimes l'historique après"],
        bonne: 1, expli: "Les données confidentielles ne vont que dans des outils approuvés par l'entreprise."
    },
    {
        q: "L'IA te donne un chiffre précis pour un devis. Tu fais quoi ?",
        r: ["Tu l'envoies", "Tu le vérifies avant", "Tu demandes à l'IA si elle est sûre"],
        bonne: 1, expli: "Une IA peut inventer des chiffres convaincants : c'est une hallucination."
    },
    {
        q: "Quel prompt donne le meilleur résultat ?",
        r: ["« Écris un mail »", "« Mail relance vite »", "« Écris un mail de relance poli à un client qui n'a pas payé sa facture de mars, 5 lignes max »"],
        bonne: 2, expli: "Contexte + objectif + format : la base d'un bon prompt."
    },
    {
        q: "Un agent IA prépare les réponses aux clients. Bonne pratique ?",
        r: ["Il envoie tout seul", "Un humain valide avant l'envoi", "On ne lit que les longues"],
        bonne: 1, expli: "La validation humaine évite les erreurs coûteuses."
    },
    {
        q: "L'IA te cite une loi ou une source. Tu…",
        r: ["La copies telle quelle", "Vérifies qu'elle existe vraiment", "Ajoutes « selon l'IA »"],
        bonne: 1, expli: "Les IA peuvent inventer des références."
    },
    {
        q: "Par où commencer pour mettre l'IA dans une PME ?",
        r: ["Acheter tous les outils", "Repérer les tâches répétitives, métier par métier", "Remplacer une équipe"],
        bonne: 1, expli: "D'abord un diagnostic, puis on automatise ce qui fait vraiment gagner du temps."
    },
    {
        q: "La première réponse de l'IA n'est pas bonne. Tu…",
        r: ["Abandonnes", "Recopies la même question", "Précises ta demande et itères"],
        bonne: 2, expli: "On améliore le résultat en reformulant et en ajoutant du contexte."
    },
    {
        q: "L'IA peut-elle remplacer la relecture d'un contrat par un juriste ?",
        r: ["Oui", "Non : elle aide à préparer, l'humain décide", "Oui si le contrat est court"],
        bonne: 1, expli: "L'IA assiste, la responsabilité reste humaine."
    }
];
const INTERVALLE_POPUP = 20;   // secondes de jeu entre deux popups
const TEMPS_QUIZ = 10;         // secondes pour répondre


// ================== RÉGLAGES ==================
const DUREE_PARTIE = 120;        // secondes (2 min = 12 mois)
const CHALEUR_PAR_CLIC = 8;
const REFROIDISSEMENT = 6;      // chaleur perdue par seconde
const DUREE_SURCHAUFFE = 3;      // secondes de blocage
const CHALEUR_PAR_TACHE_IA = 20;


// ================== TÂCHES DU TAPIS ==================
const TYPES_TACHES = [
    { type: "mail", icone: "📧", nom: "Répondre à un client", gainIA: 3 },
    { type: "mail", icone: "📧", nom: "Trier la boîte mail du lundi", gainIA: 3 },
    { type: "mail", icone: "💬", nom: "Répondre à un avis Google", gainIA: 3 },
    { type: "devis", icone: "📄", nom: "Préparer un devis", gainIA: 4 },
    { type: "devis", icone: "📄", nom: "Chiffrer une demande de prix", gainIA: 4 },
    { type: "devis", icone: "🧾", nom: "Mettre à jour un devis refusé", gainIA: 4 },
    { type: "reunion", icone: "📝", nom: "Résumer une réunion", gainIA: 3 },
    { type: "reunion", icone: "📝", nom: "Rédiger un compte rendu", gainIA: 3 },
    { type: "reunion", icone: "📅", nom: "Préparer l'ordre du jour", gainIA: 3 },
    { type: "reunion", icone: "📊", nom: "Faire un tableau de suivi", gainIA: 3 },
    { type: "relance", icone: "🔔", nom: "Relancer une facture", gainIA: 3 },
    { type: "relance", icone: "🔔", nom: "Relancer un prospect", gainIA: 3 },
    { type: "relance", icone: "📣", nom: "Écrire un post LinkedIn", gainIA: 3 },
    { type: "relance", icone: "🗂️", nom: "Classer les factures du mois", gainIA: 3 }
];
const PIEGES = [
    { type: "piege", icone: "📂", nom: "Envoyer le fichier clients à une IA publique" },
    { type: "piege", icone: "✍️", nom: "Laisser l'IA signer un contrat" },
    { type: "piege", icone: "📊", nom: "Publier un chiffre de l'IA sans vérifier" },
    { type: "piege", icone: "📧", nom: "Envoyer un mail RH sensible sans relire" },
    { type: "piege", icone: "🔑", nom: "Donner les mots de passe à l'IA" },
    { type: "piege", icone: "⚖️", nom: "Demander à l'IA un avis juridique et l'appliquer tel quel" },
    { type: "piege", icone: "💳", nom: "Coller les coordonnées bancaires d'un client" },
    { type: "piege", icone: "🧑‍💼", nom: "Laisser l'IA décider d'un licenciement" },
    { type: "piege", icone: "📝", nom: "Envoyer un compte rendu de l'IA sans le relire" },
    { type: "piege", icone: "🏥", nom: "Partager le dossier médical d'un salarié" }
];

const VITESSE_DEPART = 90;        // px/s au mois 1
const VITESSE_FIN = 150;          // px/s au mois 12
const ECART_MIN = 210;            // largeur d'une carte (190) + 20 px d'espace
const GAIN_HUMAIN = 1;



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
        achats: [],
        pause: false,
        prochainPopup: 12,                    // 1er popup au bout de 12 s
        tourQuiz: false,                      // alterne événement / quiz
        pileEvenements: melanger([...EVENEMENTS]),
        pileQuiz: melanger([...QUIZ]),        // id des améliorations achetées
        autoMails: false,
        taches: [],
        idTache: 0,
        prochainSpawn: 1,
        equipe: [0, 0, 0],
        depense: 0,
        decalageTapis: 0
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

// ================== MISE À JOUR (logique) ==================
function update(dt) {


    etat.prochainPopup -= dt;
    if (etat.prochainPopup <= 0) {
        etat.prochainPopup = INTERVALLE_POPUP;
        etat.tourQuiz ? ouvrirQuiz() : ouvrirEvenement();
        etat.tourQuiz = !etat.tourQuiz;
        return;
    }
    // Apparition des tâches, de plus en plus vite (2,2 s → 0,9 s)
    // Vitesse du tapis : accélère au fil des mois
    const vitesse = VITESSE_DEPART + (VITESSE_FIN - VITESSE_DEPART) * (etat.temps / DUREE_PARTIE);
    etat.decalageTapis += vitesse * dt;

    // Nouvelle tâche : seulement s'il y a la place derrière la précédente
    etat.prochainSpawn -= dt;
    const derniere = etat.taches[etat.taches.length - 1];
    const place = !derniere || derniere.x > -190 + ECART_MIN;
    if (etat.prochainSpawn <= 0 && place) {
        creerTache();
        etat.prochainSpawn = 2.2 - 1.3 * (etat.temps / DUREE_PARTIE);
    }
    etat.equipe = etat.equipe.map(t => Math.max(0, t - dt));

    // Avancée des tâches
    const largeur = document.getElementById("tapis").clientWidth;
    etat.taches.forEach(t => {
        if (t.fini) return;
        t.x += vitesse * dt;
        if (t.x > largeur * 0.45 && estAutomatisee(t)) traiter(t, "auto");
        else if (t.x > largeur) expirer(t);
    });
   
    etat.taches = etat.taches.filter(t => !t.supprime);

    // dt = temps écoulé depuis la dernière image, en secondes
    etat.temps += dt;
    etat.heures += etat.gainParSeconde * dt;

    // Le robot refroidit tout seul
    etat.chaleur = Math.max(0, etat.chaleur - REFROIDISSEMENT * dt);

    // Fin de la surchauffe
    if (etat.surchauffe > 0) etat.surchauffe -= dt;

    // Conditions de fin
    if (etat.temps >= DUREE_PARTIE || etat.confiance <= 0) finPartie();
      etat.heures = Math.max(0, etat.heures);
}

// ================== AFFICHAGE ==================
function render() {
    const mois = Math.min(12, Math.floor(etat.temps / (DUREE_PARTIE / 12)) + 1);
    document.getElementById("mois").textContent = mois;
    document.getElementById("heures").textContent = Math.floor(etat.heures);
    document.getElementById("barre-confiance").style.width = Math.max(0, etat.confiance) + "%";
    document.getElementById("barre-chaleur").style.width = etat.chaleur + "%";
    document.getElementById("robot").classList.toggle("surchauffe", etat.surchauffe > 0);
    document.querySelectorAll(".amelioration").forEach(btn => {
        const a = AMELIORATIONS.find(x => x.id === btn.dataset.id);
        btn.disabled = etat.heures < a.prix;
    });
    etat.taches.forEach(t => {
        t.el.style.transform = `translateX(${t.x}px)`;
        t.el.querySelector(".b-ia").disabled = etat.surchauffe > 0;
        t.el.querySelector(".b-humain").disabled = !etat.equipe.some(x => x <= 0);
    });
    document.getElementById("tapis").classList.toggle("pause", etat.pause);
    document.getElementById("equipe").innerHTML = etat.equipe
        .map(t => `<span class="${t > 0 ? "occupe" : ""}">👤</span>`).join("");
    document.getElementById("tapis").style.backgroundPosition = `${etat.decalageTapis % 80}px 0`;
}

function afficherMessage(texte) {
    const m = document.getElementById("message");
    m.textContent = texte;
    setTimeout(() => { if (m.textContent === texte) m.textContent = ""; }, 3500);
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
const NB_VISIBLES = 2;        // nombre d'améliorations affichées à la fois
let dejaAffichees = [];       // pour n'animer que les nouvelles cartes

function afficherBoutique() {
    const liste = document.getElementById("liste-ameliorations");
    liste.innerHTML = "";

    const restantes = AMELIORATIONS.filter(a => !etat.achats.includes(a.id));
    const visibles = restantes.slice(0, NB_VISIBLES);

    visibles.forEach(a => {
        const btn = document.createElement("button");
        btn.className = "amelioration";
        if (!dejaAffichees.includes(a.id)) btn.classList.add("nouvelle");   // anim uniquement si nouvelle
        btn.dataset.id = a.id;
        btn.innerHTML = `<strong>${a.nom}</strong><span>${a.desc}</span><em>${a.prix} h</em>`;
        btn.addEventListener("click", () => acheter(a));
        liste.appendChild(btn);
    });
    dejaAffichees = visibles.map(a => a.id);

    // Combien il en reste derrière
    const cachees = restantes.length - visibles.length;
    if (cachees > 0) {
        const p = document.createElement("p");
        p.className = "verrouillees";
        p.textContent = `🔒 ${cachees} autre${cachees > 1 ? "s" : ""} à débloquer`;
        liste.appendChild(p);
    } else if (restantes.length === 0) {
        liste.innerHTML = `<p class="verrouillees">🏆 Toutes les améliorations sont débloquées !</p>`;
    }

    // Colonne de gauche : ce qui est déjà acheté
    const actives = document.getElementById("liste-actives");
    actives.innerHTML = etat.achats
        .map(id => `<li class="nouvelle">✅ ${AMELIORATIONS.find(a => a.id === id).nom}</li>`)
        .join("");
}

function acheter(a) {
    if (etat.heures < a.prix) return;
    etat.heures -= a.prix;
    etat.depense += a.prix;
    etat.achats.push(a.id);
    a.effet();
    const robot = document.getElementById("robot");
    if (!robot.src.endsWith(a.robot)) {          // on n'anime que si l'image change
        robot.src = a.robot;
        robot.classList.add("evolution");
        setTimeout(() => robot.classList.remove("evolution"), 600);
    }
    if (a.id === "agent") {                      // forme finale
        robot.classList.add("final");
        document.getElementById("badge-humain").classList.remove("cache");
    }
    afficherMessage(`✨ ${a.nom} débloqué !`);
    afficherBoutique();
}

// ================== TAPIS ==================
function creerTache() {

    const probaPiege = 0.2 + 0.2 * (etat.temps / DUREE_PARTIE);   // 20 % → 40 %
    const liste = Math.random() < probaPiege ? PIEGES : TYPES_TACHES;
    const modele = liste[Math.floor(Math.random() * liste.length)];
    const t = { ...modele, id: etat.idTache++, x: -190, fini: false, supprime: false };

    const el = document.createElement("div");
    el.className = "tache";
    el.innerHTML = `
    <div class="tache-titre">${t.icone} ${t.nom}</div>
    <div class="tache-boutons">
      <button class="b-ia">🤖 IA</button>
      <button class="b-humain">👤 Humain</button>
    </div>`;
    el.querySelector(".b-ia").addEventListener("click", () => traiter(t, "ia"));
    el.querySelector(".b-humain").addEventListener("click", () => traiter(t, "humain"));
    t.el = el;
    document.getElementById("tapis").appendChild(el);
    etat.taches.push(t);
}

function estAutomatisee(t) {
    if (t.type === "piege") return etat.validationHumaine;   // l'agent bloque les pièges
    if (etat.validationHumaine) return true;                  // l'agent gère tout le reste
    if (t.type === "devis") return etat.autoDevis;
    if (t.type === "mail" || t.type === "relance") return etat.autoMails;
    return false;
}

function traiter(t, mode) {
    if (t.fini || etat.pause || !etat.enCours) return;

    if (mode === "ia") {
        if (etat.surchauffe > 0) return;
        if (t.type === "piege") {
            etat.confiance -= 20;
            afficherMessage("❌ Ça, on ne le confie jamais à l'IA !");
            return finirTache(t, "−20 confiance", "rate");
        }
        const gain = t.gainIA * etat.gainParClic;
        etat.heures += gain;
        etat.chaleur += CHALEUR_PAR_TACHE_IA * etat.multChaleur;
        if (etat.chaleur >= 100) {
            etat.chaleur = 100;
            etat.surchauffe = DUREE_SURCHAUFFE;
            etat.confiance -= 10;
            afficherMessage("🔥 Surchauffe ! Trop de tâches confiées d'un coup.");
        }
        finirTache(t, `+${gain} h`, "ok");

    } else if (mode === "humain") {
        const libre = etat.equipe.findIndex(t => t <= 0);
        if (libre === -1) return;                          // tout le monde est occupé
        etat.equipe[libre] = etat.formation ? 1.8 : 3;
        if (t.type === "piege") {
            etat.heures += 5;
            afficherMessage("👏 Bien vu, c'était un piège !");
            finirTache(t, "Bien vu ! +5 h", "ok");
        } else {
            etat.heures += GAIN_HUMAIN;
            finirTache(t, `+${GAIN_HUMAIN} h`, "ok");
        }

    } else {   // "auto" : traité par une automatisation
        if (t.type === "piege") return finirTache(t, "🛡️ Bloqué", "ok");
        const gain = t.gainIA * etat.gainParClic;
        etat.heures += gain;
        finirTache(t, `⚙️ +${gain} h`, "ok");
    }
}

function expirer(t) {
    if (t.type === "piege") return finirTache(t, "", "neutre");   // piège ignoré : pas grave
    etat.confiance -= 3;
    finirTache(t, "Oubliée −3", "rate");
}

function finirTache(t, texte, style) {
    t.fini = true;
    t.el.classList.add("finie");
    if (texte) flotter(texte, t.x, style);
    setTimeout(() => { t.el.remove(); t.supprime = true; }, 300);
    if (style === "ok") {
        const robot = document.getElementById("robot");
        robot.classList.remove("saut");
        void robot.offsetWidth;            // astuce pour relancer l'animation
        robot.classList.add("saut");
    }
}

function flotter(texte, x, style) {
    const f = document.createElement("div");
    f.className = "flottant " + style;
    f.textContent = texte;
    f.style.left = (x + 50) + "px";
    document.getElementById("tapis").appendChild(f);
    setTimeout(() => f.remove(), 900);
}


// ================== POPUPS ==================
function melanger(tab) {                       // mélange de Fisher-Yates
    for (let i = tab.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tab[i], tab[j]] = [tab[j], tab[i]];
    }
    return tab;
}

let minuteurQuiz = null;

function ouvrirPopup(titre, texte, boutons) {
    etat.pause = true;
    document.getElementById("popup-titre").textContent = titre;
    document.getElementById("popup-texte").textContent = texte;
    const zone = document.getElementById("popup-choix");
    zone.innerHTML = "";
    boutons.forEach(b => {
        const btn = document.createElement("button");
        btn.className = "choix";
        const lettre = "ABC"[boutons.indexOf(b)];
        btn.innerHTML = `<span class="lettre">${lettre}</span><span>${b.label}</span>`;
        if (b.cache) btn.classList.add("elimine");   // indice : réponse éliminée
        btn.addEventListener("click", b.onClick);
        zone.appendChild(btn);
    });
    zone.classList.add("verrou");
    setTimeout(() => zone.classList.remove("verrou"), 800);
    document.getElementById("popup").classList.remove("cache");
}

function fermerPopup(message) {
    clearInterval(minuteurQuiz);
    document.getElementById("popup").classList.add("cache");
    etat.pause = false;
    dernierTemps = performance.now();               // évite un "saut" de temps après la pause
    if (message) afficherMessage(message);
}

function ouvrirEvenement() {
    if (etat.pileEvenements.length === 0) etat.pileEvenements = melanger([...EVENEMENTS]);
    const ev = etat.pileEvenements.pop();

    // Protégé par une amélioration ? L'erreur est bloquée sans popup
    if (ev.protegePar && etat[ev.protegePar]) {
        afficherMessage("🛡️ La validation humaine a bloqué une erreur de l'IA !");
        return;
    }
    ouvrirPopup(ev.titre, ev.texte, ev.choix.map(c => ({
        label: c.label,
        onClick: () => fermerPopup(c.action())
    })));
}

function ouvrirQuiz() {
    if (etat.pileQuiz.length === 0) etat.pileQuiz = melanger([...QUIZ]);
    const qz = etat.pileQuiz.pop();

    // Indice si l'équipe est formée : on élimine une mauvaise réponse
    const mauvaises = qz.r.map((_, i) => i).filter(i => i !== qz.bonne);
    const eliminee = etat.formation ? mauvaises[Math.floor(Math.random() * mauvaises.length)] : -1;

    let restant = TEMPS_QUIZ;
    ouvrirPopup("🧠 Quiz éclair", `${qz.q} (${restant} s)`, qz.r.map((rep, i) => ({
        label: rep,
        cache: i === eliminee,
        onClick: () => repondreQuiz(i === qz.bonne, qz.expli)
    })));

    minuteurQuiz = setInterval(() => {
        restant--;
        document.getElementById("popup-texte").textContent = `${qz.q} (${restant} s)`;
        if (restant <= 0) repondreQuiz(false, "Temps écoulé ! " + qz.expli);
    }, 1000);
}

function repondreQuiz(juste, expli) {
    if (juste) {
        etat.heures += 30;
        etat.chaleur /= 2;
        fermerPopup("✅ Bonne réponse ! +30 h. " + expli);
    } else {
        etat.confiance -= 15;
        fermerPopup("❌ Raté : −15 confiance. " + expli);
    }
}

// ================== DÉBUT / FIN ==================
function lancerPartie() {
    nouvellePartie();
    document.getElementById("tapis").innerHTML = "";
    // Remise à zéro de l'affichage

    const robot = document.getElementById("robot");
    robot.src = "img/robot1.webp";
    robot.classList.remove("final");
    document.getElementById("badge-humain").classList.add("cache");
    document.getElementById("message").textContent = "";
    dejaAffichees = [];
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
    const score = Math.floor(etat.heures + etat.depense);   // tout ce qui a été gagné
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
