# SP Studio

Une appli web installable (PWA) qui réunit trois outils pour travailler tes titres Suno, directement sur ton PC :

- **Séparation et MIDI (StemRack)** : sépare un titre en voix, batterie, basse et instruments, détecte le tempo et la tonalité (code Camelot), et transcrit chaque partie en MIDI pour FL Studio ou Ableton.
- **Mastering** : préréglages par piste, assistant de mastering, export WAV avec contrôle du true peak.
- **Platines DJ** : deux platines avec scratch, formes d'onde, pads, effets, Groovepad, Beatmaker, Studio, et un cours de DJ en 12 leçons avec XP et badges.

Rien n'est envoyé en ligne : tout le calcul se fait dans le navigateur.

## Utilisation

1. Ouvre l'appli (lien GitHub Pages ci-dessous) dans Chrome ou Edge.
2. Clique sur **Installer l'appli** en haut à droite (ou sur l'icône d'installation dans la barre d'adresse).
3. Dans **Séparation et MIDI**, glisse un titre. Quand c'est fini :
   - **Envoyer au Mastering** charge les quatre pistes dans le Mastering ;
   - **Envoyer sur les Platines** ajoute le morceau, l'instru et l'a cappella (avec BPM et tonalité) dans « Mes fichiers » ;
   - **Tout télécharger (.zip)** donne les WAV et les MIDI pour ton logiciel de musique.

## Les deux moteurs de séparation

| Moteur | Qualité | Vitesse | Besoin |
|---|---|---|---|
| IA HTDemucs | Très bonne | Plusieurs minutes par titre sur un vieux PC | Modèle de 166 Mo, téléchargé une fois |
| Rapide, sans IA | Correcte (voix moins propre) | Moins d'une minute | Rien |

Si le moteur IA ne démarre pas (carte graphique trop ancienne, mémoire insuffisante), l'appli passe toute seule sur le processeur, puis sur le moteur rapide. Elle ne reste plus bloquée.

Le modèle IA est l'export ONNX de HTDemucs (Meta, licence MIT) publié par [StemSplitio/htdemucs-onnx](https://huggingface.co/StemSplitio/htdemucs-onnx).

## Mise en ligne avec GitHub Pages (gratuit)

1. Sur GitHub, ouvre le dépôt, puis **Settings › Pages**.
2. Dans **Build and deployment › Source**, choisis **Deploy from a branch**.
3. Choisis la branche **main** et le dossier **/ (root)**, puis **Save**.
4. Après une à deux minutes, l'appli est en ligne à l'adresse `https://xjapan007.github.io/sp-studio/`.

## Fichiers

- `index.html` : la coque (onglets, installation, envoi de pistes entre les modules)
- `stemrack.html` : séparation, tempo, tonalité et MIDI
- `mastering.html` : studio de mastering
- `platines.html` : platines DJ, Groove, Studio, cours
- `sp-bridge.js` : pont entre les modules et téléchargements
- `sw.js`, `manifest.webmanifest`, `icons/` : fonctionnement en appli installée et hors connexion
