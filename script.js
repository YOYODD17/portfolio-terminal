document.addEventListener('DOMContentLoaded', () => {
    // --- SÉLECTION DES ÉLÉMENTS ---
    // Sections
    const heroSection = document.getElementById('hero-section');
    const projectsSection = document.getElementById('projects-section');
    const aboutSection = document.getElementById('about-section');
    const contactSection = document.getElementById('contact-section');
    const terminalSection = document.getElementById('terminal-section');

    // Boutons de navigation
    const exploreBtn = document.getElementById('explore-btn');
    const closeTerminalBtn = document.getElementById('close-terminal');
    const backToTerminalFromProjectsBtn = document.getElementById('back-to-terminal-from-projects-btn');
    const backToTerminalFromAboutBtn = document.getElementById('back-to-terminal-from-about-btn');
    const backToTerminalFromContactBtn = document.getElementById('back-to-terminal-from-contact-btn');

    // Éléments du terminal
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    
    // Conteneurs spécifiques
    const projectsScrollContainer = document.getElementById('horizontal-scroll-container');

    // --- VARIABLES GLOBALES ---
    const welcomeMessage = `INTERFACE SYSTÈME ACTIVE
Le mode de navigation diffère des sites classiques.

Utilisez le terminal pour accéder aux différentes sections.
Commandes disponibles :

→ projects

→ about

→ contact
Tapez une commande puis appuyez sur ENTRÉE.
Chaque commande lance une action.

Chaque entrée permet d’accéder à une nouvelle page.
En attente d’instruction...\n`;

    // --- FONCTIONS UTILES ---
    // Fonction pour masquer toutes les sections principales
    function hideAllMainSections() {
        heroSection.style.display = 'none';
        projectsSection.style.display = 'none';
        aboutSection.style.display = 'none';
        contactSection.style.display = 'none';
    }

    // Fonction pour afficher le terminal
    function showTerminal() {
        hideAllMainSections();
        terminalSection.style.display = 'flex';
        // Insérer le message de bienvenue si le terminal est vide
        if (terminalOutput.textContent === '') {
            terminalOutput.textContent = welcomeMessage;
        }
        terminalInput.focus();
    }

    // Fonction pour masquer le terminal
    function hideTerminal() {
        terminalSection.style.display = 'none';
        heroSection.style.display = 'flex'; // Revient à l'accueil
    }

    // --- GESTIONNAIRES D'ÉVÉNEMENTS ---

    // 1. Bouton "Explorer le système" (Accueil)
    exploreBtn.addEventListener('click', showTerminal);

    // 2. Bouton "Croix" pour fermer le terminal
    closeTerminalBtn.addEventListener('click', () => {
        hideTerminal();
        // Vider le terminal pour la prochaine fois
        terminalOutput.textContent = ''; 
        terminalInput.value = '';
    });

    // 3. Gestion de l'input du terminal (Touche "Entrée")
    terminalInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            terminalInput.value = ''; // Effacer la saisie

            // Afficher la commande tapée dans la sortie
            terminalOutput.textContent += `guest@portfolio:~$ ${command}\n`;

            // Traiter la commande
            handleCommand(command);

            // Scroller vers le bas automatiquement
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
            terminalInput.focus();
        }
    });

    // 4. Fonction de traitement des commandes
    function handleCommand(command) {
        let response = '';

        switch (command) {
            case '':
                // Ne rien faire pour une commande vide
                break;
            case 'projects':
                response = 'Initialisation du module [PROJETS]...\n[ACCÈS AUTORISÉ]\nRedirection en cours...\n';
                // Petit délai avant d'afficher la page
                setTimeout(() => {
                    terminalSection.style.display = 'none';
                    hideAllMainSections();
                    projectsSection.style.display = 'flex';
                }, 500);
                break;
            case 'about':
                response = 'Accès au dossier [À PROPOS]...\n[TENTATIVE DE CONNEXION AU NOYAU CENTRAL... OK.]\nDossier déclassifié. Affichage en cours...\n';
                // Petit délai avant d'afficher la page
                setTimeout(() => {
                    terminalSection.style.display = 'none';
                    hideAllMainSections();
                    aboutSection.style.display = 'flex';
                }, 500);
                break;
            case 'contact':
                response = 'Initialisation du module [CONTACT]...\n[TENTATIVE DE CONNEXION AU SERVEUR SECURE_MAIL... OK.]\nProtocole de communication ouvert.\n';
                // Petit délai avant d'afficher la page
                setTimeout(() => {
                    terminalSection.style.display = 'none';
                    hideAllMainSections();
                    contactSection.style.display = 'flex';
                }, 500);
                break;
            case 'clear':
                terminalOutput.textContent = ''; // Effacer toute la sortie
                return; // Ne pas afficher de réponse
            case 'help':
                response = `Commandes disponibles :\n→ projects\n→ about\n→ contact\n→ clear (effacer le terminal)\n→ help (afficher cette aide)\n`;
                break;
            default:
                response = `Commande non reconnue : "${command}". Tapez 'help' pour la liste des commandes.\n`;
                break;
        }

        // Afficher la réponse dans la sortie
        terminalOutput.textContent += response;
    }

    // 5. Boutons "Retour" pour revenir au terminal depuis les pages
    backToTerminalFromProjectsBtn.addEventListener('click', showTerminal);
    backToTerminalFromAboutBtn.addEventListener('click', showTerminal);
    backToTerminalFromContactBtn.addEventListener('click', showTerminal);

    // --- SCROLL HORIZONTAL À LA MOLETTE ---
    const aboutScrollContainer = document.getElementById('about-scroll-container');

    if (projectsScrollContainer) {
        projectsScrollContainer.addEventListener('wheel', (event) => {
            if (event.deltaY !== 0) {
                event.preventDefault();
                projectsScrollContainer.scrollLeft += event.deltaY;
            }
        });
    }

    if (aboutScrollContainer) {
        aboutScrollContainer.addEventListener('wheel', (event) => {
            if (event.deltaY !== 0) {
                event.preventDefault();
                aboutScrollContainer.scrollLeft += event.deltaY;
            }
        });
    }

    // 6. Scroll horizontal à la molette sur la page Projets
    if (projectsScrollContainer) {
        projectsScrollContainer.addEventListener('wheel', (event) => {
            if (event.deltaY !== 0) {
                event.preventDefault();
                projectsScrollContainer.scrollLeft += event.deltaY;
            }
        });
    }
});