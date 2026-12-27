---
Titre : MON PREMIER PROJET HTML
Source : Cours STUDI
---
# Step 1 : Prise en mains de VS Code

# Step 2 : Présentation des workspaces
Sur la racine du disque (C:\ ; D:\ ; / ; ...), il est conseillé de créer un dossier `env`. Dans le dossier `env`, il est proposé de créer un dossier `workspace` qui contiendra l'ensemble des projets que l'on construit en  local.

# Step 3 : Présentation des balises principales
## Structure de base :
```html
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
</body>
</html>
```

## Les balises sémantiques
### La balise `<hearder>`
```html
<header>

</header>
```

### La balise `<nav>`
```html
<nav>

</nav>
```

### La balise `<main>`
```html
<main>

</main>
```

### la balise `<section>`
```html
<section>

</section>
```

### La balise `<article>`
```html
<article>

</article>
```

### La balise `<footer>`
```html
<footer>

</footer>
```

## Travail à faire pour la séance 2 :
### Énoncé
Le gérant de la boulangerie "Le Fournil" vous confie la création de son site. Vous démarrez par la page d'accueil : uniquement la structure, sans aucun style.
### Consignes
#### Step 1 : Créer le squelette du projet :
- Créez le dossier fournil
- Créer le fichier index.html avec le squelette HTML5 complet
- Donner pour titre de la page "Le Fournil — Boulangerie artisanale"
- Créez un header :
  - Créer un h1 (nom de la boulangerie)
  - Créer un nav avec trois liens factices (href="#" pour l'instant) :
    - Accueil, 
    - La carte, 
    - Contact.
- Créer un main :
  - Créez deux section : 
    - "Notre savoir-faire" :
      - h2 
      - un paragraphe de 2 phrases
    - "Nos produits phares" :
      - h2 
      - trois articles (pour chaque article) :
        - h3
        - une phrase
  - Créez un footer :
    - Indiquer une adresse fictive
    - les horaires
#### Step 2 : Commenter le code :
- Ajouter des commentaires HTML pour repérer chaque zone.
#### Step 3 : Vérifier visuellement son code :
- Ouvrir la page avec Live Server
- Inspecter la page (F12)
- Repérer le body et dépliez l'arbre.
#### Step 4 : Valider son travail :
- Valider le code sur (validator.w3.org)[validator.w3.org] 
  - onglet "Validate by direct input"

## Travail à faire pour la séance 3 :
### Enoncé :
Complétez le site du Fournil : la navigation devient fonctionnelle et vous créez la page « La carte » avec produits, photos et tarifs.

### Consignes :
#### Step 1 :
Dans img/, placez 3 images libres de droits ([Unsplash](https://unsplash.com/fr), [Pexels](https://www.pexels.com/fr-fr/)), redimensionnées à ~800 px de large.

#### Step 2 :
Créez carte.html en dupliquant le squelette et le header/footer de index.html.

#### Step 3 :
Dans les deux pages, transformez la navigation en ul de li contenant des liens vers index.html, carte.html, contact.html.

#### Step 4 :
Sur index.html :
- ajoutez une image avec figure/figcaption dans « Notre savoir-faire », 
- ajouter un lien externe vers un site de votre choix s'ouvrant dans un nouvel onglet.

#### Step 5 :
Sur carte.html : 
- un h2 « Nos pains », une liste des 3 pains avec leur photo (alt soigné) ;
- un h2 « Tarifs » avec un tableau (colonnes : Produit, Format, Prix) de 4 lignes minimum et un caption.
- Ajoutez un lien d'ancre en haut de page « Voir les tarifs » pointant vers l'id du titre « Tarifs ».
- Vérifiez que tous les liens fonctionnent et que les images s'affichent.

### Pour s'amuser :
[https://flexboxfroggy.com/#fr](https://flexboxfroggy.com/#fr)

## Travail à faire pour la séance 4 :
### Énoncé :
Donnez au site du Fournil son identité visuelle : couleurs chaudes, typographie soignée, boîtes bien espacées.

### Consignes :
#### Step 1 :
- Créez css/style.css et liez-le aux trois pages.
- En tête de feuille :
  - règle box-sizing, 
  - root avec 4 variables (--creme, --brun, --dore, --texte).
- Style du body :
  - font-family sans-serif,
  - line-height: 1.6,
  - fond crème,
  - texte foncé,
  - marges à 0.
- Titres :
  - h1, h2 :
    - avec une police serif (ex. Georgia),
    - couleur brune ;
  - h2 :
    - avec une bordure basse dorée.
- Liens :
  - sans soulignement dans le nav,
  - couleur qui change au survol (:hover)
  - couleur qui change au focus clavier (:focus-visible).
- Créez une classe `.produit` appliquée aux articles :
  - padding: 1.5rem,
  - bordure fine,
  - border-radius,
  - margin-bottom,
  - fond blanc.
- Header :
  - fond brun,
  - texte crème,
  - padding.
- Footer :
  - fond foncé,
  - texte centré.
#### Step 2 :
Dans les outils de développement, inspectez un .produit et repérez le schéma du modèle de boîte.
> [!NOTE]
> Pour comprendre les tailles en CSS : [Comprendre les tailles pour le CSS](https://codebeautify.org/rem-to-px-converter)
>
