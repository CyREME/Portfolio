const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;
const fs = require('fs');

// Configuration de EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

// Route Accueil
app.get('/', (req, res) => {
    res.render('index', { pageTitle: 'Accueil' });
});

// Route pour la page A propos de moi
app.get('/a-propos', (req, res) => {
    res.render('a-propos', { pageTitle: 'A propos de moi' });
});

// Route pour la page Mentions Légales & RGPD
app.get('/rgpd', (req, res) => {
    res.render('rgpd', { pageTitle: 'Mentions Légales & RGPD' });
});

// Route pour la page listant tous les projets
app.get('/projets', (req, res) => {
    // On ajoute 'projets/' devant le nom du fichier
    res.render('projets/list-projets', { pageTitle: 'Mes Projets' });
});

// Route pour le menu principal E5
app.get('/projets/e5-bts-sio', (req, res) => {
    res.render('projets/e5-bts-sio/index', { pageTitle: 'Présentation E5' });
});

// Routes directes vers tes nouvelles pages
app.get('/projets/e5-bts-sio/ap1', (req, res) => {
    res.render('projets/e5-bts-sio/ap1', { pageTitle: 'AP - 1ère Année' });
});

app.get('/projets/e5-bts-sio/ap2', (req, res) => {
    res.render('projets/e5-bts-sio/ap2', { pageTitle: 'AP - 2ème Année' });
});

app.get('/projets/e5-bts-sio/st1', (req, res) => {
    res.render('projets/e5-bts-sio/st1', { pageTitle: 'Stage 1 - Electric Plus' });
});

app.get('/projets/e5-bts-sio/st2', (req, res) => {
    res.render('projets/e5-bts-sio/st2', { pageTitle: 'Stage 2 - Cotrans' });
});

// --- GESTION DES ARTICLES ---

// Notre "base de données" d'articles
const mesArticles = [
    {
        id: 'article-test', // Doit correspondre au nom du fichier HTML (sans le .html)
        titre: 'Mon premier article de veille',
        resume: 'Un petit résumé pour donner envie de lire cet article très intéressant.',
        image: '/img/default-article.jpg' // Tu pourras mettre une vraie image plus tard
    }
    // Tu pourras ajouter d'autres articles ici en les séparant par des virgules
];

// Route 1 : Afficher la liste des articles (Les cartes)
app.get('/articles', (req, res) => {
    res.render('articles/list-articles', {
        pageTitle: 'Mes Articles',
        articles: mesArticles
    });
});

// Route 2 : Afficher un article dynamique
app.get('/article/:id', (req, res) => {
    const articleId = req.params.id;
    // On cherche l'article dans notre tableau
    const article = mesArticles.find(a => a.id === articleId);

    if (!article) {
        return res.redirect('/articles'); // Si l'article n'existe pas, on redirige
    }

    // On va lire le fichier HTML correspondant
    const cheminFichier = path.join(__dirname, 'views', 'articles', 'contenu', `${articleId}.html`);
    
    fs.readFile(cheminFichier, 'utf8', (err, data) => {
        let contenuHtml = "";
        if (err) {
            contenuHtml = "<p>Le contenu de cet article est introuvable.</p>";
        } else {
            contenuHtml = data;
        }

        // On envoie le tout au template
        res.render('articles/detail-article', {
            pageTitle: article.titre,
            article: article,
            contenuBrut: contenuHtml
        });
    });
});

app.listen(port, () => {
    console.log(`Serveur démarré sur le port ${port}`);
})
