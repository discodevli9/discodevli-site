# Disco Devli — site vitrine

Utilisateur débutant : réponses en français, courtes et simples. Faire toutes les manips soi-même, lui donner seulement des étapes numérotées.
Méthode : 1 commit par étape, pas de tests, pas de README long, ne jamais lire node_modules. Infos manquantes → placeholder + A_FOURNIR.md.
Fin d'étape : 3 lignes de résumé + comment voir le résultat, puis attendre sa validation.

## Projet
Site de "Disco Devli" (discodevli17), animateur événementiel et cast physique de tournois Overwatch. Esprit/organisation inspirés d'overmaster.fr (sans rien copier).
Réseaux : https://beacons.ai/discodevli17

## Stack
Next.js (App Router) + TypeScript + Tailwind + GSAP/ScrollTrigger + Lenis + react-three-fiber. CMS Keystatic (/admin). Déploiement sur Vercel.

## Direction artistique
Fond noir profond, rouge vif (accent), argent métallique et or (titres/détails). Thème : boules à facettes (grosse boule 3D dans le Hero, qui réagit à la souris, reflets au fond).
Site dynamique : smooth scroll, reveal au scroll, glow rouge/or au survol, transitions de pages, curseur custom (desktop), marquee.
Mobile-first, 60 fps, prefers-reduced-motion, 3D et vidéos en lazy-load.

## Pages
1. Accueil : Hero + boule + texte exact du brief (animation sur scène/cast OVERWATCH, 6 ans d'expérience), boutons "Me contacter" / "Voir mes services", aperçus des sections.
2. Services : salons publics, salons pros, séminaires, scène esport, scène, stands (une carte animée chacune).
3. Expériences : titre, date, lieu, description, image, lien optionnel (via CMS).
4. Boutique : "Bientôt disponible" + teaser, prête pour une future intégration e-commerce.
5. Partenaires : barre défilante des logos, dans l'ordre de content/partenaires.json.
6. Réseaux : une carte par plateforme. Abonnés auto via API officielles (Twitch, YouTube), les autres en manuel avec date. Pas de scraping.
7. Live : pastille rouge dans le menu si live Twitch (API Helix côté serveur, cache 60 s), embed player + chat, sinon rediff/clips + "Me suivre". OAuth Twitch pour le chat.
8. Contact : simple (titre, formulaire nom/email/message, liens réseaux), pas de sur-déco.

## Contenu
Tout le contenu vient de content/*.json (édité via Keystatic : /admin -> /keystatic, config keystatic.config.ts), jamais écrit en dur. Site public dans app/(site), admin dans app/keystatic. Fichiers déposés par l'utilisateur : a_trier/ (ignoré par git).

À venir : onglet "Jeux" jouable hors-ligne (appli installable / PWA) — l'utilisateur en reparlera.
Musique : option A choisie (lecteur YouTube visible 200x200 min, règles YouTube).

## Étapes
a) squelette+nav+thème+smooth scroll, b) accueil+boule, c) services, d) expériences+partenaires+CMS, e) réseaux+live, f) boutique+contact + tuto Vercel.
