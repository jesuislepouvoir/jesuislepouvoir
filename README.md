# Je suis le pouvoir

Site de l’association française JE SUIS LE POUVOIR, en HTML, CSS et JavaScript. Ouvrir `index.html` dans un navigateur. Les polices et illustrations sont locales. Aucune compilation à prévoir.

## Mettre à jour le site

- Les textes, les statuts des ateliers et les témoignages se trouvent dans `index.html`. Pour changer le nom d’un atelier, modifier aussi son attribut `data-topic` et le choix correspondant dans le formulaire.
- Le formulaire prépare un e-mail. La personne qui le remplit doit confirmer l’envoi dans sa messagerie. Le site ne conserve pas les messages.
- La page `soutien.html` est accessible par son adresse directe, sans lien dans le menu. Elle demande aux moteurs de recherche de ne pas l’indexer. Aucun paiement n’est activé. Une fois la collecte prête, ajouter le lien de paiement validé par l’association, tester le parcours, retirer la balise robots et ajouter un lien vers la page dans la navigation.
- Les [illustrations et leurs consignes de génération](docs/images.md) sont documentées séparément. Les licences de DM Sans et Fraunces sont dans `assets/fonts/`.

## Référencement et publication

Le site est publié à partir de la racine de `main` sur [GitHub Pages](https://jesuislepouvoir.github.io/jesuislepouvoir/). Les guides [pour les familles](ateliers-bien-etre-paris.html) et [pour les bénévoles et les structures](solidarite-paris.html) complètent les rubriques de l’accueil.

- Mettre à jour `sitemap.xml` lors de l’ajout ou du déplacement d’une page publique. Garder les URL canoniques, les liens de partage et les données structurées cohérents avec l’adresse publiée.
- Conserver le fichier de validation Google à la racine. Il permet à Search Console de vérifier la propriété du site.
- Garder `soutien.html` hors du sitemap tant que la collecte est en préparation.
