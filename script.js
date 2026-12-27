/* =====================================================
   1. TON CONTENU : c'est ici que tu changes les choses
   ===================================================== */

// Les images de fond, dans l'ordre Previous / Next (.mp4 et .webm marchent aussi)
const FONDS = [
  "images/background.jpg",
  "images/top2.jpg",
    "images/top3.jpg",
      "images/top4.jpg",
        "images/background5.jpg",
          "images/top6.jpg",
            "images/background7.jpg",
              "images/background8.jpg",
                "images/background9.jpg",
                    "images/IMG_2177.mp4",
                                "images/frontpage rietveld website.mp4",
                                "images/Clip22.mp4",
                                 "images/57.jpg",
                                   "images/Clip23.mp4",
                                          "images/IMG_7742.mp4",
                                          "images/IMG_5602.mp4",
                                           "images/443.mp4",
                                             "images/encore2.jpg",
                                              "images/top.jpg",
                                              "images/encore5.jpg",
                                               "images/temp.jpg",
                                                "images/encore9.jpg",
                                                  "images/encore8.jpg",
                                                   "images/encore13.jpg",
                                                   "images/pluspetit.jpg",
                                                   "images/pluspetit2.jpg",
                                                   "images/encore19.jpg",
                                                   "images/encore16.jpg",
                                                                 "images/dernieres3.jpg",
                                                                       "images/dernieres9.jpg",
                                                                         "images/dernieres11.jpg",
                                                                         "images/444.mp4",
                                                                         "images/56.JPG",
                                                                               "images/67.jpg",
                                                                        
                                                                      


];

// Les notes qui apparaissent avec certaines images de fond.
// À gauche : le nom exact du fichier. À droite : le texte.
const NOTES = {
  "images/background.jpg": "with Léo Bidani",
  "images/top2.jpg": "Thesis by Hung-Fu Tsai",
  "images/top3.jpg": "Thesis by Hung-Fu Tsai",
  "images/IMG_2177.mp4": "with Angel Zähner",
  "images/frontpage rietveld website.mp4": "with Soyoung Park and Cassiani Kastoris",
  "images/IMG_5602.mp4": "with Sumner Keer, Soyoung Park and Léo Bidani",
  "images/443.mp4": "with Axelle Pannequin",
  "images/encore5.jpg": "with Nuno Beijinho and Clara Amaral",
  "images/temp.jpg": "with Paul Sallaud, Samuel Papon and Axelle Pannequin",
  "images/dernieres9.jpg": "with Léo Bidani",
  "images/67.jpg": "with Velko Kalchev",
};

// ===== TÉLÉPHONE ET ÉCRANS VERTICAUX =====
// 1. Mets tes images verticales dans un dossier "images-tel" (à côté de index.html)
// 2. Ajoute une ligne par image (ou vidéo) ci-dessous, ex :
//      "images-tel/affiche.jpg",
// Tant que la liste est vide, ce sont les images d'ordinateur qui s'affichent.
const FONDS_TEL = [
  "image-tel/57.jpg",
  "image-tel/67.jpg",
  "image-tel/background.jpg",
  "image-tel/background7.jpg",
  "image-tel/background8.jpg",
  "image-tel/background9.jpg",
    "image-tel/dernieres3.jpg",
      "image-tel/dernieres11.jpg",
        "image-tel/encore2.jpg",
          "image-tel/encore13.jpg",
            "image-tel/encore16.jpg",
              "image-tel/frontpage rietveld website.mp4",
"image-tel/top6.jpg",
"images/IMG_2177.mp4",
"images/Clip22.mp4",
"images/Clip23.mp4",
                                          "images/IMG_7742.mp4",
                                          "images/IMG_5602.mp4",
                                          "images/444.mp4",
];

const NOTES_TEL = {
   "image-tel/frontpage rietveld website.mp4": "with Soyoung Park and Cassiani Kastoris",
   "image-tel/background.jpg": "with Léo Bidani",
   "images/IMG_5602.mp4": "with Sumner Keer, Soyoung Park and Léo Bidani",
   "image-tel/67.jpg": "with Velko Kalchev",
     "images/IMG_2177.mp4": "with Angel Zähner",


};


// L'ordre des fonds est tiré au hasard à partir de ce nombre :
// il reste le même tant que tu ne le changes pas.
const GRAINE_FONDS = 7;

// TES IMAGES PREVIOUS / NEXT
// 1. Mets tes fichiers dans un dossier "vignettes" (à côté de index.html)
// 2. Ajoute une ligne par image ci-dessous, avec les guillemets et la virgule, ex :
//      "vignettes/hibou.jpg",
//    Le nom doit être exactement le même que le fichier (majuscules, .jpg / .png).

  const MES_VIGNETTES = [
  "vignettes/ours et fleur.jpg",
  "vignettes/studio.jpg",
"vignettes/chouette.jpg",
"vignettes/légendes 10.jpg",
"vignettes/bohnomme.png",
"vignettes/bohnomme2.png",
"vignettes/clean drawing.jpg",
"vignettes/musiciens.png",
"vignettes/scan bonhomme chaussures.png",
"vignettes/poster tissusprojeter.png",
"vignettes/1.png",
"vignettes/2.png",
"vignettes/3.png",
"vignettes/poster tissusprojeter.png",
];



// Tant que la liste est vide, ce sont les images de fond qui servent de vignettes
const VIGNETTES = MES_VIGNETTES.length ? MES_VIGNETTES : FONDS;

const GRAINE = 13;

const COULEURS = ["#0000ff", "#ff0000", "#fff474"];

// Le grand texte (clic sur "Anatole Prost")
const BIO = "Anatole Prost is a graphic design student particularly interested in rural culture and folklore.";

// Les typos du grand texte : le nom d'une police de l'ordinateur,
// ou le chemin d'un fichier à toi, ex : "typos/MaTypo.ttf" (.otf, .woff, .woff2)
const TYPOS = [
  "typo/MISTRAL.TTF",
  "Impact",
    "typo/ChaumontScript-Regular.otf",
    "typo/PRENOM.otf",
        "typo/SEXYMF.TTF",
            "typo/enp.ttf",
                "typo/AlphaBalloon.ttf",
                    "typo/ComicNeue-Bold.ttf",
                    "typo/COOPBL.TTF",
                    "typo/hobo.ttf",
                    "typo/SHERYL.TTF",
                    "typo/KR Squished Mosquito.ttf",
];

// Contenu des cadres blancs. <br> = retour à la ligne.
const TEXTE_COLLAB = `
  Axelle Pannequin<br>
  Samuel Papon<br>
  Paul Sallaud<br>
  Soyoung Park<br>
  Léo Bidani<br>
  Velko Kalchev<br>
  Sumner Keer<br>
  Cassiani Kastoris<br>
  Angel Zähner<br>
  Nuno Beijinho<br>
  Clara Amaral<br>
  Megan Gerard O'Connell<br>
  Maïté Jackson Collective<br>
  RVEG<br>
  Louis-Aris Ndokolo<br>
  <br>
  at: <br> 
Gerrit Rietveld Academie<br>
Ravisius Textor<br>
Provisional School for Nothing<br>
Esaab Nevers
`;

const TEXTE_SITES = `
  <a href="https://oiseauxdepapa.netlify.app/" target="_blank" rel="noopener">Les mésanges</a><br>
    <a href="https://lemorvan.netlify.app/" target="_blank" rel="noopener">Le Morvan</a><br>
`;

/* =====================================================
   2. LE FONCTIONNEMENT (pas besoin d'y toucher)
   ===================================================== */

const $ = id => document.getElementById(id);
const auHasard = liste => liste[Math.floor(Math.random() * liste.length)];

/* Hasard "reproductible" : même graine = même résultat */
function generateur(graine) {
  return () => {
    graine = (graine + 0x6D2B79F5) | 0;
    let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Mélange une liste, toujours de la même façon pour une même graine */
function melanger(liste, tirage) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(tirage() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

/* Écran plus haut que large (ou petit) : on prend la liste du téléphone */
const vertical = matchMedia("(max-width: 768px), (orientation: portrait)");
let fonds, notes;
function choisirFonds() {
  const tel = vertical.matches && FONDS_TEL.length > 0;
  fonds = melanger(tel ? FONDS_TEL : FONDS, generateur(GRAINE_FONDS));
  notes = tel ? NOTES_TEL : NOTES;
}
choisirFonds();

/* Chaque vignette reçoit une couleur et une petite variation de taille */
const tirage = generateur(GRAINE);
const vignettes = melanger(VIGNETTES, tirage)
  .map(src => ({ src, couleur: COULEURS[Math.floor(tirage() * COULEURS.length)] }))
  .map(v => ({ ...v, echelle: 0.9 + tirage() * 0.2 }));

/* Si une image est introuvable, on affiche lequel des fichiers manque */
addEventListener("error", e => {
  if (e.target.tagName !== "IMG" && e.target.tagName !== "VIDEO") return;
  $("alerte").textContent = "Image introuvable : " + e.target.getAttribute("src") +
    " (vérifie le nom du fichier et son dossier)";
  $("alerte").hidden = false;
}, true);

/* --- Fond + Previous / Next --- */
let position = 0;
const modulo = (n, total) => ((n % total) + total) % total;

/* La taille de la vignette suit la forme de l'image (haute, large, carrée) */
function dimensionner(img) {
  if (!img.naturalWidth) return;
  const forme = Math.min(1.7, Math.max(0.6, img.naturalWidth / img.naturalHeight));
  const base = innerWidth * (vertical.matches ? 0.24 : 0.085) * Number(img.dataset.echelle);
  img.style.width = base * Math.sqrt(forme) + "px";
  img.style.height = base / Math.sqrt(forme) + "px";
}
document.querySelectorAll(".nav img").forEach(img =>
  img.addEventListener("load", () => dimensionner(img)));

function poser(bouton, v) {
  const img = bouton.querySelector("img");
  img.dataset.echelle = v.echelle;
  img.style.borderColor = v.couleur;
  img.src = v.src;
  if (img.complete) dimensionner(img);
}

/* Images et vidéos préparées à l'avance */
const reserve = new Map();
function preparer(chemin) {
  if (!reserve.has(chemin)) {
    const estVideo = /\.(mp4|webm|mov|m4v)$/i.test(chemin);
    const media = document.createElement(estVideo ? "video" : "img");
    if (estVideo) {
      media.muted = media.defaultMuted = true;
      media.loop = media.autoplay = media.playsInline = true;
      media.setAttribute("playsinline", "");
      media.preload = "auto";
    } else {
      media.alt = "";
    }
    media.style.position = "absolute";
    media.style.inset = "0";
    media.src = chemin;
    reserve.set(chemin, media);
  }
  return reserve.get(chemin);
}

function afficher() {
  const chemin = fonds[position];
  const fond = $("fond");
  const media = preparer(chemin);
  fond.appendChild(media);   // se pose par-dessus l'ancienne image

  // On n'enlève l'ancienne que quand la nouvelle est prête : plus d'écran blanc
  const montrer = () => {
    if (fond.lastElementChild !== media) return;   // on a déjà cliqué ailleurs
    while (fond.firstElementChild !== media) fond.firstElementChild.remove();
  };
  if (media.tagName === "VIDEO") {
    media.play().catch(() => {});
    if (media.readyState >= 2) montrer();
    else media.addEventListener("loadeddata", montrer, { once: true });
  } else {
    if (media.complete && media.naturalWidth) montrer();
    else media.addEventListener("load", montrer, { once: true });
  }

  // On prépare la suivante et la précédente, et on oublie les autres
  const voisins = [1, -1].map(pas => fonds[modulo(position + pas, fonds.length)]);
  voisins.forEach(preparer);
  [...reserve.keys()]
    .filter(c => c !== chemin && !voisins.includes(c))
    .forEach(c => reserve.delete(c));

  // La vignette de droite passe à gauche quand on avance
  poser($("precedent"), vignettes[modulo(position, vignettes.length)]);
  poser($("suivant"), vignettes[modulo(position + 1, vignettes.length)]);
  // La note de cette image, s'il y en a une
  const note = $("note");
  note.hidden = !notes[chemin];
  if (!note.hidden) {
    note.textContent = notes[chemin];
    placer(note);
  }
}

function aller(pas) {
  position = modulo(position + pas, fonds.length);
  afficher();
}
$("precedent").addEventListener("click", () => aller(-1));
$("suivant").addEventListener("click", () => aller(1));

/* --- Les boîtes blanches --- */

/* Couleur et place au hasard, en évitant si possible l'en-tête, les vignettes
   et les autres boîtes */
function placer(boite) {
  boite.style.borderColor = auHasard(COULEURS);
  boite.style.left = boite.style.top = "0";
  const haut = $("mail").getBoundingClientRect().bottom + 10;
  const autres = [...document.querySelectorAll(".nav img, .nav span, .cadre")]
    .filter(e => e !== boite && !e.hidden)
    .map(e => e.getBoundingClientRect());
  let x, y;
  for (let essai = 0; essai < 50; essai++) {
    x = Math.random() * Math.max(0, innerWidth - boite.offsetWidth);
    y = haut + Math.random() * Math.max(0, innerHeight - haut - boite.offsetHeight);
    const libre = autres.every(r => x > r.right || x + boite.offsetWidth < r.left ||
      y > r.bottom || y + boite.offsetHeight < r.top);
    if (libre) break;
  }
  boite.style.left = x + "px";
  boite.style.top = y + "px";
}

/* Déplacer une boîte à la souris (ou au doigt) */
function deplacable(boite) {
  let depart = null;
  boite.addEventListener("pointerdown", e => {
    boite.dataset.bouge = "";
    if (e.button !== 0 || e.target.closest("a")) return;
    e.preventDefault();
    depart = { x: e.clientX, y: e.clientY, gauche: boite.offsetLeft, haut: boite.offsetTop };
  });
  addEventListener("pointermove", e => {
    if (!depart) return;
    const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) boite.dataset.bouge = "oui";
    if (!boite.dataset.bouge) return;
    boite.style.left = Math.min(Math.max(0, depart.gauche + dx), innerWidth - boite.offsetWidth) + "px";
    boite.style.top = Math.min(Math.max(0, depart.haut + dy), innerHeight - boite.offsetHeight) + "px";
  });
  const lacher = () => { depart = null; };
  addEventListener("pointerup", lacher);
  addEventListener("pointercancel", lacher);
}
deplacable($("note"));

/* Collaborators / Websites : un clic ouvre ou ferme */
function cadre(bouton, boite, contenu) {
  boite.innerHTML = contenu;
  function basculer() {
    const ouvrir = boite.hidden;
    boite.hidden = !ouvrir;
    bouton.setAttribute("aria-expanded", String(ouvrir));
    if (ouvrir) placer(boite);
  }
  deplacable(boite);
  bouton.addEventListener("click", basculer);
  // Un clic ferme la boîte, sauf si on vient de la déplacer
  boite.addEventListener("click", e => {
    if (!e.target.closest("a") && !boite.dataset.bouge) basculer();
  });
}
cadre($("btn-collab"), $("cadre-collab"), TEXTE_COLLAB);
cadre($("btn-sites"), $("cadre-sites"), TEXTE_SITES);

/* --- Grand texte : les typos défilent dans l'ordre de la liste TYPOS --- */
const familles = TYPOS.map((typo, i) => {
  if (!/\.(ttf|otf|woff2?)$/i.test(typo)) return typo;
  const style = document.createElement("style");
  style.textContent = `@font-face { font-family: "typo-${i}"; src: url("${encodeURI(typo)}"); }`;
  document.head.appendChild(style);
  return `typo-${i}`;
});
let numeroTypo = 0;

/* Inclinaison maximale du grand texte, en degrés (0 = toujours droit) */
const ANGLE_MAX = 20;
let angle = 0;

/* Cherche la plus grande taille qui tient dans l'écran, même penchée */
function ajuster() {
  const boite = $("bio"), p = boite.querySelector("p");
  const marges = getComputedStyle(boite);
  const largeurMax = boite.clientWidth - parseFloat(marges.paddingLeft) - parseFloat(marges.paddingRight);
  const hauteurMax = boite.clientHeight - parseFloat(marges.paddingTop) - parseFloat(marges.paddingBottom);
  const radians = angle * Math.PI / 180;
  const cos = Math.cos(radians), sin = Math.abs(Math.sin(radians));
  const lignes = document.createRange();
  lignes.selectNodeContents(p);
  p.style.transform = "none";

  // Met le texte à une taille donnée et dit s'il tient dans l'écran
  function essayer(taille) {
    p.style.fontSize = taille + "px";
    p.style.width = largeurMax + "px";
    if (p.scrollWidth > p.clientWidth) return false;   // un mot est trop long
    // Le bloc prend la largeur de sa plus longue ligne : il est ainsi bien centré
    const rects = [...lignes.getClientRects()];
    const largeur = Math.max(...rects.map(r => r.right)) - Math.min(...rects.map(r => r.left));
    p.style.width = Math.ceil(largeur + 2 * parseFloat(getComputedStyle(p).paddingLeft)) + 1 + "px";
    const l = p.offsetWidth, h = p.offsetHeight;
    return l * cos + h * sin <= largeurMax && l * sin + h * cos <= hauteurMax;
  }

  let min = 10, max = 600;
  while (max - min > 1) {
    const milieu = (min + max) / 2;
    if (essayer(milieu)) min = milieu; else max = milieu;
  }
  essayer(min);
  p.style.transform = `rotate(${angle}deg)`;
}

async function ouvrirBio() {
  const typo = familles[numeroTypo];
  numeroTypo = (numeroTypo + 1) % familles.length;   // la suivante au prochain clic
  const p = $("bio").querySelector("p");
  p.textContent = BIO;
  angle = (Math.random() * 2 - 1) * ANGLE_MAX;   // un angle différent à chaque clic
  p.style.fontFamily = `"${typo}", serif`;
  await document.fonts.load(`100px "${typo}"`).catch(() => {});
  $("bio").hidden = false;
  $("nom").setAttribute("aria-expanded", "true");
  ajuster();
}
function fermerBio() {
  $("bio").hidden = true;
  $("nom").setAttribute("aria-expanded", "false");
}
$("nom").addEventListener("click", ouvrirBio);
$("bio").addEventListener("click", fermerBio);
addEventListener("resize", () => {
  if (!$("bio").hidden) ajuster();
  document.querySelectorAll(".nav img").forEach(dimensionner);
});

/* Clavier : flèches pour naviguer, Échap pour fermer le grand texte */
addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") aller(-1);
  if (e.key === "ArrowRight") aller(1);
  if (e.key === "Escape") fermerBio();
});

/* Si on tourne le téléphone ou change la forme de la fenêtre */
vertical.addEventListener("change", () => {
  choisirFonds();
  position = 0;
  afficher();
  document.querySelectorAll(".nav img").forEach(dimensionner);
});

afficher();
