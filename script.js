let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 2;
let currentSerie = '';


const allQuestions = {
  "serie1": [
    {"question": "En PHP, quelle fonction est utilisée pour afficher du texte ?", "options": ["echo", "print_r", "var_dump", "Toutes"], "answer": "echo"},
    {"question": "Quel symbole commence une variable en PHP ?", "options": ["&", "$", "!", "#"], "answer": "$"},
    {"question": "En Java, quelle est la méthode principale ?", "options": ["start()", "main()", "init()", "run()"], "answer": "main()"},
    {"question": "Quel mot-clé définit une classe en Python ?", "options": ["def", "class", "struct", "object"], "answer": "class"},
    {"question": "Comment commente-t-on une ligne en Python ?", "options": ["//", "/*", "#", "--"], "answer": "#"},
    {"question": "En PHP, quel opérateur concatène des chaînes ?", "options": ["+", ".", "&", ","], "answer": "."},
    {"question": "Java est un langage...", "options": ["Compilé", "Interprété", "Les deux", "Aucun"], "answer": "Les deux"},
    {"question": "En Python, comment crée-t-on une liste ?", "options": ["[]", "{}", "()", "<>"], "answer": "[]"},
    {"question": "Quelle extension pour un fichier Java ?", "options": [".java", ".class", ".js", ".jv"], "answer": ".java"},
    {"question": "En PHP, '===' vérifie quoi ?", "options": ["Valeur", "Type", "Valeur et Type", "Adresse"], "answer": "Valeur et Type"},
    {"question": "Quel mot-clé pour hériter en Java ?", "options": ["implements", "extends", "inherits", "using"], "answer": "extends"},
    {"question": "En Python, 'len()' sert à quoi ?", "options": ["Longueur", "Largeur", "Lien", "Lecture"], "answer": "Longueur"},
    {"question": "PHP signifie initialement...", "options": ["Personal Home Page", "Preprocessed Hypertext", "Private Page", "Public Page"], "answer": "Personal Home Page"},
    {"question": "En Java, 'int' est un...", "options": ["Objet", "Type primitif", "Interface", "Package"], "answer": "Type primitif"},
    {"question": "Python : quel bloc gère les erreurs ?", "options": ["try/except", "try/catch", "if/else", "error/handle"], "answer": "try/except"},
    {"question": "En PHP, '$_GET' est une...", "options": ["Fonction", "Superglobale", "Constante", "Classe"], "answer": "Superglobale"},
    {"question": "Java : 'final' sur une variable signifie...", "options": ["Modifiable", "Constante", "Statique", "Privée"], "answer": "Constante"},
    {"question": "Python : 'range(5)' génère combien de nombres ?", "options": ["4", "5", "6", "Infini"], "answer": "5"},
    {"question": "PHP : quelle balise ouvre le code ?", "options": ["<?php", "<script>", "<%", "<?code"], "answer": "<?php"},
    {"question": "Java : quel outil compile le code ?", "options": ["java", "javac", "jar", "javadoc"], "answer": "javac"}
  ],
  "serie2": [
    {"question": "Quelle est la capitale du Mali ?", "options": ["Bamako", "Kayes", "Mopti", "Ségou"], "answer": "Bamako"},
    {"question": "Quel fleuve traverse le Congo ?", "options": ["Nil", "Congo", "Niger", "Zambèze"], "answer": "Congo"},
    {"question": "Quelle est la capitale du Sénégal ?", "options": ["Dakar", "Saint-Louis", "Thiès", "Ziguinchor"], "answer": "Dakar"},
    {"question": "En Guinée, quelle est la monnaie ?", "options": ["Franc CFA", "Franc Guinéen", "Euro", "Dollar"], "answer": "Franc Guinéen"},
    {"question": "Quel pays est surnommé 'Pays de la Teranga' ?", "options": ["Mali", "Sénégal", "Guinée", "Congo"], "answer": "Sénégal"},
    {"question": "Le mont Nimba se trouve en...", "options": ["Mali", "Guinée", "Sénégal", "Congo"], "answer": "Guinée"},
    {"question": "Quelle est la capitale de la RDC ?", "options": ["Brazzaville", "Kinshasa", "Lubumbashi", "Goma"], "answer": "Kinshasa"},
    {"question": "Quel pays a pour devise 'Un Peuple, Un But, Une Foi' ?", "options": ["Sénégal", "Mali", "Guinée", "Tous les trois"], "answer": "Tous les trois"},
    {"question": "Le port d'Ebolowa est au...", "options": ["Congo", "Mali", "Sénégal", "Aucun"], "answer": "Aucun"},
    {"question": "Quelle est la capitale de la République du Congo ?", "options": ["Kinshasa", "Brazzaville", "Pointe-Noire", "Dolisie"], "answer": "Brazzaville"},
    {"question": "Le lac Débo se trouve au...", "options": ["Mali", "Sénégal", "Guinée", "Congo"], "answer": "Mali"},
    {"question": "Quel pays est frontalier du Mali au Nord ?", "options": ["Algérie", "Sénégal", "Guinée", "Niger"], "answer": "Algérie"},
    {"question": "La Casamance est une région du...", "options": ["Mali", "Sénégal", "Guinée", "Congo"], "answer": "Sénégal"},
    {"question": "Conakry est une ville...", "options": ["Côtière", "Enclavée", "Désertique", "Montagneuse"], "answer": "Côtière"},
    {"question": "Quel pays possède la plus grande forêt d'Afrique ?", "options": ["Mali", "Sénégal", "Guinée", "Congo"], "answer": "Congo"},
    {"question": "L'empire du Mali a été fondé par...", "options": ["Soundiata Keïta", "Samory Touré", "Béhanzin", "Chaka Zulu"], "answer": "Soundiata Keïta"},
    {"question": "Le monument de la Renaissance est à...", "options": ["Bamako", "Dakar", "Conakry", "Kinshasa"], "answer": "Dakar"},
    {"question": "Quelle est la langue officielle de ces 4 pays ?", "options": ["Anglais", "Français", "Portugais", "Espagnol"], "answer": "Français"},
    {"question": "Le Fouta-Djalon est en...", "options": ["Mali", "Sénégal", "Guinée", "Congo"], "answer": "Guinée"},
    {"question": "Quel pays n'a pas d'accès à la mer ?", "options": ["Sénégal", "Guinée", "Mali", "Congo"], "answer": "Mali"}
  ],
  "serie3": [
    {"question": "Quelle commande Linux liste les fichiers ?", "options": ["ls", "cd", "mkdir", "rm"], "answer": "ls"},
    {"question": "Sous Windows, quel raccourci pour copier ?", "options": ["Ctrl+X", "Ctrl+C", "Ctrl+V", "Ctrl+Z"], "answer": "Ctrl+C"},
    {"question": "Quel est le noyau de Windows ?", "options": ["Linux", "NT", "Unix", "DOS"], "answer": "NT"},
    {"question": "Commande Linux pour créer un dossier ?", "options": ["touch", "mkdir", "rmdir", "mv"], "answer": "mkdir"},
    {"question": "Le 'root' sous Linux est le...", "options": ["Super-utilisateur", "Invité", "Fichier", "Dossier"], "answer": "Super-utilisateur"},
    {"question": "Extension d'un exécutable Windows ?", "options": [".sh", ".exe", ".bat", ".msi"], "answer": ".exe"},
    {"question": "Commande Linux pour voir le chemin actuel ?", "options": ["pwd", "whoami", "top", "df"], "answer": "pwd"},
    {"question": "Navigateur par défaut de Windows 10/11 ?", "options": ["IE", "Edge", "Chrome", "Firefox"], "answer": "Edge"},
    {"question": "Commande Linux pour supprimer un fichier ?", "options": ["del", "rm", "erase", "kill"], "answer": "rm"},
    {"question": "Le gestionnaire de tâches Windows s'ouvre avec...", "options": ["Ctrl+Alt+Suppr", "Ctrl+Maj+Echap", "Les deux", "Aucun"], "answer": "Les deux"},
    {"question": "Sous Linux, '/' représente...", "options": ["Home", "Root (racine)", "User", "Bin"], "answer": "Root (racine)"},
    {"question": "Quel système utilise 'sudo' ?", "options": ["Windows", "Linux", "macOS", "Linux & macOS"], "answer": "Linux & macOS"},
    {"question": "Windows : commande pour tester le réseau ?", "options": ["ping", "ipconfig", "netstat", "Toutes"], "answer": "Toutes"},
    {"question": "Linux : commande pour changer les permissions ?", "options": ["chown", "chmod", "chgrp", "umask"], "answer": "chmod"},
    {"question": "Windows : quel outil édite le registre ?", "options": ["regedit", "cmd", "powershell", "control"], "answer": "regedit"},
    {"question": "Linux : quel symbole pour le dossier personnel ?", "options": ["/", "~", ".", ".."], "answer": "~"},
    {"question": "Windows : quel système de fichiers par défaut ?", "options": ["FAT32", "NTFS", "EXT4", "APFS"], "answer": "NTFS"},
    {"question": "Linux : commande pour lire un fichier ?", "options": ["cat", "ls", "cd", "cp"], "answer": "cat"},
    {"question": "Windows : invite de commande moderne ?", "options": ["CMD", "PowerShell", "Terminal", "Bash"], "answer": "PowerShell"},
    {"question": "Linux : commande pour éditer en console ?", "options": ["nano", "vi", "vim", "Toutes"], "answer": "Toutes"}
  ]
};

function startQuiz(serieId) {
    currentSerie = serieId;

    questions = [...allQuestions[serieId]].sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0;
    
    showScreen('quiz-screen');
    loadQuestion();
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 10;
    updateTimerUI();
    
    const q = questions[currentQuestionIndex];
    document.getElementById('current-question-num').innerText = currentQuestionIndex + 1;
    document.getElementById('question-text').innerText = q.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.classList.add('option-btn');
        btn.onclick = () => selectOption(opt, btn);
        optionsContainer.appendChild(btn);
    });
    
    document.getElementById('next-btn').style.display = 'none';
    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoFail();
        }
    }, 1000);
}

function updateTimerUI() {
    const timerText = document.getElementById('timer-text');
    const timerCircle = document.getElementById('timer-circle');
    timerText.innerText = timeLeft;
    
   
    if (timeLeft === 10) {
        timerCircle.style.borderColor = '#2ecc71'; 
        timerCircle.style.color = '#2ecc71';
    } else if (timeLeft === 5) {
        timerCircle.style.borderColor = '#f39c12'; 
        timerCircle.style.color = '#f39c12';
    } else {
        timerCircle.style.borderColor = '#e74c3c'; 
        timerCircle.style.color = '#e74c3c';
    }
}

function selectOption(selected, btn) {
    clearInterval(timer);
    const q = questions[currentQuestionIndex];
    const allBtns = document.querySelectorAll('.option-btn');
    
    allBtns.forEach(b => b.classList.add('disabled'));
    
    if (selected === q.answer) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
       
        allBtns.forEach(b => {
            if (b.innerText === q.answer) b.classList.add('correct');
        });
    }
    
    document.getElementById('next-btn').style.display = 'block';
   
    setTimeout(nextQuestion, 1000);
}

function autoFail() {
    const q = questions[currentQuestionIndex];
    const allBtns = document.querySelectorAll('.option-btn');
    
    allBtns.forEach(b => {
        b.classList.add('disabled');
        if (b.innerText === q.answer) b.classList.add('correct');
    });
    
    document.getElementById('next-btn').style.display = 'block';
    setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    showScreen('result-screen');
    document.getElementById('final-score').innerText = score;
    
    let appreciation = "";
    if (score === 20) appreciation = "Excellent ! Vous êtes un expert.";
    else if (score >= 15) appreciation = "Très bien ! Belle performance.";
    else if (score >= 10) appreciation = "Bien, mais peut mieux faire.";
    else appreciation = "À améliorer. Continuez à apprendre !";
    
    document.getElementById('appreciation').innerText = appreciation;
}

function resetQuiz() {
    showScreen('home-screen');
}