const TRANSLATIONS = {
    fr: {
        siteTitlePrefix: 'Portfolio Emeric Cellier',
        nav: {
            home: 'Accueil',
            projects: 'Mes Projets',
            about: 'À propos de moi',
            switchLabel: 'EN',
            switchTitle: 'Switch to English'
        },
        footer: {
            rights: '© 2026 - Emeric Cellier | ',
            rgpd: 'Mentions légales & RGPD'
        },
        home: {
            pageTitle: 'Accueil',
            welcome: 'Bienvenue',
            prefix: 'Ici vous trouverez ',
            words: [
                'mes projets.',
                'mon parcours.',
                'mes compétences.',
                'de quoi me contacter.'
            ]
        },
        projects: {
            pageTitle: 'Mes Projets',
            heading: 'Mes Réalisations',
            subtitle: 'Découvrez mes dossiers académiques, expériences professionnelles et projets open source importés depuis GitHub.',
            featuredBadge: 'BTS SIO',
            featuredTitle: 'Présentation E5',
            featuredSubtitle: 'Support et mise à disposition de services informatiques',
            featuredDesc: 'Ce dossier regroupe les situations professionnelles conçues durant mon BTS SIO SLAM et mes stages chez Electric Plus et Cotrans Automobile : automatisation Python, applications web PHP/SQL et portail intranet.',
            featuredTags: ['Expertise SLAM', 'Réalisations Stages'],
            featuredCta: 'Consulter le dossier',
            githubTitle: 'Projets GitHub',
            allFilter: 'Tous',
            viewRepo: 'Voir sur GitHub',
            updatedPrefix: 'Mis à jour le'
        },
        about: {
            pageTitle: 'À propos de moi',
            role: 'Étudiant L3 CDA · Web & DevOps',
            bio: "Passionné par la création de sites web et l'architecture logicielle, je vise un métier de développeur web / webmaster élargi vers le DevOps : concevoir, développer, déployer et faire évoluer des applications de bout en bout.",
            locationLabel: 'Localisation',
            locationValue: 'Brest, Finistère',
            phoneLabel: 'Téléphone',
            emailLabel: 'Email',
            skillsTitle: 'Compétences techniques',
            toolsTitle: 'Infrastructure & Outils',
            methodTitle: 'Méthodologie & Qualité',
            interestsTitle: 'Langues & Centres d’intérêt',
            skillWebLabel: 'Développement web : HTML5, CSS3, JavaScript, PHP, APIs REST, Responsive',
            skillDataLabel: 'Bases de données : SQL, MySQL / MariaDB, PostgreSQL, Modélisation',
            skillOtherLabel: 'Langages : Python, Java, C',
            toolsList: ['Docker', 'Kubernetes', 'Nginx', 'WordPress / WooCommerce', 'Git / GitHub', 'Linux (Bash)'],
            methodList: ['Analyse des besoins', 'Conception orientée objet', 'Tests', 'Sécurisation applicative'],
            interestsList: ['Français (natif)', 'Anglais (technique)', 'Nouvelles technologies', 'Cinéma · Jeux vidéo · Basket'],
            expTitle: 'Expériences Professionnelles',
            eduTitle: 'Parcours Scolaire',
            futureTitle: "Projet d'Avenir",
            experiences: [
                {
                    date: '2026',
                    period: 'Janv. – Févr. 2026 · Stage · La Réunion',
                    title: 'Développeur Web — Cotrans Automobile',
                    desc: "Recueil des besoins auprès du support informatique, conception et déploiement de Nexus (portail web intranet), module d'aide à la gestion de mots de passe et annuaire interne."
                },
                {
                    date: '2025',
                    period: 'Juil. – Août 2025 · CDD saisonnier',
                    title: 'Agent de propreté et d’hygiène — GSF (E.Leclerc)',
                    desc: 'Protocoles d’hygiène et de sécurité stricts ; rigueur, autonomie en horaires décalés et respect des cadences.'
                },
                {
                    date: '2025',
                    period: 'Mai – Juin 2025 · Stage · La Réunion',
                    title: 'Développeur Python / Automatisation — Electric Plus',
                    desc: 'Scripts Python mis en production pour automatiser le traitement des données de stocks, réduire les erreurs de saisie et fluidifier le circuit logistique.'
                },
                {
                    date: '2019',
                    period: 'Stage découverte',
                    title: 'Stagiaire — WALALI',
                    desc: 'Installation de produits domotiques.'
                }
            ],
            education: [
                {
                    date: '2026 – 2027',
                    title: 'Licence 3 Concepteur Développeur d’Applications (CDA)',
                    desc: 'Université de Bretagne Occidentale (UBO), Brest — architectures logicielles, génie logiciel, agile, sécurisation.'
                },
                {
                    date: '2024 – 2026',
                    title: 'BTS SIO — option SLAM',
                    desc: 'Lycée Charles de Foucauld, Brest — Solutions Logicielles et Applications Métiers.'
                },
                {
                    date: '2022 – 2024',
                    title: 'Licence Informatique',
                    desc: 'Université de La Réunion.'
                },
                {
                    date: '2021',
                    title: 'Baccalauréat Général',
                    desc: 'Lycée Le Verger, La Réunion — spécialités Mathématiques et NSI.'
                }
            ],
            career: {
                btsTitle: 'BTS SIO (SLAM)',
                btsSub: 'Charles de Foucauld · 2024 – 2026',
                btsBadge: 'Acquis',
                l3Title: 'L3 CDA — UBO Brest',
                l3Sub: 'Concepteur Développeur d’Applications · 2026 – 2027',
                l3Badge: 'En cours',
                m1Title: 'Master ILIADE',
                m1Sub: 'Ingénierie du logiciel & données environnementales (2 ans)',
                m2Title: 'Master SIIA',
                m2Sub: 'Systèmes Interactifs, Intelligents et Autonomes (2 ans)',
                targetBadge: 'Piste Master',
                orLabel: 'OU',
                masterChoiceLabel: 'Choix d’orientation (1 parmi 2)'
            }
        }
    },
    en: {
        siteTitlePrefix: 'Emeric Cellier Portfolio',
        nav: {
            home: 'Home',
            projects: 'Projects',
            about: 'About Me',
            switchLabel: 'FR',
            switchTitle: 'Passer en français'
        },
        footer: {
            rights: '© 2026 - Emeric Cellier | ',
            rgpd: 'Legal & Privacy'
        },
        home: {
            pageTitle: 'Home',
            welcome: 'Welcome',
            prefix: 'Here you will find ',
            words: [
                'my projects.',
                'my background.',
                'my tech stack.',
                'how to contact me.'
            ]
        },
        projects: {
            pageTitle: 'Projects',
            heading: 'My Projects',
            subtitle: 'Explore my academic case studies, internship work, and open-source repositories imported from GitHub.',
            featuredBadge: 'BTS SIO',
            featuredTitle: 'E5 Portfolio',
            featuredSubtitle: 'IT Services Support & Delivery',
            featuredDesc: 'This dossier gathers the professional projects built during my BTS SIO SLAM and internships at Electric Plus and Cotrans Automobile: Python automation, PHP/SQL web apps, and an internal support portal.',
            featuredTags: ['SLAM Track', 'Internships'],
            featuredCta: 'View dossier',
            githubTitle: 'GitHub Repositories',
            allFilter: 'All',
            viewRepo: 'View on GitHub',
            updatedPrefix: 'Updated on'
        },
        about: {
            pageTitle: 'About Me',
            role: 'L3 CDA Student · Web & DevOps',
            bio: 'Passionate about web development and software architecture, I aim for a full-stack web developer / DevOps-oriented role: designing, building, deploying, and maintaining applications end to end.',
            locationLabel: 'Location',
            locationValue: 'Brest, France',
            phoneLabel: 'Phone',
            emailLabel: 'Email',
            skillsTitle: 'Technical Skills',
            toolsTitle: 'Infrastructure & Tools',
            methodTitle: 'Methodology & Quality',
            interestsTitle: 'Languages & Interests',
            skillWebLabel: 'Web development: HTML5, CSS3, JavaScript, PHP, REST APIs, Responsive',
            skillDataLabel: 'Databases: SQL, MySQL / MariaDB, PostgreSQL, Modeling',
            skillOtherLabel: 'Languages: Python, Java, C',
            toolsList: ['Docker', 'Kubernetes', 'Nginx', 'WordPress / WooCommerce', 'Git / GitHub', 'Linux (Bash)'],
            methodList: ['Requirements analysis', 'OOP Design', 'Testing', 'App Security'],
            interestsList: ['French (Native)', 'English (Technical)', 'New technologies', 'Cinema · Gaming · Basketball'],
            expTitle: 'Work Experience',
            eduTitle: 'Education',
            futureTitle: 'Career Roadmap',
            experiences: [
                {
                    date: '2026',
                    period: 'Jan – Feb 2026 · Internship · Réunion Island',
                    title: 'Web Developer — Cotrans Automobile',
                    desc: 'Gathered requirements from IT support technicians, designed and deployed Nexus (internal intranet portal), built a password management helper and integrated an internal directory.'
                },
                {
                    date: '2025',
                    period: 'Jul – Aug 2025 · Seasonal Contract',
                    title: 'Hygiene & Facility Operative — GSF (E.Leclerc)',
                    desc: 'Strict hygiene & safety protocols, autonomy on early shifts and consistent pace.'
                },
                {
                    date: '2025',
                    period: 'May – Jun 2025 · Internship · Réunion Island',
                    title: 'Python / Automation Developer — Electric Plus',
                    desc: 'Production Python scripts automating stock data processing, reducing manual entry errors and streamlining logistics.'
                },
                {
                    date: '2019',
                    period: 'Discovery Internship',
                    title: 'Intern — WALALI',
                    desc: 'Home automation hardware installation.'
                }
            ],
            education: [
                {
                    date: '2026 – 2027',
                    title: 'B.Sc. (L3) Application Designer & Developer (CDA)',
                    desc: 'Université de Bretagne Occidentale (UBO), Brest — software architecture, software engineering, agile, security.'
                },
                {
                    date: '2024 – 2026',
                    title: 'BTS SIO — SLAM Track',
                    desc: 'Lycée Charles de Foucauld, Brest — Software Solutions & Business Applications.'
                },
                {
                    date: '2022 – 2024',
                    title: 'Computer Science Degree (L1–L2)',
                    desc: 'Université de La Réunion.'
                },
                {
                    date: '2021',
                    title: 'French Baccalauréat Général',
                    desc: 'Lycée Le Verger, Réunion Island — Mathematics & Computer Science (NSI).'
                }
            ],
            career: {
                btsTitle: 'BTS SIO (SLAM)',
                btsSub: 'Charles de Foucauld · 2024 – 2026',
                btsBadge: 'Completed',
                l3Title: 'L3 CDA — UBO Brest',
                l3Sub: 'Application Designer & Developer · 2026 – 2027',
                l3Badge: 'Current',
                m1Title: 'Master ILIADE',
                m1Sub: 'Software Engineering & Environmental Data (2 years)',
                m2Title: 'Master SIIA',
                m2Sub: 'Interactive, Intelligent & Autonomous Systems (2 years)',
                targetBadge: 'Master Option',
                orLabel: 'OR',
                masterChoiceLabel: 'Target track (choose 1 of 2)'
            }
        }
    }
};

function getTranslations(lang) {
    return TRANSLATIONS[lang === 'en' ? 'en' : 'fr'];
}

module.exports = { getTranslations };
