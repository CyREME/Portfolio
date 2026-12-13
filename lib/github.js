const GITHUB_USERNAME = 'CyREME';
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 heure

// Métadonnées enrichies (FR/EN) pour les dépôts sans description sur GitHub
const CURATED_REPOS = {
    'Projet-PCA': {
        badge: 'L3 CDA · C / GTK3',
        description: {
            fr: 'Application bureau en C et GTK3 de comparaison de textes par blocs et détection de similitudes (projet universitaire L3).',
            en: 'Desktop C & GTK3 application for block-level text comparison and similarity detection (L3 university project).'
        },
        tags: ['C', 'GTK3', 'Linux', 'Algorithmique']
    },
    'GSB-IHM-Web': {
        badge: 'BTS SIO · PHP / SQL',
        description: {
            fr: 'Application web PHP / SQL (PDO) de saisie et de suivi sécurisés des fiches de frais médicaux avec rôles visiteur, comptable et admin.',
            en: 'Secure PHP / SQL (PDO) web application for medical expense report tracking with visitor, accountant and admin roles.'
        },
        tags: ['PHP', 'MySQL', 'PDO', 'Web']
    },
    'GSB_IHM': {
        badge: 'BTS SIO · Client Lourd',
        description: {
            fr: 'Client lourd Windows en VB.NET pour la gestion et le suivi des fiches de frais des visiteurs médicaux (projet GSB).',
            en: 'Windows desktop client in VB.NET for managing and tracking medical visitors expense reports (GSB project).'
        },
        tags: ['VB.NET', 'Desktop', 'SQL']
    },
    'Projet-Stage': {
        badge: 'Stage · Cotrans',
        description: {
            fr: 'Portail web intranet (Nexus) centralisant les utilitaires d’assistance informatique, aide à la gestion de mots de passe et annuaire interne.',
            en: 'Internal IT support web portal (Nexus) centralizing helpdesk utilities, password helper and internal directory.'
        },
        tags: ['JavaScript', 'HTML/CSS', 'Intranet']
    },
    'Projet-Docker': {
        badge: 'Infra · DevOps',
        description: {
            fr: 'Infrastructure multi-sites NexiCloud : WordPress / WooCommerce, réplication MySQL & ProxySQL, Kubernetes (HPA) et GitLab conteneurisé.',
            en: 'Multi-site NexiCloud infrastructure: WordPress / WooCommerce, MySQL replication & ProxySQL, Kubernetes (HPA) and containerized GitLab.'
        },
        tags: ['Docker', 'Kubernetes', 'MySQL', 'Nginx']
    },
    'Journal-Auto-GAS': {
        badge: 'Automatisation',
        description: {
            fr: 'Script Google Apps Script générant automatiquement un journal quotidien et des résumés structurés dans Google Docs.',
            en: 'Google Apps Script automation providing an auto-generated daily diary and summary updates in Google Docs.'
        },
        tags: ['JavaScript', 'Google Apps Script', 'Automatisation']
    },
    'Portfolio': {
        badge: 'Web · Node.js',
        description: {
            fr: 'Portfolio personnel e-cellier.fr développé avec Node.js, Express et EJS, déployé automatiquement sur Infomaniak via GitHub Actions.',
            en: 'Personal portfolio e-cellier.fr built with Node.js, Express and EJS, auto-deployed to Infomaniak via GitHub Actions.'
        },
        tags: ['Node.js', 'Express', 'EJS', 'CI/CD']
    },
    'Pixel_Retry': {
        badge: 'Java',
        description: {
            fr: 'Jeu vidéo 2D développé en Java avec gestion des collisions, boucles de jeu et système de réessai rapide.',
            en: '2D arcade game built in Java featuring collision handling, game loop and quick-retry mechanics.'
        },
        tags: ['Java', 'POO', 'Jeu 2D']
    },
    'RPG_Game': {
        badge: 'Java · POO',
        description: {
            fr: 'Mini-RPG développé en Java mettant en œuvre la programmation orientée objet (personnages, combats et inventaire).',
            en: 'Mini-RPG built in Java applying object-oriented programming (characters, combat and inventory).'
        },
        tags: ['Java', 'POO']
    }
};

// Dépôts à masquer (ex. README de profil ou projets abandonnés)
const HIDDEN_REPOS = new Set(['CyREME', 'Pixel_Retry', 'RPG_Game']);

// Fallback statique si l'API GitHub est momentanément inaccessible
const FALLBACK_REPOS = [
    { name: 'Projet-PCA', language: 'C', stargazers_count: 0, html_url: 'https://github.com/CyREME/Projet-PCA', updated_at: '2026-12-06T00:00:00Z' },
    { name: 'GSB-IHM-Web', language: 'PHP', stargazers_count: 0, html_url: 'https://github.com/CyREME/GSB-IHM-Web', updated_at: '2026-04-27T00:00:00Z' },
    { name: 'GSB_IHM', language: 'Visual Basic .NET', stargazers_count: 0, html_url: 'https://github.com/CyREME/GSB_IHM', updated_at: '2026-04-28T00:00:00Z' },
    { name: 'Projet-Stage', language: 'JavaScript', stargazers_count: 0, html_url: 'https://github.com/CyREME/Projet-Stage', updated_at: '2026-02-20T00:00:00Z' },
    { name: 'Projet-Docker', language: 'Dockerfile', stargazers_count: 0, html_url: 'https://github.com/CyREME/Projet-Docker', updated_at: '2025-12-01T00:00:00Z' },
    { name: 'Journal-Auto-GAS', language: 'JavaScript', stargazers_count: 0, html_url: 'https://github.com/CyREME/Journal-Auto-GAS', updated_at: '2026-02-20T00:00:00Z' },
    { name: 'Portfolio', language: 'JavaScript', stargazers_count: 0, html_url: 'https://github.com/CyREME/Portfolio', updated_at: '2026-02-13T00:00:00Z' }
];

let cache = {
    repos: null,
    fetchedAt: 0
};

function enrichRepo(repo, lang) {
    const curated = CURATED_REPOS[repo.name];
    const primaryLang = repo.language || 'Autre';
    const description = curated
        ? (curated.description[lang] || curated.description.fr)
        : (repo.description || (lang === 'en' ? 'Public repository available on GitHub.' : 'Dépôt public disponible sur GitHub.'));

    const tags = curated
        ? curated.tags
        : [primaryLang].filter(Boolean);

    return {
        name: repo.name,
        displayName: repo.name.replace(/[-_]/g, ' '),
        badge: curated ? curated.badge : primaryLang,
        language: primaryLang,
        description,
        tags,
        stars: repo.stargazers_count || 0,
        url: repo.html_url,
        updatedAt: repo.pushed_at || repo.updated_at
    };
}

async function getGitHubProjects(lang = 'fr') {
    const now = Date.now();
    if (!cache.repos || (now - cache.fetchedAt) > CACHE_TTL_MS) {
        try {
            const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`, {
                headers: { 'User-Agent': 'e-cellier-portfolio' },
                signal: AbortSignal.timeout(4000)
            });
            if (response.ok) {
                const data = await response.json();
                if (Array.isArray(data) && data.length > 0) {
                    cache.repos = data.filter(r => !r.fork && !HIDDEN_REPOS.has(r.name));
                    cache.fetchedAt = now;
                }
            }
        } catch (err) {
            // Fallback silencieux si hors-ligne ou rate-limit
        }
    }

    const source = (cache.repos && cache.repos.length > 0) ? cache.repos : FALLBACK_REPOS;
    return source
        .filter(r => !HIDDEN_REPOS.has(r.name))
        .map(r => enrichRepo(r, lang));
}

module.exports = { getGitHubProjects };
