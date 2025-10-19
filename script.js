
        // Section 1: Animation d'erreur de message
        function simulateError() {
            const messageElem = document.getElementById('messageDemo');
            messageElem.textContent = 'H3llo';
            messageElem.classList.add('error');
            
            setTimeout(() => {
                messageElem.classList.remove('error');
                messageElem.classList.add('success');
                messageElem.textContent = '❌ Erreur détectée !';
            }, 1000);
            
            setTimeout(() => {
                messageElem.classList.remove('success');
                messageElem.textContent = 'Hello';
            }, 3000);
        }

        // Section 2: Animation de transmission pas à pas
        // Fonction pour faire la division binaire (XOR)
        function binaryDivision(dividend, divisor) {
            let remainder = dividend.substring(0, divisor.length);
            let idx = divisor.length;
            
            while (idx <= dividend.length) {
                if (remainder[0] === '1') {
                    let temp = '';
                    for (let i = 0; i < divisor.length; i++) {
                        temp += (remainder[i] === divisor[i]) ? '0' : '1';
                    }
                    remainder = temp;
                }
                
                if (idx < dividend.length) {
                    remainder = remainder.substring(1) + dividend[idx];
                } else {
                    remainder = remainder.substring(1);
                }
                idx++;
            }
            
            return remainder;
        }

        // Initialisation de l'animation au chargement de la page
        document.addEventListener('DOMContentLoaded', function() {
            const playBtn = document.getElementById('playAnimation');
            if (!playBtn) return;
            
            const msgInit = document.getElementById('msgInit');
            const msgRecv = document.getElementById('msgRecv');
            const arrow = document.getElementById('arrow');
            const crcResult = document.getElementById('crcResult');
            
            playBtn.addEventListener('click', () => {
                // Réinitialiser les éléments visuels
                msgInit.style.opacity = 0;
                msgRecv.style.opacity = 0;
                arrow.style.opacity = 0;
                msgInit.style.transform = 'translateX(-30px)';
                msgRecv.style.transform = 'translateX(30px)';
                crcResult.textContent = 'Résultat : ';
                crcResult.style.background = '';
                crcResult.style.border = '';
                crcResult.style.color = '';
                
                // Données initiales
                const messageInitial = '11010011101100';
                const crcGenere = '011';
                const messageRecu = '11010011101101'; // message corrompu
                const polynome = '1011'; // Polynôme CRC-3
                
                // Étape 1 : afficher message initial (de gauche)
                setTimeout(() => {
                    msgInit.style.opacity = 1;
                    msgInit.style.transform = 'translateX(0)';
                }, 500);
                
                // Étape 2 : afficher flèche
                setTimeout(() => {
                    arrow.style.opacity = 1;
                }, 2000);
                
                // Étape 3 : afficher message reçu (de droite) et vérifier CRC
                setTimeout(() => {
                    msgRecv.style.opacity = 1;
                    msgRecv.style.transform = 'translateX(0)';
                    
                    // Calcul du reste
                    const reste = binaryDivision(messageRecu, polynome);
                    console.log('Reste calculé :', reste);
                    
                    // Vérification plus robuste du reste
                    if (/^0+$/.test(reste) || reste === '') {
                        crcResult.textContent = 'Résultat : ✅ Message correct (reste = 0)';
                        crcResult.style.background = '#e8f5e9';
                        crcResult.style.border = '2px solid #4caf50';
                        crcResult.style.color = '#2e7d32';
                    } else {
                        crcResult.textContent = `Résultat : ❌ Message corrompu (reste = ${reste})`;
                        crcResult.style.background = '#ffebee';
                        crcResult.style.border = '2px solid #f44336';
                        crcResult.style.color = '#c62828';
                    }
                }, 3500);
            });
        });

        // Section 3: Étapes du calcul
        let currentStep = 0;
        const steps = [
            "Message original : 1101",
            "Polynôme générateur : 1011 (degré 3)",
            "Ajout de 3 zéros : 1101<strong style='color: #e74c3c;'>000</strong>",
            "Division binaire (XOR) : 1101000 ÷ 1011",
            "Reste obtenu (CRC) : <strong style='color: #667eea;'>100</strong>",
            "Message final : 1101<strong style='color: #27ae60;'>100</strong> ✅"
        ];

        function nextStep() {
            if (currentStep < steps.length) {
                document.getElementById('stepDisplay').innerHTML = steps[currentStep];
                currentStep++;
            } else {
                document.getElementById('stepDisplay').innerHTML = "✅ Calcul terminé !";
            }
        }

        function resetSteps() {
            currentStep = 0;
            document.getElementById('stepDisplay').innerHTML = "Cliquez sur 'Suivant' pour commencer";
        }

        // Section 4: Calcul CRC
        function xorBinary(a, b) {
            let result = '';
            for (let i = 0; i < b.length; i++) {
                result += (a[i] === b[i]) ? '0' : '1';
            }
            return result;
        }

        function modulo2Division(dividend, divisor) {
            let pick = dividend.substring(0, divisor.length);
            
            while (divisor.length <= dividend.length) {
                if (pick[0] === '1') {
                    pick = xorBinary(pick, divisor) + dividend[divisor.length];
                } else {
                    pick = xorBinary(pick, '0'.repeat(divisor.length)) + dividend[divisor.length];
                }
                
                pick = pick.substring(1);
                dividend = dividend.substring(1);
                
                if (dividend.length === 0) break;
            }
            
            return pick.substring(0, divisor.length - 1);
        }

        function calculateCRC() {
            const message = document.getElementById('messageInput').value.trim();
            const poly = document.getElementById('polyInput').value.trim();
            
            if (!message.match(/^[01]+$/) || !poly.match(/^[01]+$/)) {
                alert('Veuillez entrer uniquement des valeurs binaires (0 et 1)');
                return;
            }
            
            const extendedMsg = message + '0'.repeat(poly.length - 1);
            const crc = modulo2Division(extendedMsg, poly);
            const finalMsg = message + crc;
            
            document.getElementById('origMsg').textContent = message;
            document.getElementById('extMsg').textContent = extendedMsg;
            document.getElementById('crcValue').textContent = crc;
            document.getElementById('finalMsg').textContent = finalMsg;
            document.getElementById('crcResult2').style.display = 'block';
        }

        // Section 5: Vérification
        function verifyMessage() {
            const received = document.getElementById('receivedMsg').value.trim();
            const poly = document.getElementById('polyCheck').value.trim();
            
            if (!received.match(/^[01]+$/) || !poly.match(/^[01]+$/)) {
                alert('Veuillez entrer uniquement des valeurs binaires (0 et 1)');
                return;
            }
            
            const remainder = modulo2Division(received, poly);
            const resultDiv = document.getElementById('verifyResult');
            
            if (remainder === '0'.repeat(remainder.length)) {
                resultDiv.innerHTML = '<div class="alert alert-success">✅ Message valide ! Aucune erreur détectée.<br>Reste = 0</div>';
            } else {
                resultDiv.innerHTML = '<div class="alert alert-error">❌ Erreur détectée ! Le message est corrompu.<br>Reste = ' + remainder + ' (≠ 0)</div>';
            }
        }

        
        // Section 6: Technologies
        const techInfos = {
            'Ethernet': 'Ethernet utilise le CRC-32 pour vérifier l\'intégrité des trames réseau. Chaque paquet envoyé sur un réseau Ethernet contient un CRC-32 calculé sur les données, permettant de détecter les erreurs de transmission.',
            'USB': 'Le protocole USB utilise le CRC-16 pour garantir la fiabilité des transferts de données entre les périphériques et l\'ordinateur. Cela permet de détecter les erreurs causées par les interférences électromagnétiques.',
            'ZIP': 'Les fichiers ZIP utilisent le CRC-32 pour vérifier que les fichiers compressés n\'ont pas été corrompus. Lors de la décompression, le CRC est recalculé et comparé à la valeur stockée.',
            'QR': 'Les codes QR intègrent le CRC-CCITT pour assurer que le code peut être lu correctement même s\'il est partiellement endommagé ou sale. C\'est une des raisons pour lesquelles les codes QR sont si robustes.',
            'HDD': 'Les disques durs utilisent le CRC-32 pour vérifier l\'intégrité des données stockées. Chaque secteur contient un CRC qui permet de détecter les erreurs de lecture.',
            'Modem': 'Les modems utilisent le CRC-16 pour vérifier les données transmises sur les lignes téléphoniques. Cela permet de demander une retransmission en cas d\'erreur détectée.'
        };

        function showTechInfo(tech) {
            const infoDiv = document.getElementById('techInfo');
            infoDiv.innerHTML = '<strong>' + tech + ' :</strong> ' + techInfos[tech];
            infoDiv.style.display = 'block';
        }

        
        // ============================================
// CRC SNIPER GAME
// ============================================
let sniperTimer = null;
let sniperTimeLeft = 30;
let sniperScore = 0;
let sniperLevel = 1;
let sniperCombo = 0;
let sniperCurrentMessage = null;
let sniperErrorIndex = -1;
let sniperGameActive = false;

function startSniper() {
    // Réinitialiser
    sniperScore = 0;
    sniperLevel = 1;
    sniperCombo = 0;
    sniperTimeLeft = 30;
    sniperGameActive = true;
    
    document.getElementById('sniperFinalResult').style.display = 'none';
    document.getElementById('sniperGameArea').style.display = 'block';
    
    updateSniperStats();
    
    // Démarrer le timer
    clearInterval(sniperTimer);
    sniperTimer = setInterval(() => {
        sniperTimeLeft--;
        document.getElementById('sniperTimer').textContent = sniperTimeLeft;
        
        // Effet visuel quand le temps est presque écoulé
        if (sniperTimeLeft <= 10) {
            document.getElementById('sniperTimer').style.color = '#ff6b6b';
            if (sniperTimeLeft <= 5) {
                document.getElementById('sniperTimer').style.animation = 'pulse 0.5s ease infinite';
            }
        } else {
            document.getElementById('sniperTimer').style.color = '#fff';
            document.getElementById('sniperTimer').style.animation = 'none';
        }
        
        if (sniperTimeLeft <= 0) {
            endSniper();
        }
    }, 1000);
    
    // Générer le premier message
    generateSniperMessage();
}

function generateSniperMessage() {
    if (!sniperGameActive) return;
    
    // Longueur du message basée sur le niveau
    let messageLength = 8 + Math.floor(sniperLevel / 2) * 2;
    messageLength = Math.min(messageLength, 20); // Max 20 bits
    
    // Générer un message binaire aléatoire
    let originalMessage = '';
    for (let i = 0; i < messageLength; i++) {
        originalMessage += Math.random() > 0.5 ? '1' : '0';
    }
    
    // Polynôme fixe pour simplicité
    const poly = '1011';
    
    // Calculer le CRC correct
    const extendedMsg = originalMessage + '0'.repeat(poly.length - 1);
    const correctCRC = modulo2Division(extendedMsg, poly);
    const correctFullMessage = originalMessage + correctCRC;
    
    // Créer une copie et introduire UNE erreur aléatoire
    let corruptedMessage = correctFullMessage.split('');
    sniperErrorIndex = Math.floor(Math.random() * corruptedMessage.length);
    corruptedMessage[sniperErrorIndex] = corruptedMessage[sniperErrorIndex] === '0' ? '1' : '0';
    corruptedMessage = corruptedMessage.join('');
    
    sniperCurrentMessage = {
        original: originalMessage,
        correctCRC: correctCRC,
        correctFull: correctFullMessage,
        corrupted: corruptedMessage,
        errorIndex: sniperErrorIndex
    };
    
    displaySniperMessage();
}

function displaySniperMessage() {
    const m = sniperCurrentMessage;
    
    document.getElementById('sniperGameArea').innerHTML = `
        <div style="margin-bottom: 30px;">
            <div style="background: #e8f5e9; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 5px solid #4caf50;">
                <p style="margin: 0; color: #2e7d32; font-weight: bold; margin-bottom: 10px;">📤 Message original envoyé :</p>
                <p style="margin: 0; font-family: 'Courier New', monospace; font-size: 1.3em; color: #1b5e20;">
                    ${m.original}
                </p>
                <p style="margin: 15px 0 5px 0; color: #2e7d32; font-weight: bold;">CRC calculé :</p>
                <p style="margin: 0; font-family: 'Courier New', monospace; font-size: 1.3em; color: #1b5e20; background: #c8e6c9; padding: 10px; border-radius: 8px; display: inline-block;">
                    ${m.correctCRC}
                </p>
            </div>
            
            <div style="background: #ffebee; padding: 20px; border-radius: 10px; border-left: 5px solid #f44336;">
                <p style="margin: 0; color: #c62828; font-weight: bold; margin-bottom: 15px;">📥 Message reçu (avec erreur) :</p>
                <p style="margin: 10px 0; color: #c62828; font-size: 0.95em;">
                    ⚠️ Un bit a été modifié pendant la transmission ! Trouve-le ! ⚠️
                </p>
                <div style="margin: 20px 0; text-align: center; line-height: 2;">
                    ${m.corrupted.split('').map((bit, index) => 
                        `<span class="sniper-bit" onclick="checkSniperBit(${index})" data-index="${index}">${bit}</span>`
                    ).join('')}
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 20px; padding: 15px; background: #fff3cd; border-radius: 10px; border-left: 5px solid #ffc107;">
                <p style="margin: 0; color: #856404;">
                    🎯 <strong>Clique sur le bit erroné !</strong> Le CRC attendu est <code style="background: #ffc107; padding: 5px 10px; border-radius: 5px; color: #000;">${m.correctCRC}</code>
                </p>
            </div>
        </div>
    `;
}

function checkSniperBit(clickedIndex) {
    if (!sniperGameActive) return;
    
    const bits = document.querySelectorAll('.sniper-bit');
    const clickedBit = bits[clickedIndex];
    
    if (clickedIndex === sniperErrorIndex) {
        // CORRECT !
        clickedBit.classList.add('correct');
        sniperCombo++;
        
        // Calcul des points (bonus pour combo et vitesse)
        let points = 10 * sniperLevel;
        if (sniperCombo > 1) {
            points += sniperCombo * 5;
        }
        if (sniperTimeLeft > 20) {
            points += 10; // Bonus vitesse
        }
        
        sniperScore += points;
        
        // Feedback visuel
        showSniperFeedback(`🎯 Excellent ! +${points} points`, true);
        
        // Niveau suivant après 3 succès
        if (sniperCombo % 3 === 0) {
            sniperLevel++;
            sniperTimeLeft += 5; // Bonus de temps
            showSniperFeedback(`🆙 Niveau ${sniperLevel} ! +5 sec`, true);
        }
        
        updateSniperStats();
        
        // Message suivant après un délai
        setTimeout(() => {
            if (sniperGameActive) {
                generateSniperMessage();
            }
        }, 1500);
        
    } else {
        // FAUX !
        clickedBit.classList.add('wrong');
        sniperCombo = 0; // Reset combo
        sniperScore = Math.max(0, sniperScore - 5); // Pénalité
        
        showSniperFeedback('❌ Mauvais bit ! -5 points', false);
        updateSniperStats();
        
        // Retirer l'animation après
        setTimeout(() => {
            clickedBit.classList.remove('wrong');
        }, 600);
    }
}

function showSniperFeedback(message, isCorrect) {
    const color = isCorrect ? '#27ae60' : '#e74c3c';
    const emoji = isCorrect ? '✨' : '💥';
    
    // Créer un élément de feedback temporaire
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: ${color};
        color: white;
        padding: 30px 50px;
        border-radius: 20px;
        font-size: 1.8em;
        font-weight: bold;
        z-index: 9999;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        animation: ${isCorrect ? 'pulse' : 'shake'} 0.5s ease;
    `;
    feedback.textContent = `${emoji} ${message}`;
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 1500);
}

function updateSniperStats() {
    document.getElementById('sniperScore').textContent = sniperScore;
    document.getElementById('sniperLevel').textContent = sniperLevel;
    document.getElementById('sniperCombo').textContent = sniperCombo;
}

function endSniper() {
    clearInterval(sniperTimer);
    sniperGameActive = false;
    
    document.getElementById('sniperGameArea').style.display = 'none';
    document.getElementById('sniperFinalResult').style.display = 'block';
    
    // Déterminer le rang
    let rank = '';
    let emoji = '';
    if (sniperScore >= 500) {
        rank = 'Sniper Légendaire 👑';
        emoji = '👑🎯🔥';
    } else if (sniperScore >= 300) {
        rank = 'Tireur d\'élite 🎯';
        emoji = '🎯🔥';
    } else if (sniperScore >= 150) {
        rank = 'Chasseur Confirmé 🏹';
        emoji = '🏹⭐';
    } else if (sniperScore >= 50) {
        rank = 'Apprenti Sniper 🎪';
        emoji = '🎪✨';
    } else {
        rank = 'Débutant 🎯';
        emoji = '🎯';
    }
    
    document.getElementById('sniperFinalStats').innerHTML = `
        <div style="font-size: 3em; margin: 20px 0;">${emoji}</div>
        <p style="font-size: 1.5em; color: #ff6b6b; font-weight: bold; margin: 15px 0;">${rank}</p>
        <p style="margin: 10px 0;"><strong>Score Final :</strong> ${sniperScore} points</p>
        <p style="margin: 10px 0;"><strong>Niveau Atteint :</strong> ${sniperLevel}</p>
        <p style="margin: 10px 0;"><strong>Meilleur Combo :</strong> x${sniperCombo}</p>
    `;

}

// ============================================
// STORY MODE GAME - Aventure Narrative
// ============================================
const storyLevels = [
    {
        id: 1,
        title: "Premier Contact",
        description: "Les communications de base sont perturbées. Valide un simple message.",
        difficulty: "Facile",
        icon: "📡",
        message: "11010111",
        poly: "1011",
        story: "La station spatiale Alpha envoie son premier signal. Des interférences mineures sont détectées...",
        successMsg: "Excellent ! Les communications de base sont rétablies. L'équipage respire.",
        stars: 3
    },
    {
        id: 2,
        title: "Turbulences solaires",
        description: "Une tempête solaire augmente les interférences. Messages plus longs.",
        difficulty: "Moyen",
        icon: "☀️",
        message: "110100111011",
        poly: "1011",
        story: "Une éruption solaire massive approche ! Les particules chargées menacent nos transmissions...",
        successMsg: "Bravo ! Tu as maintenu le contact malgré les turbulences. L'équipage est en sécurité.",
        stars: 3
    },
    {
        id: 3,
        title: "Code d'urgence",
        description: "Signal de détresse ! Chaque bit compte.",
        difficulty: "Moyen",
        icon: "🚨",
        message: "1101001110110010",
        poly: "1011",
        story: "ALERTE ! Un astronaute dérive dans l'espace. Son signal vital doit être vérifié IMMÉDIATEMENT !",
        successMsg: "Tu as sauvé une vie ! Le signal était authentique. L'astronaute est secouru à temps.",
        stars: 3
    },
    {
        id: 4,
        title: "Données scientifiques",
        description: "Transmission de données critiques d'expériences.",
        difficulty: "Difficile",
        icon: "🔬",
        message: "11010011101100100",
        poly: "10011",
        story: "Des mois de recherche sont en jeu. Ces données sur la matière noire ne peuvent pas être perdues...",
        successMsg: "Incroyable ! Les données sont intactes. Une découverte majeure pour l'humanité !",
        stars: 3
    },
    {
        id: 5,
        title: "Mission finale",
        description: "La plus importante transmission : coordonnées de retour sur Terre.",
        difficulty: "Expert",
        icon: "🌍",
        message: "110100111011001001101",
        poly: "10011",
        story: "C'est le moment de vérité. Ces coordonnées ramèneront l'équipage à la maison... ou les perdront à jamais.",
        successMsg: "MISSION ACCOMPLIE ! L'équipage rentre sain et sauf. Tu es un héros !",
        stars: 3
    }
];

let storyProgress = {
    levelsCompleted: 0,
    starsEarned: 0,
    unlockedLevel: 1,
    currentLevel: null
};

function loadStoryProgress() {
    const saved = localStorage.getItem('storyProgress');
    if (saved) {
        storyProgress = JSON.parse(saved);
    }
    updateStoryProgressDisplay();
    renderLevelSelect();
}

function saveStoryProgress() {
    localStorage.setItem('storyProgress', JSON.stringify(storyProgress));
}

function renderLevelSelect() {
    const container = document.querySelector('#levelSelect div:last-child');
    if (!container) return;
    
    container.innerHTML = storyLevels.map(level => {
        const isUnlocked = level.id <= storyProgress.unlockedLevel;
        const isCompleted = level.id <= storyProgress.levelsCompleted;
        
        return `
            <div style="background: ${isUnlocked ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.3)'}; 
                        backdrop-filter: blur(10px); 
                        padding: 25px; 
                        border-radius: 15px; 
                        border: 2px solid ${isCompleted ? '#4caf50' : (isUnlocked ? 'rgba(100, 181, 246, 0.5)' : 'rgba(255,255,255,0.1)')}; 
                        transition: all 0.3s ease;
                        cursor: ${isUnlocked ? 'pointer' : 'not-allowed'};
                        opacity: ${isUnlocked ? '1' : '0.5'};"
                 ${isUnlocked ? `onclick="startStoryLevel(${level.id})"` : ''}
                 onmouseover="if(${isUnlocked}) { this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 30px rgba(100, 181, 246, 0.4)'; }"
                 onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='none';">
                <div style="font-size: 3em; text-align: center; margin-bottom: 15px;">${level.icon}</div>
                <h4 style="color: ${isUnlocked ? '#64b5f6' : '#999'}; text-align: center; margin-bottom: 10px;">
                    ${isUnlocked ? '' : '🔒 '} Niveau ${level.id}
                </h4>
                <h3 style="color: white; text-align: center; margin-bottom: 15px; font-size: 1.3em;">${level.title}</h3>
                <p style="color: rgba(255,255,255,0.8); text-align: center; font-size: 0.95em; line-height: 1.6;">
                    ${level.description}
                </p>
                <div style="text-align: center; margin-top: 15px;">
                    <span style="background: ${isUnlocked ? 'rgba(255, 193, 7, 0.3)' : 'rgba(255,255,255,0.1)'}; 
                                 padding: 8px 15px; 
                                 border-radius: 20px; 
                                 font-size: 0.9em;
                                 color: ${isUnlocked ? '#ffd54f' : '#999'};">
                        ${level.difficulty}
                    </span>
                </div>
                ${isCompleted ? '<div style="text-align: center; margin-top: 15px; font-size: 1.5em;">⭐⭐⭐</div>' : ''}
            </div>
        `;
    }).join('');
}

function startStoryLevel(levelId) {
    const level = storyLevels.find(l => l.id === levelId);
    if (!level || levelId > storyProgress.unlockedLevel) return;
    
    storyProgress.currentLevel = levelId;
    document.getElementById('storyMenu').style.display = 'none';
    
    displayStoryLevel(level);
}

function displayStoryLevel(level) {
    document.getElementById('storyPlayArea').style.display = 'block';
    document.getElementById('storyPlayArea').innerHTML = `
        <div style="background: rgba(255,255,255,0.95); padding: 25px; border-radius: 20px; color: #333; max-width: 900px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 20px;">
                <div style="font-size: 2.5em; margin-bottom: 10px;">${level.icon}</div>
                <h2 style="color: #667eea; margin-bottom: 8px; font-size: 1.6em;">Niveau ${level.id}: ${level.title}</h2>
                <div style="display: inline-block; background: linear-gradient(135deg, #ff9800, #f57c00); color: white; padding: 5px 15px; border-radius: 15px; font-size: 0.9em; font-weight: bold;">
                    ${level.difficulty}
                </div>
            </div>
            
            <div style="background: linear-gradient(135deg, #e3f2fd, #bbdefb); padding: 15px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #2196f3;">
                <p style="font-size: 0.95em; line-height: 1.5; color: #1565c0; font-style: italic; margin: 0;">
                    "${level.story}"
                </p>
            </div>
            
            <div style="background: #fff3e0; padding: 20px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #ff9800;">
                <h3 style="color: #e65100; margin-bottom: 12px; font-size: 1.2em;">🎯 Ta mission :</h3>
                <p style="color: #e65100; margin-bottom: 15px; font-size: 0.95em;">
                    Vérifie l'intégrité de ce message crucial en validant son CRC.
                </p>
                <div style="background: white; padding: 15px; border-radius: 8px; margin: 15px 0;">
                    <p style="margin: 0 0 10px 0; color: #666; font-weight: bold; font-size: 0.9em;">Message reçu :</p>
                    <div style="font-family: 'Courier New', monospace; font-size: 1.3em; color: #667eea; text-align: center; letter-spacing: 2px; margin: 12px 0; padding: 12px; background: #f0f4ff; border-radius: 8px; word-break: break-all;">
                        ${level.message}
                    </div>
                    <p style="margin: 10px 0 0 0; color: #666; font-weight: bold; text-align: center; font-size: 0.9em;">
                        Polynôme : <code style="background: #e8eaf6; padding: 5px 12px; border-radius: 6px; font-size: 1.1em; color: #667eea;">${level.poly}</code>
                    </p>
                </div>
            </div>
            
            <div style="text-align: center; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <button class="btn" onclick="checkStoryMessage(true, ${level.id})" style="background: linear-gradient(135deg, #27ae60, #229954); font-size: 1.1em; padding: 12px 30px;">
                    ✅ Message VALIDE
                </button>
                <button class="btn" onclick="checkStoryMessage(false, ${level.id})" style="background: linear-gradient(135deg, #e74c3c, #c0392b); font-size: 1.1em; padding: 12px 30px;">
                    ❌ Message CORROMPU
                </button>
            </div>
            
            <div id="storyLevelResult" style="margin-top: 20px;"></div>
        </div>
    `;
}
function checkStoryMessage(userAnswer, levelId) {
    const level = storyLevels.find(l => l.id === levelId);
    const reste = binaryDivision(level.message, level.poly);
    const isValid = (/^0+$/.test(reste) || reste === '');
    
    const resultDiv = document.getElementById('storyLevelResult');
    
    if (userAnswer === isValid) {
        if (levelId > storyProgress.levelsCompleted) {
            storyProgress.levelsCompleted = levelId;
            storyProgress.starsEarned += level.stars;
            storyProgress.unlockedLevel = Math.min(levelId + 1, storyLevels.length);
            saveStoryProgress();
            updateStoryProgressDisplay();
        }
        
        resultDiv.innerHTML = `
            <div style="background: linear-gradient(135deg, #d4edda, #c3e6cb); padding: 40px; border-radius: 20px; border: 3px solid #28a745; animation: pulse 0.6s ease;">
                <div style="font-size: 4em; text-align: center; margin-bottom: 20px; animation: float 2s ease-in-out infinite;">🎉</div>
                <h2 style="color: #155724; text-align: center; margin-bottom: 25px; font-size: 2em;">MISSION RÉUSSIE !</h2>
                <p style="font-size: 1.2em; line-height: 1.8; color: #155724; text-align: center; margin-bottom: 30px; font-style: italic;">
                    "${level.successMsg}"
                </p>
                <div style="text-align: center; font-size: 2em; margin: 25px 0;">
                    ⭐⭐⭐
                </div>
                <div style="text-align: center; background: rgba(255,255,255,0.7); padding: 20px; border-radius: 15px; margin: 25px 0;">
                    <p style="color: #155724; margin: 0; font-size: 1.1em;">
                        <strong>Récompenses :</strong> +${level.stars} étoiles | Niveau ${levelId + 1} débloqué ${levelId < storyLevels.length ? '🔓' : '👑'}
                    </p>
                </div>
                <div style="text-align: center; margin-top: 30px; display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    ${levelId < storyLevels.length ? 
                        `<button class="btn" onclick="startStoryLevel(${levelId + 1})" style="background: linear-gradient(135deg, #667eea, #764ba2); font-size: 1.3em; padding: 18px 45px;">
                            ➡️ Niveau suivant
                        </button>` :`<div style="width: 100%; text-align: center; padding: 20px;">
                            <h3 style="color: #ffd700; margin-bottom: 15px;">🏆 FÉLICITATIONS ! 🏆</h3>
                            <p style="color: #155724; font-size: 1.2em;">Tu as complété toutes les missions !</p>
                        </div>`
                    }
                    <button class="btn" onclick="returnToStoryMenu()" style="background: linear-gradient(135deg, #95a5a6, #7f8c8d); font-size: 1.3em; padding: 18px 45px;">
                        🏠 Retour au menu
                    </button>
                </div>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div style="background: linear-gradient(135deg, #f8d7da, #f5c6cb); padding: 40px; border-radius: 20px; border: 3px solid #dc3545; animation: shake 0.6s ease;">
                <div style="font-size: 3em; text-align: center; margin-bottom: 20px;">😔</div>
                <h2 style="color: #721c24; text-align: center; margin-bottom: 25px; font-size: 1.8em;">Mission échouée</h2>
                <p style="font-size: 1.1em; line-height: 1.8; color: #721c24; text-align: center; margin-bottom: 25px;">
                    ${isValid ? 
                        "Le message était <strong>VALIDE</strong> ! Le CRC correspondait parfaitement." :
                        `Le message était <strong>CORROMPU</strong> ! Le reste de la division était <code style="background: #fff; padding: 5px 10px; border-radius: 5px;">${reste}</code> (≠ 0)`
                    }
                </p>
                <div style="background: rgba(255,255,255,0.7); padding: 20px; border-radius: 15px; margin: 25px 0; border-left: 5px solid #ffc107;">
                    <p style="color: #856404; margin: 0; font-size: 1.05em;">
                        💡 <strong>Conseil :</strong> Effectue la division binaire pour vérifier si le reste est 0 (valide) ou non (corrompu).
                    </p>
                </div>
                <div style="text-align: center; margin-top: 30px; display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    <button class="btn" onclick="displayStoryLevel(storyLevels[${levelId - 1}])" style="background: linear-gradient(135deg, #3498db, #2980b9); font-size: 1.2em; padding: 15px 40px;">
                        🔄 Réessayer
                    </button>
                    <button class="btn" onclick="returnToStoryMenu()" style="background: linear-gradient(135deg, #95a5a6, #7f8c8d); font-size: 1.2em; padding: 15px 40px;">
                        🏠 Retour au menu
                    </button>
                </div>
            </div>
        `;
    }
}

function returnToStoryMenu() {
    document.getElementById('storyPlayArea').style.display = 'none';
    document.getElementById('storyPlayArea').innerHTML = '';
    document.getElementById('storyMenu').style.display = 'block';
    renderLevelSelect();
}

function updateStoryProgressDisplay() {
    document.getElementById('storyLevelsCompleted').textContent = storyProgress.levelsCompleted;
    document.getElementById('storyStars').textContent = storyProgress.starsEarned;
    document.getElementById('storyUnlocked').textContent = storyProgress.unlockedLevel;
}
function resetStoryProgress() {
    // Demander confirmation avant de réinitialiser
    if (!confirm('⚠️ Es-tu sûr de vouloir réinitialiser toute ta progression ?\n\nCela va :\n- Déverrouiller tous les niveaux\n- Réinitialiser ton score\n- Effacer tes étoiles\n\nCette action est irréversible !')) {
        return;
    }
    
    // Réinitialiser l'objet de progression
    storyProgress = {
        levelsCompleted: 0,
        starsEarned: 0,
        unlockedLevel: 1,
        currentLevel: null
    };
    
    // Supprimer du localStorage
    localStorage.removeItem('storyProgress');
    
    // Mettre à jour l'affichage
    updateStoryProgressDisplay();
    renderLevelSelect();
    
    // Feedback visuel
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #27ae60, #229954);
        color: white;
        padding: 40px 60px;
        border-radius: 20px;
        font-size: 1.5em;
        font-weight: bold;
        z-index: 99999;
        box-shadow: 0 15px 50px rgba(0,0,0,0.4);
        animation: pulse 0.6s ease;
        text-align: center;
    `;
    feedback.innerHTML = '✅<br>Progression réinitialisée !<br><small style="font-size: 0.7em; opacity: 0.9;">Tous les niveaux sont débloqués</small>';
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.style.transition = 'all 0.5s ease';
        feedback.style.opacity = '0';
        feedback.style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => feedback.remove(), 500);
    }, 2000);
    
    console.log('✅ Progression Story Mode réinitialisée');
}
// Initialiser tous les jeux au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎮 Initialisation des jeux CRC...');
    loadStoryProgress();
    console.log('✅ Tous les jeux sont prêts !');
});
    