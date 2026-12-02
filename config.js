// Réglages du hub Marché de Noël Atome3D
window.HUB_CONFIG = {
  shop: "https://atome3d.com",                       // boutique Shopify
  code: "NOEL26",                                    // code cadeau (réduction Shopify)
  gameUrl: "JUMPING-RAT-NOEL.html",                  // jeu (même dossier)
  stlUrl: "https://makerworld.com/fr/@Atome3D",      // FREE STL
  // ID numérique de la variante Shopify de chaque pack cadeau.
  // Laisser vide = le bouton applique juste le code (le client ajoute son pack lui-même).
  gifts: {
    1: { variants: ["59179144184189"] },   // Pack pin rouge + porte-clés Ratome
    2: { variants: ["59179127210365"] },   // Pack pin jaune + porte-clés lanière
    3: { variants: ["59179137859965"] },   // Pack pin vert + porte-clés plateau
    4: { variants: ["59179153293693"] }    // Pack pin bleu + stickers 10 ans
  }
};
