# GG HUB — version simplifiée

Plateforme communautaire gaming de démonstration, réalisée en HTML, CSS et un peu de JavaScript.

## Pages
- `index.html` : accueil et présentation
- `catalogue.html` : catalogue avec recherche, filtre par genre et favoris
- `classement.html` : classement fictif
- `profil.html` : exemple de profil joueur
- `connexion.html` et `inscription.html` : maquettes de formulaires
- `parametres.html` : thème clair/sombre et informations de confidentialité

## Technologies
- HTML5
- CSS3
- JavaScript vanilla (un seul fichier `js/main.js`)
- Aucun framework JavaScript
- Aucun backend ni base de données

## Lancer le site
Ouvrir `index.html` dans un navigateur ou utiliser Live Server dans Visual Studio Code.

## JavaScript volontairement limité
Le fichier `js/main.js` ne gère que :
- l'ouverture du menu mobile ;
- le changement de thème ;
- la recherche et le filtre du catalogue ;
- l'ajout / retrait des favoris via LocalStorage.

Les pages, les cartes de jeux, le classement, le profil et les formulaires sont écrits directement en HTML. Les formulaires ne créent pas de vrai compte.
Le profil affiche les favoris du catalogue et permet aussi d'ajouter ou de retirer des jeux manuellement ; ces choix sont enregistrés dans le LocalStorage du navigateur. Les jeux manuels reconnus dans le catalogue sont cliquables et renvoient vers leur page ou leur carte du catalogue.

## Limites et sécurité
Ce site est une maquette Front-End. Il ne propose pas de vraie authentification et ne doit pas recevoir de vrais mots de passe ou informations personnelles. Les données LocalStorage sont modifiables depuis le navigateur. La validation HTML améliore l'expérience utilisateur mais ne remplace pas une validation serveur. Pour un hébergement public, activer HTTPS et définir une CSP adaptée.
