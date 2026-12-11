# arsenegenet.com — site statique (FR + EN)

Fichiers : index.html / index-en.html, portfolio.html / portfolio-en.html, style.css, script.js,
favicon.svg, robots.txt, sitemap.xml, dossiers images/ et videos/.

## Mise en ligne (GitHub Pages)
1. Dans ton dépôt, GARDE le fichier CNAME et le dossier images/portfolio/ (vignettes du portfolio).
2. Copie tout le contenu de ce zip dans le dépôt (écrase les anciens fichiers, ajoute images/ et videos/ :
   les nouveaux dossiers se fusionnent avec l'existant).
3. Commit puis push sur main ; la mise à jour est visible après 1 à 2 minutes.

## Vignettes du portfolio attendues (images/portfolio/)
cordes-au-coeur, menteuses, thank-you-and-goodnight, les-filles-du-roy, guardians-of-the-land,
les-enfants-du-fleuve, le-serment-dhippocrate, go-north, adonis, couper-le-cordon, sweetgrass,
hyperlieux, tes-refait, ca-rec, moonwalk, sexy-soucis  (.jpg, format 16/9 conseillé).
Si une image manque, le titre du projet s'affiche à la place.

## Vidéos (videos/)
montage-fond-1280.mp4 (ordinateur), montage-fond-portrait.mp4 (téléphone), leurs posters, traineau.mp4 (bandeau).
Pour changer de montage : remplace ces fichiers en gardant les mêmes noms.

## Bandeau de photos
Dans index.html et index-en.html, section class="reel" : chaque photo est une balise <img>.
Les deux blocs "reel-set" doivent rester identiques (le second sert à la boucle sans coupure).

## Cache
Les vidéos et fichiers css/js sont versionnés (-v2, ?v=7) pour forcer les navigateurs à recharger. Tu peux supprimer de ton dépôt les anciens montage-fond-1280.mp4 et montage-fond-portrait.mp4.
lenis.min.js = défilement doux (bibliothèque Lenis, licence MIT).
