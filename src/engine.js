import { gameScript } from './script.js';

class DialogueManager {
    constructor() {
        this.box = document.getElementById('dialogue-box');
        this.speakerEl = document.getElementById('speaker-name');
        this.textEl = document.getElementById('dialogue-text');
        this.nextIndicator = document.getElementById('next-indicator');
        this.isTyping = false;
        this.fullText = "";
        this.typingSpeed = 30; // ms per char
        this.timeoutId = null;
    }

    show(speaker, text) {
        this.box.classList.remove('hidden');
        this.speakerEl.textContent = speaker;
        this.speakerEl.style.display = speaker === "NA" || speaker === "SYSTEM" ? "none" : "block"; // Hide name for narration
        this.fullText = text;
        this.textEl.textContent = "";
        this.isTyping = true;
        this.nextIndicator.style.display = 'none';

        this.typeWriter(0);
    }

    typeWriter(index) {
        if (index < this.fullText.length) {
            this.textEl.textContent += this.fullText.charAt(index);
            this.timeoutId = setTimeout(() => this.typeWriter(index + 1), this.typingSpeed);
        } else {
            this.isTyping = false;
            this.nextIndicator.style.display = 'block';
        }
    }

    complete() {
        if (this.isTyping) {
            clearTimeout(this.timeoutId);
            this.textEl.textContent = this.fullText;
            this.isTyping = false;
            this.nextIndicator.style.display = 'block';
            return true; // Completed just now
        }
        return false; // Was already complete
    }

    hide() {
        this.box.classList.add('hidden');
    }
}

class SceneManager {
    constructor() {
        this.bgLayer = document.getElementById('background-layer');
        this.charLayer = document.getElementById('character-layer');
        this.transitionOverlay = document.getElementById('transition-overlay');
    }

    setBackground(url) {
        if (url.startsWith('assets/')) {
            // Check if file exists logic could go here, or just set it
            this.bgLayer.style.backgroundImage = `url('${url}')`;
        } else {
            this.bgLayer.style.backgroundColor = url;
            this.bgLayer.style.backgroundImage = 'none';
        }
    }

    updateCharacters(charList) {
        this.charLayer.innerHTML = ''; // Clear existing
        if (!charList) return;

        charList.forEach(char => {
            const img = document.createElement('img');
            img.src = char.image;
            img.className = `character-sprite ${char.id}`;
            img.alt = char.id;

            // Positioning logic
            let styleLeft = '50%';
            if (char.pos === 'left') styleLeft = '20%';
            if (char.pos === 'right') styleLeft = '80%';
            if (char.pos === 'far-right') styleLeft = '90%';

            img.style.position = 'absolute';
            img.style.left = styleLeft;
            img.style.bottom = '0';
            img.style.transform = 'translateX(-50%)'; // Center pivot

            // Animations
            if (char.animation === 'slide-in-right') {
                img.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    img.style.transform = 'translateX(-50%)';
                }, 50);
            }

            // Error handling for missing images (Placeholder)
            img.onerror = () => {
                img.src = ''; // Clear broken link
                img.classList.add(`placeholder-${char.id}`); // Add placeholder class
                img.style.backgroundColor = this.getPlaceholderColor(char.id);
                img.style.width = '200px';
                img.style.height = '400px';
            }

            this.charLayer.appendChild(img);
        });
    }

    getPlaceholderColor(id) {
        const colors = { duri: 'brown', angel: 'gold', yeori: 'pink', doby: 'black' };
        return colors[id] || 'grey';
    }

    async fadeTransition(callback) {
        this.transitionOverlay.classList.add('active');
        await new Promise(r => setTimeout(r, 500));
        callback();
        await new Promise(r => setTimeout(r, 100)); // Brief pause
        this.transitionOverlay.classList.remove('active');
    }
}

export class GameEngine {
    constructor() {
        this.dialogueFn = new DialogueManager();
        this.sceneFn = new SceneManager();

        this.currentSceneId = null;
        this.dialogueIndex = 0;
        this.currentDialogueData = [];
        this.waitingForChoice = false;

        this.ui = {
            landingPage: document.getElementById('landing-page'),
            gameContainer: document.getElementById('game-container'),
            // playBtn handled in initListeners via ID lookup
            choiceOverlay: document.getElementById('choice-overlay'),
            choiceContainer: document.getElementById('choice-container')
        };

        this.initListeners();
    }

    initListeners() {
        // Start Buttons (Hero & Bottom Teaser)
        const startIds = ['play-btn', 'play-btn-bottom'];
        startIds.forEach(id => {
            const btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', () => {
                    this.startGame();
                });
            }
        });

        // Click to advance dialogue
        document.getElementById('ui-layer').addEventListener('click', (e) => {
            // Ignore clicks on buttons
            if (e.target.tagName === 'BUTTON' || e.target.classList.contains('choice-btn')) return;
            // if (this.currentSceneId === "title_screen") return; // Deprecated check

            this.advance();
        });

        // Scroll Reveal Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

        // Leaf Generation
        this.startLeafEffect();
    }

    startLeafEffect() {
        // Create leaves periodically
        setInterval(() => {
            if (document.hidden) return; // Optimization
            const leaf = document.createElement('div');
            leaf.classList.add('leaf');
            leaf.style.left = Math.random() * 100 + 'vw';
            leaf.style.animationDuration = (Math.random() * 5 + 5) + 's'; // 5-10s
            leaf.style.opacity = Math.random() * 0.5 + 0.3;
            document.body.appendChild(leaf);

            // Cleanup
            setTimeout(() => leaf.remove(), 10000);
        }, 1500);
    }

    startGame() {
        // Hide Landing Page
        this.ui.landingPage.style.display = 'none';

        // Show Game Container
        this.ui.gameContainer.classList.remove('hidden');

        // Ensure body background is black for game mode
        document.body.style.backgroundColor = '#000';
        document.body.style.display = 'flex'; // Revert to flex for centering
        document.body.style.justifyContent = 'center';
        document.body.style.alignItems = 'center';
        document.body.style.overflow = 'hidden'; // Stop scrolling

        // Start Script
        this.loadScene('scene_1_intro');
    }

    loadScene(sceneId) {
        const sceneData = gameScript[sceneId];
        if (!sceneData) {
            console.error(`Scene ${sceneId} not found!`);
            return;
        }

        this.currentSceneId = sceneId;
        this.dialogueIndex = 0;
        this.currentDialogueData = sceneData.dialogue || [];
        this.waitingForChoice = false;

        // Update visuals
        this.sceneFn.fadeTransition(() => {
            if (sceneData.background) this.sceneFn.setBackground(sceneData.background);
            if (sceneData.characters) this.sceneFn.updateCharacters(sceneData.characters);
            this.showCurrentDialogue();
        });
    }

    showCurrentDialogue() {
        if (this.dialogueIndex >= this.currentDialogueData.length) {
            this.onSceneEnd();
            return;
        }

        const line = this.currentDialogueData[this.dialogueIndex];

        if (line.type === 'effect') {
            // Handle effects without showing text box
            this.handleEffect(line);
            this.dialogueIndex++;
            this.showCurrentDialogue();
            return;
        }

        this.dialogueFn.show(line.speaker, line.text);
    }

    handleEffect(effect) {
        if (effect.name === 'shake') {
            document.body.style.animation = 'shake 0.5s';
            setTimeout(() => document.body.style.animation = '', 500);
        }
        // Add more effects here
    }

    advance() {
        // If typing, complete it properly
        if (this.dialogueFn.complete()) return;

        if (this.waitingForChoice) return;

        this.dialogueIndex++;
        this.showCurrentDialogue();
    }

    onSceneEnd() {
        const sceneData = gameScript[this.currentSceneId];

        // Check for choices
        if (sceneData.choices) {
            this.showChoices(sceneData.choices);
            return;
        }

        // Check for next scene
        if (sceneData.next) {
            this.loadScene(sceneData.next);
        } else {
            // Game Over or End
            this.dialogueFn.show("SYSTEM", "Game Over / Demo End");
        }
    }

    showChoices(choices) {
        this.waitingForChoice = true;
        this.ui.choiceContainer.innerHTML = '';
        this.ui.choiceOverlay.classList.remove('hidden');

        choices.forEach(choice => {
            const btn = document.createElement('div');
            btn.className = 'choice-btn';
            btn.textContent = choice.text;
            btn.onclick = () => {
                this.ui.choiceOverlay.classList.add('hidden');
                this.waitingForChoice = false;
                this.loadScene(choice.next);
            };
            this.ui.choiceContainer.appendChild(btn);
        });
    }
}
