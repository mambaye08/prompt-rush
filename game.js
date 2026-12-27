// ================== ICÔNES ==================
const ic = nom => `<i class="bi bi-${nom}"></i>`;

// ================== AMÉLIORATIONS ==================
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
        titre: `${ic("exclamation-triangle-fill")} Le robot a inventé un chiffre dans un devis !`,
        texte: "Le montant semble crédible… mais il ne vient de nulle part.",
        protegePar: "validationHumaine",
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
        titre: `${ic("unlock-fill")} Un salarié a collé des données clients dans une IA publique`,
        texte: "Il voulait juste gagner du temps.",
        choix: [
            { label: "Former l'équipe aux bonnes pratiques (−20 h)", action: () => { etat.heures -= 20; return "L'équipe sait maintenant quoi ne pas partager."; } },
            { label: "Ignorer", action: () => { etat.confiance -= 20; return "Les clients l'apprennent… −20 confiance."; } }
        ]
    },
    {
        id: "urgent",
        titre: `${ic("envelope-exclamation-fill")} Un client demande un devis urgent`,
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
        q: "Vous pouvez coller le fichier clients complet dans un ChatGPT gratuit pour qu'il le trie ?",
        r: ["Oui, c'est rapide", "Non, pas de données sensibles dans une IA non validée par l'entreprise", "Oui si vous supprimez l'historique après"],
        bonne: 1, expli: "Les données confidentielles ne vont que dans des outils approuvés par l'entreprise."
    },
    {
        q: "L'IA vous donne un chiffre précis pour un devis. Que faites-vous ?",
        r: ["Vous l'envoyez", "Vous le vérifiez avant", "Vous demandez à l'IA si elle est sûre"],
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
        q: "L'IA vous cite une loi ou une source. Vous…",
        r: ["La copiez telle quelle", "Vérifiez qu'elle existe vraiment", "Ajoutez « selon l'IA »"],
        bonne: 1, expli: "Les IA peuvent inventer des références."
    },
    {
        q: "Par où commencer pour mettre l'IA dans une PME ?",
        r: ["Acheter tous les outils", "Repérer les tâches répétitives, métier par métier", "Remplacer une équipe"],
        bonne: 1, expli: "D'abord un diagnostic, puis on automatise ce qui fait vraiment gagner du temps."
    },
    {
        q: "La première réponse de l'IA n'est pas bonne. Vous…",
        r: ["Abandonnez", "Recopiez la même question", "Précisez votre demande et itérez"],
        bonne: 2, expli: "On améliore le résultat en reformulant et en ajoutant du contexte."
    },
    {
        q: "L'IA peut-elle remplacer la relecture d'un contrat par un juriste ?",
        r: ["Oui", "Non : elle aide à préparer, l'humain décide", "Oui si le contrat est court"],
        bonne: 1, expli: "L'IA assiste, la responsabilité reste humaine."
    }
];
const INTERVALLE_POPUP = 20;
const TEMPS_QUIZ = 10;

// ================== RÉGLAGES ==================
const DUREE_PARTIE = 120;
const CHALEUR_PAR_CLIC = 8;
const REFROIDISSEMENT = 6;
const DUREE_SURCHAUFFE = 3;
const CHALEUR_PAR_TACHE_IA = 20;

// ================== TÂCHES DU TAPIS ==================
const TYPES_TACHES = [
    { type: "mail", nom: "Répondre à un client", icone: "envelope", gainIA: 3 },
    { type: "mail", nom: "Trier la boîte mail du lundi", icone: "inbox", gainIA: 3 },
    { type: "mail", nom: "Répondre à un avis Google", icone: "chat-dots", gainIA: 3 },
    { type: "devis", nom: "Préparer un devis", icone: "file-earmark-text", gainIA: 4 },
    { type: "devis", nom: "Chiffrer une demande de prix", icone: "calculator", gainIA: 4 },
    { type: "devis", nom: "Mettre à jour un devis refusé", icone: "arrow-repeat", gainIA: 4 },
    { type: "reunion", nom: "Résumer une réunion", icone: "journal-text", gainIA: 3 },
    { type: "reunion", nom: "Rédiger un compte rendu", icone: "pencil-square", gainIA: 3 },
    { type: "reunion", nom: "Préparer l'ordre du jour", icone: "calendar-event", gainIA: 3 },
    { type: "reunion", nom: "Faire un tableau de suivi", icone: "table", gainIA: 3 },
    { type: "relance", nom: "Relancer une facture", icone: "bell", gainIA: 3 },
    { type: "relance", nom: "Relancer un prospect", icone: "telephone-outbound", gainIA: 3 },
    { type: "relance", nom: "Écrire un post LinkedIn", icone: "megaphone", gainIA: 3 },
    { type: "relance", nom: "Classer les factures du mois", icone: "folder2-open", gainIA: 3 }
];
const PIEGES = [
    { type: "piege", nom: "Envoyer le fichier clients à une IA publique", icone: "folder-symlink" },
    { type: "piege", nom: "Laisser l'IA signer un contrat", icone: "pen" },
    { type: "piege", nom: "Publier un chiffre de l'IA sans vérifier", icone: "bar-chart" },
    { type: "piege", nom: "Envoyer un mail RH sensible sans relire", icone: "envelope-paper" },
    { type: "piege", nom: "Donner les mots de passe à l'IA", icone: "key" },
    { type: "piege", nom: "Demander à l'IA un avis juridique et l'appliquer tel quel", icone: "bank" },
    { type: "piege", nom: "Coller les coordonnées bancaires d'un client", icone: "credit-card" },
    { type: "piege", nom: "Laisser l'IA décider d'un licenciement", icone: "person-x" },
    { type: "piege", nom: "Envoyer un compte rendu de l'IA sans le relire", icone: "journal-check" },
    { type: "piege", nom: "Partager le dossier médical d'un salarié", icone: "heart-pulse" }
];

const VITESSE_DEPART = 90;
const VITESSE_FIN = 150;
const ECART_MIN = 210;
const GAIN_HUMAIN = 1;

// ================== ÉTAT DU JEU ==================
let etat = {};

function nouvellePartie() {
    etat = {
        temps: 0,
        heures: 0,
        confiance: 100,
        chaleur: 0,
        surchauffe: 0,
        gainParClic: 1,
        gainParSeconde: 0,
        enCours: true,
        multChaleur: 1,
        formation: false,
        autoDevis: false,
        validationHumaine: false,
        achats: [],
        pause: false,
        prochainPopup: 12,
        tourQuiz: false,
        pileEvenements: melanger([...EVENEMENTS]),
        pileQuiz: melanger([...QUIZ]),
        autoMails: false,
        taches: [],
        idTache: 0,
        prochainSpawn: 1,
        equipe: [0, 0, 0],
        depense: 0,
        decalageTapis: 0,
        stats: {
            ia: 0, humain: 0, auto: 0,
            piegesEvites: 0, piegesTombes: 0,
            oubliees: 0, surchauffes: 0,
            quizBons: 0, quizTotal: 0,
            manuel: { mail: 0, devis: 0, reunion: 0, relance: 0 }   // tâches faites à la main ou oubliées
        }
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
    actuel.classList.add("sortie");
    setTimeout(() => {
        actuel.classList.remove("sortie");
        actuel.classList.add("cache");
        suivant.classList.remove("cache");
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
    const largeur = document.getElementById("tapis").clientWidth;
    const echelle = Math.min(1, largeur / 900);
    const vitesse = (VITESSE_DEPART + (VITESSE_FIN - VITESSE_DEPART) * (etat.temps / DUREE_PARTIE)) * echelle;
    etat.decalageTapis += vitesse * dt;

    etat.prochainSpawn -= dt;
    const derniere = etat.taches[etat.taches.length - 1];
    const place = !derniere || derniere.x > -190 + ECART_MIN;
    if (etat.prochainSpawn <= 0 && place) {
        creerTache();
        etat.prochainSpawn = 2.2 - 1.3 * (etat.temps / DUREE_PARTIE);
    }
    etat.equipe = etat.equipe.map(t => Math.max(0, t - dt));


    etat.taches.forEach(t => {
        if (t.fini) return;
        t.x += vitesse * dt;
        if (t.x > largeur * 0.45 && estAutomatisee(t)) traiter(t, "auto");
        else if (t.x > largeur) expirer(t);
    });

    etat.taches = etat.taches.filter(t => !t.supprime);

    etat.temps += dt;
    etat.heures += etat.gainParSeconde * dt;

    etat.chaleur = Math.max(0, etat.chaleur - REFROIDISSEMENT * dt);

    if (etat.surchauffe > 0) etat.surchauffe -= dt;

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
        .map(t => `<span class="${t > 0 ? "occupe" : ""}">${ic("person-fill")}</span>`).join("");
    document.getElementById("tapis").style.backgroundPosition = `${etat.decalageTapis % 80}px 0`;
}

let idMessage = 0;

function afficherMessage(texte) {
    const m = document.getElementById("message");
    m.innerHTML = texte;
    const id = ++idMessage;
    setTimeout(() => { if (id === idMessage) m.innerHTML = ""; }, 3500);
}

function secouer() {
    const ecran = document.getElementById("ecran-jeu");
    ecran.classList.remove("secousse");
    void ecran.offsetWidth;
    ecran.classList.add("secousse");
    setTimeout(() => ecran.classList.remove("secousse"), 400);
}

// ================== BOUCLE DE JEU ==================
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
const NB_VISIBLES = 2;
let dejaAffichees = [];

function afficherBoutique() {
    const liste = document.getElementById("liste-ameliorations");
    liste.innerHTML = "";

    const restantes = AMELIORATIONS.filter(a => !etat.achats.includes(a.id));
    const visibles = restantes.slice(0, NB_VISIBLES);

    visibles.forEach(a => {
        const btn = document.createElement("button");
        btn.className = "amelioration";
        if (!dejaAffichees.includes(a.id)) btn.classList.add("nouvelle");
        btn.dataset.id = a.id;
        btn.innerHTML = `<strong>${a.nom}</strong><span>${a.desc}</span><em>${a.prix} h</em>`;
        btn.addEventListener("click", () => acheter(a));
        liste.appendChild(btn);
    });
    dejaAffichees = visibles.map(a => a.id);

    const cachees = restantes.length - visibles.length;
    if (cachees > 0) {
        const p = document.createElement("p");
        p.className = "verrouillees";
        p.innerHTML = `${ic("lock-fill")} ${cachees} autre${cachees > 1 ? "s" : ""} à débloquer`;
        liste.appendChild(p);
    } else if (restantes.length === 0) {
        liste.innerHTML = `<p class="verrouillees">${ic("trophy-fill")} Toutes les améliorations sont débloquées !</p>`;
    }

    const actives = document.getElementById("liste-actives");
    actives.innerHTML = etat.achats
        .map(id => `<li class="nouvelle">${ic("check-circle-fill")} ${AMELIORATIONS.find(a => a.id === id).nom}</li>`)
        .join("");
}

function acheter(a) {
    if (etat.heures < a.prix) return;
    etat.heures -= a.prix;
    etat.depense += a.prix;
    etat.achats.push(a.id);
    a.effet();
    const robot = document.getElementById("robot");
    if (!robot.src.endsWith(a.robot)) {
        robot.src = a.robot;
        robot.classList.add("evolution");
        setTimeout(() => robot.classList.remove("evolution"), 600);
    }
    if (a.id === "agent") {
        robot.classList.add("final");
        document.getElementById("badge-humain").classList.remove("cache");
    }
    afficherMessage(`${ic("stars")} ${a.nom} débloqué !`);
    afficherBoutique();
}

// ================== TAPIS ==================
function creerTache() {

    const probaPiege = 0.2 + 0.2 * (etat.temps / DUREE_PARTIE);
    const liste = Math.random() < probaPiege ? PIEGES : TYPES_TACHES;
    const modele = liste[Math.floor(Math.random() * liste.length)];
    const t = { ...modele, id: etat.idTache++, x: -190, fini: false, supprime: false };

    const el = document.createElement("div");
    el.className = "tache";
    el.innerHTML = `
    <div class="tache-titre">${ic(t.icone)} ${t.nom}</div>
    <div class="tache-boutons">
      <button class="b-ia">${ic("robot")} IA</button>
      <button class="b-humain">${ic("person-fill")} Humain</button>
    </div>`;
    el.querySelector(".b-ia").addEventListener("click", () => traiter(t, "ia"));
    el.querySelector(".b-humain").addEventListener("click", () => traiter(t, "humain"));
    t.el = el;
    document.getElementById("tapis").appendChild(el);
    etat.taches.push(t);
}

function estAutomatisee(t) {
    if (t.type === "piege") return etat.validationHumaine;
    if (etat.validationHumaine) return true;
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
            secouer()
            afficherMessage(ic("x-circle-fill") + " Ça, on ne le confie jamais à l'IA !");
            etat.stats.piegesTombes++;
            return finirTache(t, "−20 confiance", "rate");
        }
        const gain = t.gainIA * etat.gainParClic;
        etat.heures += gain;
        etat.chaleur += CHALEUR_PAR_TACHE_IA * etat.multChaleur;
        if (etat.chaleur >= 100) {
            etat.stats.surchauffes++;
            etat.chaleur = 100;
            etat.surchauffe = DUREE_SURCHAUFFE;
            etat.confiance -= 10;
            secouer()
            afficherMessage(ic("fire") + " Surchauffe ! Trop de tâches confiées d'un coup.");
        }
        etat.stats.ia++;
        finirTache(t, `+${gain} h`, "ok");

    } else if (mode === "humain") {
        const libre = etat.equipe.findIndex(t => t <= 0);
        if (libre === -1) return;
        etat.equipe[libre] = etat.formation ? 1.8 : 3;
        if (t.type === "piege") {
            etat.heures += 5;
            etat.stats.piegesEvites++;
            afficherMessage(ic("hand-thumbs-up-fill") + " Bien vu, c'était un piège !");
            finirTache(t, "Bien vu ! +5 h", "ok");
        } else {
            etat.stats.humain++;
            etat.stats.manuel[t.type]++;
            etat.heures += GAIN_HUMAIN;
            finirTache(t, `+${GAIN_HUMAIN} h`, "ok");
        }

    } else {   // "auto" : traité par une automatisation
        if (t.type === "piege") { etat.stats.piegesEvites++; return finirTache(t, "Bloqué", "ok"); }
        const gain = t.gainIA * etat.gainParClic;
        etat.heures += gain;
        etat.stats.auto++;
        finirTache(t, `Auto +${gain} h`, "ok");
    }
}

function expirer(t) {
    if (t.type === "piege") return finirTache(t, "", "neutre");
    etat.stats.oubliees++; etat.stats.manuel[t.type]++;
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
        void robot.offsetWidth;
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
function melanger(tab) {
    for (let i = tab.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tab[i], tab[j]] = [tab[j], tab[i]];
    }
    return tab;
}

let minuteurQuiz = null;

function ouvrirPopup(titre, texte, boutons) {
    etat.pause = true;
    document.getElementById("popup-titre").innerHTML = titre;
    document.getElementById("popup-texte").textContent = texte;
    const zone = document.getElementById("popup-choix");
    zone.innerHTML = "";
    boutons.forEach(b => {
        const btn = document.createElement("button");
        btn.className = "choix";
        const lettre = "ABC"[boutons.indexOf(b)];
        btn.innerHTML = `<span class="lettre">${lettre}</span><span>${b.label}</span>`;
        if (b.cache) btn.classList.add("elimine");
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

    if (ev.protegePar && etat[ev.protegePar]) {
        afficherMessage(ic("shield-check") + " La validation humaine a bloqué une erreur de l'IA !");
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

    const mauvaises = qz.r.map((_, i) => i).filter(i => i !== qz.bonne);
    const eliminee = etat.formation ? mauvaises[Math.floor(Math.random() * mauvaises.length)] : -1;

    let restant = TEMPS_QUIZ;
    ouvrirPopup(ic("lightning-charge-fill") + " Quiz éclair", `${qz.q} (${restant} s)`, qz.r.map((rep, i) => ({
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
    etat.stats.quizTotal++; if (juste) etat.stats.quizBons++;
    if (juste) {
        etat.heures += 30;
        etat.chaleur /= 2;
        fermerPopup(ic("check-circle-fill") + " Bonne réponse ! +30 h. " + expli);
    } else {
        etat.confiance -= 15;
        secouer()
        fermerPopup(ic("x-circle-fill") + " Raté : −15 confiance. " + expli);
    }
}

// ================== TUTORIEL ==================
const TUTO = [
    {
        icone: "box-seam", titre: "Votre tapis de tâches",
        texte: "Des tâches arrivent sur le tapis. Pour chacune, choisissez : IA (rapide et rentable, mais le robot chauffe) ou Humain (sûr, mais votre équipe n'a que 3 personnes)."
    },
    {
        icone: "exclamation-triangle", titre: "Repérez les pièges",
        texte: "Certaines tâches ne doivent jamais être confiées à l'IA : données sensibles, contrats, chiffres non vérifiés… Lisez bien avant de cliquer !"
    },
    {
        icone: "rocket-takeoff", titre: "Faites grandir votre IA",
        texte: "Dépensez vos heures en améliorations : formation, automatisations, agent IA. Répondez aux quiz pour gagner des bonus. Vous avez 12 mois, soit 2 minutes !"
    }
];
let etapeTuto = 0;

function ouvrirTuto() {
    etapeTuto = 0;
    afficherEtapeTuto();
    document.getElementById("tuto").classList.remove("cache");
}

function afficherEtapeTuto() {
    const e = TUTO[etapeTuto];
    document.getElementById("tuto-icone").innerHTML = ic(e.icone);
    document.getElementById("tuto-titre").textContent = e.titre;
    document.getElementById("tuto-texte").textContent = e.texte;
    document.getElementById("tuto-points").innerHTML = TUTO
        .map((_, i) => `<span class="${i === etapeTuto ? "actif" : ""}"></span>`).join("");
    document.getElementById("tuto-suivant").textContent =
        etapeTuto === TUTO.length - 1 ? "C'est parti !" : "Suivant";
}

function fermerTuto() {
    document.getElementById("tuto").classList.add("cache");
    try { localStorage.setItem("promptRushTutoVu", "1"); } catch (e) { }
    lancerPartie();
}

function demarrer() {
    let dejaVu = false;
    try { dejaVu = localStorage.getItem("promptRushTutoVu") === "1"; } catch (e) { }
    dejaVu ? lancerPartie() : ouvrirTuto();
}

// ================== DÉBUT / FIN ==================

const NOMS_TACHES = {
    mail: "les réponses aux mails",
    devis: "la préparation des devis",
    reunion: "les comptes rendus de réunion",
    relance: "les relances et le suivi"
};

function afficherBilan() {
    const s = etat.stats;
    const total = s.ia + s.humain + s.auto;
    const partIA = total ? Math.round((s.ia + s.auto) / total * 100) : 0;
    const piegesTotal = s.piegesEvites + s.piegesTombes;

    document.getElementById("bilan").innerHTML = `
    <div class="tuile"><strong>${partIA} %</strong><span>des tâches confiées à l'IA</span></div>
    <div class="tuile"><strong>${s.piegesEvites}/${piegesTotal}</strong><span>pièges évités</span></div>
    <div class="tuile"><strong>${s.quizBons}/${s.quizTotal}</strong><span>bonnes réponses au quiz</span></div>
    <div class="tuile"><strong>${s.oubliees}</strong><span>tâches oubliées</span></div>`;

    const conseils = [];
    // La tâche qui a pris le plus de temps "à la main"
    const [typeMax, nb] = Object.entries(s.manuel).sort((a, b) => b[1] - a[1])[0];
    if (nb >= 3) conseils.push(`${ic("gear-fill")} Vous avez passé beaucoup de temps sur <b>${NOMS_TACHES[typeMax]}</b> : c'est ce qu'AXEM automatiserait en premier dans votre entreprise.`);
    if (s.piegesTombes > 0) conseils.push(`${ic("mortarboard-fill")} Vous avez confié ${s.piegesTombes} tâche${s.piegesTombes > 1 ? "s" : ""} sensible${s.piegesTombes > 1 ? "s" : ""} à l'IA : une formation aux bonnes pratiques protégerait vos données et vos clients.`);
    else if (s.surchauffes >= 2) conseils.push(`${ic("fire")} Votre robot a surchauffé ${s.surchauffes} fois : des prompts structurés et une bibliothèque de prompts font gagner du temps sans surcharger l'IA.`);
    if (conseils.length === 0) conseils.push(`${ic("trophy-fill")} Belle maîtrise de l'IA ! Prochaine étape : l'appliquer à vos vrais dossiers, c'est exactement ce qu'AXEM fait avec les dirigeants.`);

    document.getElementById("conseils").innerHTML = conseils.map(c => `<p>${c}</p>`).join("");
}

let idDecompte = null;

function decompte(suite) {
    const el = document.getElementById("decompte");
    const etapes = ["3", "2", "1", "Go !"];
    let i = 0;
    clearInterval(idDecompte);
    el.classList.remove("cache");
    el.innerHTML = `<span>${etapes[0]}</span>`;

    idDecompte = setInterval(() => {
        i++;
        if (i < etapes.length) {
            el.innerHTML = `<span>${etapes[i]}</span>`;
            return;
        }
        clearInterval(idDecompte);
        el.classList.add("cache");
        suite();
    }, 700);
}

function lancerPartie() {
    nouvellePartie();
    document.getElementById("tapis").innerHTML = "";

    const robot = document.getElementById("robot");
    robot.src = "img/robot1.webp";
    robot.classList.remove("final");
    document.getElementById("badge-humain").classList.add("cache");
    document.getElementById("message").textContent = "";
    dejaAffichees = [];
    afficherBoutique();
    afficherEcran("ecran-jeu");
    render();
    cancelAnimationFrame(idBoucle);
    decompte(() => {
        dernierTemps = performance.now();
        idBoucle = requestAnimationFrame(boucle);
    });
}

function animerScore(cible) {
    const el = document.getElementById("score-final");
    const duree = 1200;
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
    const score = Math.floor(etat.heures + etat.depense);
    animerScore(score);
    document.getElementById("rang").textContent = calculerRang(score);
    afficherBilan()
    afficherEcran("ecran-fin");
}

function calculerRang(score) {
    if (score < 200) return "Stagiaire du prompt";
    if (score < 1000) return "Bricoleur de l'IA";
    if (score < 3000) return "Manager augmenté";
    return "Dirigeant augmenté";
}

const URL_JEU = "https://mambaye08.github.io/prompt-rush/";

function partager() {
    const score = Math.floor(etat.heures + etat.depense);
    const texte = `J'ai gagné ${score} heures et je suis « ${calculerRang(score)} » sur Prompt Rush. Saurez-vous faire mieux ?`;
    const btn = document.getElementById("btn-partager");

    // Sur téléphone : menu de partage (WhatsApp, SMS, LinkedIn…)
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        navigator.share({ title: "Prompt Rush", text: texte, url: URL_JEU }).catch(() => { });
        return;
    }

    // Sur ordinateur : copie dans le presse-papiers
    navigator.clipboard.writeText(`${texte} ${URL_JEU}`).then(() => {
        btn.innerHTML = `${ic("check-circle-fill")} Message copié !`;
        setTimeout(() => btn.innerHTML = `${ic("share-fill")} Défier un collègue`, 2000);
    }).catch(() => { });
}

// ================== BRANCHEMENT DES BOUTONS ==================
document.getElementById("btn-jouer").addEventListener("click", demarrer);
document.getElementById("btn-rejouer").addEventListener("click", lancerPartie);
document.getElementById("btn-tuto").addEventListener("click", ouvrirTuto);
document.getElementById("tuto-passer").addEventListener("click", fermerTuto);
document.getElementById("tuto-suivant").addEventListener("click", () => {
    if (etapeTuto === TUTO.length - 1) return fermerTuto();
    etapeTuto++;
    afficherEtapeTuto();
});
document.getElementById("btn-partager").addEventListener("click", partager);
