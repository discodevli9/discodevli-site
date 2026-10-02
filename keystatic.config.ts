import { config, fields, singleton } from "@keystatic/core";

// Interface d'édition (/admin) : chaque bloc correspond à un fichier de content/.
// En local, les modifications sont écrites directement dans les fichiers.
// En ligne, elles sont enregistrées dans GitHub (connexion GitHub obligatoire = page protégée).
const repo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

const image = (dossier: string, label: string) =>
  fields.image({ label, directory: dossier ? `public/images/${dossier}` : "public/images", publicPath: dossier ? `/images/${dossier}/` : "/images/" });

// Dimensions facultatives : si vides, la photo garde quand même son format d'origine
const dimensions = {
  largeur: fields.integer({ label: "Largeur (px, facultatif)" }),
  hauteur: fields.integer({ label: "Hauteur (px, facultatif)" }),
};

const texteRiche = (label: string) =>
  fields.text({ label, multiline: true, description: "Retour à la ligne = nouveau paragraphe. Entourer des mots de ** pour les mettre en rouge : **exemple**" });

export default config({
  // En ligne (ou pendant la configuration) : GitHub. Sur le PC : fichiers locaux.
  storage: repo && (process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_SETUP === "1") ? { kind: "github", repo } : { kind: "local" },
  ui: { brand: { name: "Disco Devli — Admin" } },
  singletons: {
    experiences: singleton({
      label: "Expériences",
      path: "content/experiences",
      format: { data: "json" },
      schema: {
        titre: fields.text({ label: "Sous-titre de la section" }),
        experiences: fields.array(
          fields.object({
            annee: fields.text({ label: "Année (sert à regrouper)", description: "Ex : 2026", validation: { isRequired: true } }),
            date: fields.text({ label: "Date affichée", description: "Ex : Mars 2025" }),
            titre: fields.text({ label: "Évènement", validation: { isRequired: true } }),
            role: fields.text({ label: "Mon rôle", description: "Ex : Host et commentateur professionnel" }),
            lieu: fields.text({ label: "Lieu" }),
            description: fields.text({ label: "Description (facultatif)", multiline: true }),
            logos: fields.array(image("partenaires", "Logo"), { label: "Logos de l'évènement / des marques" }),
            image: image("experiences", "Photo (facultatif)"),
            lien: fields.url({ label: "Lien (facultatif)" }),
          }),
          { label: "Expériences (dans chaque année, la première est affichée en premier)", itemLabel: (p) => `${p.fields.date.value} — ${p.fields.titre.value || "Nouvelle expérience"}` }
        ),
      },
    }),
    partenaires: singleton({
      label: "Partenaires / marques",
      path: "content/partenaires",
      format: { data: "json" },
      schema: {
        partenaires: fields.array(
          fields.object({
            nom: fields.text({ label: "Nom de la marque", validation: { isRequired: true } }),
            logo: image("partenaires", "Logo (PNG fond transparent idéalement)"),
          }),
          { label: "Marques (de la plus connue à la moins connue)", itemLabel: (p) => p.fields.nom.value || "Nouvelle marque" }
        ),
      },
    }),
    reseaux: singleton({
      label: "Mes réseaux",
      path: "content/reseaux",
      format: { data: "json" },
      schema: {
        intro: texteRiche("Phrase d'introduction"),
        plateformes: fields.array(
          fields.object({
            nom: fields.text({ label: "Nom" }),
            icone: fields.select({
              label: "Icône",
              options: ["twitch", "youtube", "tiktok", "instagram", "x"].map((v) => ({ label: v, value: v })),
              defaultValue: "instagram",
            }),
            lien: fields.url({ label: "Lien" }),
            abonnes: fields.integer({ label: "Nombre d'abonnés (à remplir à la main si pas automatique)" }),
            miseAJour: fields.text({ label: "Date de mise à jour", description: "Ex : 1 octobre 2026" }),
            auto: fields.checkbox({ label: "Mis à jour automatiquement (Twitch et YouTube seulement)", defaultValue: false }),
          }),
          { label: "Plateformes", itemLabel: (p) => p.fields.nom.value }
        ),
        twitchLogin: fields.text({ label: "Pseudo Twitch" }),
        youtubeChaineId: fields.text({ label: "Identifiant de la chaîne YouTube (commence par UC)" }),
      },
    }),
    boutique: singleton({
      label: "Boutique",
      path: "content/boutique",
      format: { data: "json" },
      schema: {
        accroche: fields.text({ label: "Accroche" }),
        texte: texteRiche("Texte"),
        dateOuverture: fields.text({ label: "Date d'ouverture (compte à rebours)", description: "Format : 2026-12-01T18:00:00+01:00" }),
        boutonAlerte: fields.text({ label: "Texte du bouton avant l'ouverture" }),
        lienAlerte: fields.url({ label: "Lien du bouton avant l'ouverture" }),
        lienBoutique: fields.url({ label: "Lien de la vraie boutique (Shopify, Stripe…) — à remplir à l'ouverture" }),
        produits: fields.array(
          fields.object({ nom: fields.text({ label: "Nom" }), prix: fields.text({ label: "Prix" }), image: image("boutique", "Photo") }),
          { label: "Produits en teaser", itemLabel: (p) => p.fields.nom.value }
        ),
      },
    }),
    contact: singleton({
      label: "Contact",
      path: "content/contact",
      format: { data: "json" },
      schema: {
        texte: fields.text({ label: "Phrase d'introduction" }),
        email: fields.text({ label: "Email affiché si l'envoi échoue (facultatif)" }),
      },
    }),
    accueil: singleton({
      label: "Accueil",
      path: "content/accueil",
      format: { data: "json" },
      schema: {
        surtitre: fields.text({ label: "Petit texte au-dessus du titre" }),
        titre: fields.text({ label: "Titre" }),
        texte: texteRiche("Présentation"),
        boutonContact: fields.text({ label: "Bouton contact" }),
        boutonServices: fields.text({ label: "Bouton services" }),
        titreMarques: fields.text({ label: "Titre au-dessus des marques" }),
        titreGalerie: fields.text({ label: "Titre de la galerie" }),
        mascotte: image("", "Mascotte"),
        moi: fields.object({ src: image("moi", "Ma photo détourée (PNG)"), alt: fields.text({ label: "Description de la photo" }), ...dimensions }, { label: "Ma silhouette" }),
        galerie: fields.array(
          fields.object({
            src: image("experiences", "Photo"),
            alt: fields.text({ label: "Description courte (accessibilité)" }),
            description: fields.text({ label: "Texte affiché en grand format", multiline: true }),
            logoEvenement: image("evenements", "Logo de l'évènement (facultatif)"),
            ...dimensions,
          }),
          { label: "Photos de l'accueil", itemLabel: (p) => p.fields.alt.value || "Photo" }
        ),
      },
    }),
    services: singleton({
      label: "Services",
      path: "content/services",
      format: { data: "json" },
      schema: {
        intro: texteRiche("Phrase d'introduction"),
        services: fields.array(
          fields.object({
            titre: fields.text({ label: "Titre" }),
            icone: fields.select({
              label: "Icône",
              options: [
                { label: "Foule", value: "foule" }, { label: "Badge", value: "badge" }, { label: "Micro", value: "micro" },
                { label: "Manette", value: "manette" }, { label: "Projecteur", value: "projecteur" }, { label: "Boule à facettes", value: "boule" },
              ],
              defaultValue: "micro",
            }),
            texte: fields.text({ label: "Texte", multiline: true }),
            photo: fields.object({ src: image("services", "Photo"), credit: fields.text({ label: "Crédit photo (facultatif)" }), ...dimensions }, { label: "Photo" }),
          }),
          { label: "Services", itemLabel: (p) => p.fields.titre.value || "Service" }
        ),
      },
    }),
    site: singleton({
      label: "Réglages du site (intro, citation, musique)",
      path: "content/site",
      format: { data: "json" },
      schema: {
        nom: fields.text({ label: "Nom" }),
        pseudo: fields.text({ label: "Pseudo" }),
        playlistYoutube: fields.text({ label: "Identifiant de la playlist YouTube", description: "La partie après list= dans le lien de la playlist" }),
        intro: fields.object({ question: fields.text({ label: "Question de l'entrée" }), consigne: fields.text({ label: "Consigne sous la question" }) }, { label: "Entrée Studio 17" }),
        navigation: fields.array(fields.object({ label: fields.text({ label: "Texte du menu" }), href: fields.text({ label: "Ancre (ne pas modifier)" }) }), { label: "Menu", itemLabel: (p) => p.fields.label.value }),
        citation: fields.object({ texte: fields.text({ label: "Citation", multiline: true }), source: fields.text({ label: "Source" }), legende: fields.text({ label: "Petite légende" }) }, { label: "Citation" }),
      },
    }),
  },
});
