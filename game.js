class Game {
    constructor() {
        this.player = {
            lvl: 1,
            exp: 0,
            score: 0,
            collection: [],
            activeMon: null,
            unlockedWorlds: [1]
        };

        this.gameState = 'splash'; // splash, world, battle, collection
        this.currentWorld = null;
        this.battleState = null;
        this.combo = 0;

        this.init();
    }

    init() {
        this.loadProgress();
        this.setupEventListeners();
        this.updateUI();
    }

    loadProgress() {
        const saved = localStorage.getItem('poketab_save');
        if (saved) {
            this.player = JSON.parse(saved);
        } else {
            // New Game - Give starter
            const starter = JSON.parse(JSON.stringify(MATHMONS['electric_1']));
            this.player.collection.push(starter);
            this.player.activeMon = starter;
            this.saveProgress();
        }
    }

    saveProgress() {
        localStorage.setItem('poketab_save', JSON.stringify(this.player));
    }

    setupEventListeners() {
        const addListener = (id, fn) => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('click', fn);
        };

        addListener('btn-start', () => this.switchScreen('world'));
        addListener('btn-home', () => this.switchScreen('world'));
        addListener('btn-collection', () => this.showCollection());
        addListener('btn-close-collection', () => this.switchScreen('world'));
        
        document.querySelectorAll('.world-card').forEach(card => {
            card.addEventListener('click', () => {
                const worldId = parseInt(card.dataset.world);
                if (this.player.unlockedWorlds.includes(worldId)) {
                    this.startBattle(worldId);
                }
            });
        });

        addListener('btn-attack', () => this.showMathProblem());
        addListener('btn-capture', () => this.tryCapture());
        addListener('btn-flee', () => this.switchScreen('world'));
    }

    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(`screen-${screenId}`).classList.add('active');
        this.gameState = screenId;
        this.updateUI();
    }

    updateUI() {
        // Update header stats
        document.getElementById('player-lvl').innerText = `LV. ${this.player.lvl}`;
        document.getElementById('player-score').innerText = `⭐ ${this.player.score}`;

        // Update world cards
        document.querySelectorAll('.world-card').forEach(card => {
            const worldId = parseInt(card.dataset.world);
            if (this.player.unlockedWorlds.includes(worldId)) {
                card.classList.remove('locked');
            } else {
                card.classList.add('locked');
            }
        });
    }

    showCollection() {
        const grid = document.getElementById('collection-grid');
        grid.innerHTML = '';
        this.player.collection.forEach(mon => {
            const card = document.createElement('div');
            card.className = 'mon-card box-retro';
            card.innerHTML = `
                <img src="${mon.sprite}" style="width: 50px;">
                <p>${mon.name}</p>
                <p>LV.${mon.lvl}</p>
            `;
            grid.appendChild(card);
        });
        this.switchScreen('collection');
    }

    startBattle(worldId) {
        this.currentWorld = WORLDS[worldId];
        const possibleMons = Object.values(MATHMONS).filter(m => m.type === this.currentWorld.operation && !m.id.includes('_2'));
        const enemyBase = possibleMons[Math.floor(Math.random() * possibleMons.length)];
        
        this.battleState = {
            enemy: JSON.parse(JSON.stringify(enemyBase)),
            player: this.player.activeMon,
            world: this.currentWorld
        };

        this.battleState.enemy.hp = this.battleState.enemy.maxHp;
        
        // UI Setup
        document.getElementById('enemy-name').innerText = this.battleState.enemy.name;
        document.getElementById('enemy-lvl').innerText = `Lvl ${this.battleState.enemy.lvl}`;
        document.getElementById('enemy-sprite').src = this.battleState.enemy.sprite;
        
        document.getElementById('active-mon-name').innerText = this.battleState.player.name;
        document.getElementById('active-mon-lvl').innerText = `Lvl ${this.battleState.player.lvl}`;
        document.getElementById('player-sprite').src = this.battleState.player.sprite;

        this.updateHP();
        this.setDialog(`Um ${this.battleState.enemy.name} selvagem apareceu!`);
        
        this.switchScreen('battle');
        document.getElementById('battle-actions').classList.remove('hidden');
        document.getElementById('math-input-container').classList.add('hidden');
        document.getElementById('btn-capture').disabled = true;
        this.combo = 0;
    }

    updateHP() {
        const enemyFill = document.getElementById('enemy-hp-fill');
        const playerFill = document.getElementById('player-hp-fill');
        
        const enemyPct = (this.battleState.enemy.hp / this.battleState.enemy.maxHp) * 100;
        const playerPct = (this.battleState.player.hp / this.battleState.player.maxHp) * 100;

        enemyFill.style.width = `${enemyPct}%`;
        playerFill.style.width = `${playerPct}%`;

        this.updateHPColor(enemyFill, enemyPct);
        this.updateHPColor(playerFill, playerPct);

        if (enemyPct < 40) {
            document.getElementById('btn-capture').disabled = false;
        }
    }

    updateHPColor(el, pct) {
        el.classList.remove('green', 'yellow', 'red');
        if (pct > 50) el.classList.add('green');
        else if (pct > 20) el.classList.add('yellow');
        else el.classList.add('red');
    }

    setDialog(text) {
        document.getElementById('dialog-text').innerText = text;
    }

    showMathProblem() {
        const op = this.currentWorld.operation;
        const [min, max] = this.currentWorld.range;
        let a = Math.floor(Math.random() * (max - min + 1)) + min;
        let b = Math.floor(Math.random() * (max - min + 1)) + min;
        let problem, answer;

        switch(op) {
            case 'soma':
                problem = `${a} + ${b} = ?`;
                answer = a + b;
                break;
            case 'subtracao':
                if (a < b) [a, b] = [b, a];
                problem = `${a} - ${b} = ?`;
                answer = a - b;
                break;
            case 'multiplicacao':
                problem = `${a} x ${b} = ?`;
                answer = a * b;
                break;
            case 'divisao':
                answer = a;
                a = a * b;
                problem = `${a} ÷ ${b} = ?`;
                break;
        }

        document.getElementById('math-problem').innerText = problem;
        
        // Generate options
        const options = [answer];
        while(options.length < 4) {
            const offset = Math.floor(Math.random() * 5) + 1;
            const wrong = Math.random() > 0.5 ? answer + offset : Math.max(0, answer - offset);
            if (!options.includes(wrong)) options.push(wrong);
        }
        options.sort(() => Math.random() - 0.5);

        const btnGrid = document.querySelector('.answer-grid');
        btnGrid.innerHTML = '';
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn-ans';
            btn.innerText = opt;
            btn.addEventListener('click', () => this.checkAnswer(opt, answer));
            btnGrid.appendChild(btn);
        });

        document.getElementById('battle-actions').classList.add('hidden');
        document.getElementById('math-input-container').classList.remove('hidden');
    }

    checkAnswer(selected, correct) {
        document.getElementById('math-input-container').classList.add('hidden');
        document.getElementById('battle-actions').classList.remove('hidden');

        if (selected === correct) {
            this.combo++;
            this.attackEnemy();
        } else {
            this.combo = 0;
            this.attackPlayer();
        }
    }

    attackEnemy() {
        this.setDialog(`${this.battleState.player.name} atacou!`);
        const sprite = document.getElementById('enemy-sprite');
        sprite.classList.add('flash');
        setTimeout(() => sprite.classList.remove('flash'), 500);

        const damage = 5 + Math.floor(this.player.lvl / 2);
        this.battleState.enemy.hp = Math.max(0, this.battleState.enemy.hp - damage);
        this.updateHP();

        if (this.battleState.enemy.hp <= 0) {
            this.winBattle();
        }
    }

    attackPlayer() {
        this.setDialog(`Errou! O inimigo contra-atacou!`);
        const sprite = document.getElementById('player-sprite');
        sprite.classList.add('shake');
        setTimeout(() => sprite.classList.remove('shake'), 500);

        const damage = 3 + Math.floor(this.battleState.enemy.lvl / 3);
        this.battleState.player.hp = Math.max(0, this.battleState.player.hp - damage);
        this.updateHP();

        if (this.battleState.player.hp <= 0) {
            this.loseBattle();
        }
    }

    tryCapture() {
        const hpPct = (this.battleState.enemy.hp / this.battleState.enemy.maxHp);
        const chance = (1 - hpPct) * 0.7 + (this.combo * 0.05);
        
        this.setDialog(`Lançando captura...`);
        document.getElementById('battle-actions').classList.add('hidden');

        setTimeout(() => {
            if (Math.random() < chance) {
                this.setDialog(`Você capturou ${this.battleState.enemy.name}!`);
                this.player.collection.push(this.battleState.enemy);
                this.saveProgress();
                setTimeout(() => this.switchScreen('world'), 1500);
            } else {
                this.setDialog(`O Mathmon escapou!`);
                document.getElementById('battle-actions').classList.remove('hidden');
                this.attackPlayer();
            }
        }, 1000);
    }

    winBattle() {
        this.setDialog(`${this.battleState.enemy.name} foi derrotado!`);
        this.player.score += 10;
        
        // XP and Level Up Logic for active mon
        this.battleState.player.exp = (this.battleState.player.exp || 0) + 50;
        
        if (this.battleState.player.exp >= 100) {
            this.battleState.player.lvl++;
            this.battleState.player.exp = 0;
            this.checkEvolution(this.battleState.player);
        }

        // Player Level Up
        this.player.exp += 20;
        if (this.player.exp >= 100) {
            this.player.lvl++;
            this.player.exp = 0;
            // Unlock next world
            const currentUnlocked = Math.max(...this.player.unlockedWorlds);
            if (currentUnlocked < 4) {
                this.player.unlockedWorlds.push(currentUnlocked + 1);
            }
        }

        this.saveProgress();
        setTimeout(() => {
            if (this.gameState !== 'evolution') {
                this.switchScreen('world');
            }
        }, 2000);
    }

    checkEvolution(mon) {
        const data = MATHMONS[mon.id];
        if (data && data.nextEvo && mon.lvl >= data.evoLvl) {
            this.startEvolution(mon, data.nextEvo);
        }
    }

    startEvolution(mon, nextId) {
        this.gameState = 'evolution';
        const nextData = MATHMONS[nextId];
        const overlay = document.getElementById('evolution-overlay');
        const before = document.getElementById('evo-before');
        const after = document.getElementById('evo-after');
        
        before.src = mon.sprite;
        after.src = nextData.sprite;
        
        overlay.classList.remove('hidden');
        before.classList.remove('hidden');
        after.classList.add('hidden');

        setTimeout(() => {
            before.classList.add('flash');
            setTimeout(() => {
                before.classList.add('hidden');
                after.classList.remove('hidden');
                after.classList.add('bounce');
                
                // Update mon data
                mon.id = nextId;
                mon.name = nextData.name;
                mon.maxHp = nextData.maxHp;
                mon.hp = mon.maxHp;
                
                document.getElementById('evo-msg').innerText = `Seu Mathmon evoluiu para ${nextData.name}!`;
                
                setTimeout(() => {
                    overlay.classList.add('hidden');
                    this.switchScreen('world');
                }, 3000);
            }, 2000);
        }, 1000);
    }

    loseBattle() {
        this.setDialog(`Seu Mathmon desmaiou!`);
        this.battleState.player.hp = this.battleState.player.maxHp; // Heal for next time
        setTimeout(() => this.switchScreen('world'), 2000);
    }
}

// Start Game
window.onload = () => {
    window.game = new Game();
};
