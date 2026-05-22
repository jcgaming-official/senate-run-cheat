(function () {
    if (window.DevMenuLoaded) return;
    window.DevMenuLoaded = true;

    const style = document.createElement('style');
    style.textContent = `
        @keyframes scrollCredits {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
        }
    `;
    document.head.appendChild(style);

    const menu = document.createElement('div');
    Object.assign(menu.style, {
        position: 'fixed',
        top: '15px',
        right: '15px',
        backgroundColor: 'rgba(20, 20, 20, 0.95)',
        color: 'white',
        borderRadius: '8px',
        zIndex: '2147483647',
        fontFamily: 'sans-serif',
        border: '1px solid gray',
        width: '220px',
        maxWidth: '90vw',
        boxSizing: 'border-box',
        overflow: 'hidden',
        boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
    });

    const header = document.createElement('div');
    Object.assign(header.style, {
        backgroundColor: '#333',
        padding: '10px 15px',
        cursor: 'move',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid gray',
        userSelect: 'none',
        touchAction: 'none'
    });

    const title = document.createElement('span');
    title.innerText = 'Senate Run Cheat';
    title.style.fontWeight = 'bold';
    header.appendChild(title);

    const minBtn = document.createElement('span');
    minBtn.innerText = '[-]';
    minBtn.style.cursor = 'pointer';
    header.appendChild(minBtn);
    menu.appendChild(header);

    const bodyDiv = document.createElement('div');
    bodyDiv.style.padding = '15px';
    menu.appendChild(bodyDiv);

    function createMenuButton(text, bgColor) {
        const btn = document.createElement('button');
        btn.innerText = text;
        Object.assign(btn.style, {
            width: '100%',
            marginBottom: '10px',
            padding: '10px',
            cursor: 'pointer',
            backgroundColor: bgColor,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            boxSizing: 'border-box',
            fontWeight: 'bold'
        });
        bodyDiv.appendChild(btn);
        return btn;
    }

    const btnGod = createMenuButton('God Mode: OFF', 'crimson');
    const btnSpeed = createMenuButton('Speed: NORMAL', 'royalblue');
    const btnBg = createMenuButton('Funny BG: OFF', 'dimgray');
    const btnKill = createMenuButton('Force Game Over', '#444');

    const creditsWrapper = document.createElement('div');
    Object.assign(creditsWrapper.style, {
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        backgroundColor: '#111',
        padding: '6px',
        borderRadius: '4px',
        marginTop: '5px'
    });

    const creditsText = document.createElement('div');
    Object.assign(creditsText.style, {
        display: 'inline-block',
        animation: 'scrollCredits 8s linear infinite',
        fontSize: '12px'
    });

    const creditsLink = document.createElement('a');
    creditsLink.href = 'https://github.com/jcgaming-official/senate-run-cheat';
    creditsLink.target = '_blank';
    creditsLink.innerHTML = 'Created by <svg viewBox="0 0 16 16" width="12" height="12" style="fill: currentColor; vertical-align: middle; margin: 0 4px 2px 4px;"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg><span style="text-decoration: underline;">jcgaming-official</span> - Click to Visit';
    Object.assign(creditsLink.style, {
        color: '#00bcd4',
        textDecoration: 'none',
        fontWeight: 'bold'
    });

    creditsText.appendChild(creditsLink);
    creditsWrapper.appendChild(creditsText);
    bodyDiv.appendChild(creditsWrapper);

    document.body.appendChild(menu);

    let isDragging = false;
    let startX, startY, initialX, initialY;

    function startDrag(e) {
        if (e.target === minBtn) return;
        isDragging = true;

        const event = e.type.includes('touch') ? e.touches[0] : e;
        const rect = menu.getBoundingClientRect();

        menu.style.right = 'auto';
        menu.style.left = rect.left + 'px';
        menu.style.top = rect.top + 'px';

        startX = event.clientX;
        startY = event.clientY;
        initialX = menu.offsetLeft;
        initialY = menu.offsetTop;
    }

    function doDrag(e) {
        if (!isDragging) return;
        e.preventDefault();

        const event = e.type.includes('touch') ? e.touches[0] : e;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        menu.style.left = (initialX + dx) + 'px';
        menu.style.top = (initialY + dy) + 'px';
    }

    function stopDrag() {
        isDragging = false;
    }

    header.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', doDrag);
    document.addEventListener('mouseup', stopDrag);

    header.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', doDrag, { passive: false });
    document.addEventListener('touchend', stopDrag);

    let minimized = false;
    minBtn.onclick = (e) => {
        e.stopPropagation();
        minimized = !minimized;
        bodyDiv.style.display = minimized ? 'none' : 'block';
        minBtn.innerText = minimized ? '[+]' : '[-]';
    };

    let godMode = false;
    let speedLevel = 0;
    let customBgActive = false;
    let gameScene = null;
    let originalHit = null;
    let originalUpdate = null;

    btnGod.onclick = () => {
        godMode = !godMode;
        btnGod.innerText = godMode ? 'God Mode: ON' : 'God Mode: OFF';
        btnGod.style.backgroundColor = godMode ? 'limegreen' : 'crimson';
    };

    btnSpeed.onclick = () => {
        if (!gameScene) return alert("Play the game first!");

        speedLevel = (speedLevel + 1) % 5;
        const configs = [
            { label: 'NORMAL', color: 'royalblue', speed: 6, timeScale: 1 },
            { label: 'FAST', color: 'dodgerblue', speed: 22, timeScale: 3.5 },
            { label: 'ULTRA', color: 'darkorange', speed: 45, timeScale: 6 },
            { label: 'LIGHT', color: 'blueviolet', speed: 90, timeScale: 12 },
            { label: 'WARP 1000x', color: 'black', speed: 6000, timeScale: 100 }
        ];

        const config = configs[speedLevel];
        btnSpeed.innerText = `Speed: ${config.label}`;
        btnSpeed.style.backgroundColor = config.color;
        gameScene.worldSpeed = config.speed;

        if (gameScene.player && gameScene.player.anims) {
            gameScene.player.anims.timeScale = config.timeScale;
        }
    };

    btnBg.onclick = () => {
        if (!gameScene) return alert("Play the game first!");

        customBgActive = !customBgActive;
        let bgObj = gameScene.bg || gameScene.background || gameScene.sky;

        if (!bgObj || typeof bgObj.setTexture !== 'function') {
            customBgActive = false;
            return alert("Could not find background object.");
        }

        if (customBgActive) {
            let url = 'https://i.ibb.co/99cGvLLJ/Picsart-26-05-22-14-00-20-144.png';
            let key = 'custom_bg_img';

            btnBg.innerText = 'Loading BG...';
            btnBg.style.backgroundColor = 'darkgoldenrod';

            if (gameScene.textures.exists(key)) {
                bgObj.setTexture(key);
                btnBg.innerText = 'Funny BG: ON';
                btnBg.style.backgroundColor = 'teal';
            } else {
                gameScene.load.image(key, url);
                gameScene.load.once('complete', () => {
                    if (gameScene.textures.exists(key)) {
                        bgObj.setTexture(key);
                        btnBg.innerText = 'Funny BG: ON';
                        btnBg.style.backgroundColor = 'teal';
                    }
                });
                gameScene.load.start();
            }
        } else {
            btnBg.innerText = 'Funny BG: OFF';
            btnBg.style.backgroundColor = 'dimgray';
            if (gameScene.textures.exists('game-bg')) {
                bgObj.setTexture('game-bg');
            }
        }
    };

    btnKill.onclick = () => {
        if (gameScene && gameScene.scene && typeof gameScene.scene.start === 'function') {
            godMode = false;
            btnGod.innerText = 'God Mode: OFF';
            btnGod.style.backgroundColor = 'crimson';

            if (gameScene.physics && gameScene.physics.pause) {
                gameScene.physics.pause();
            }

            let bgm = gameScene.registry.get('bgMusic');
            if (bgm && bgm.isPlaying && bgm.pause) bgm.pause();

            gameScene.scene.start('OverScene', { score: Math.floor(gameScene.score || 0) });
        } else {
            alert("Play the game first!");
        }
    };

    const origForEach = Array.prototype.forEach;
    Array.prototype.forEach = function (cb, thisArg) {
        if (this.length > 0 && this[0] && this[0].scene && typeof this[0].scene.hitObstacle === 'function' && !gameScene) {
            gameScene = this[0].scene;
            originalHit = gameScene.hitObstacle;

            gameScene.hitObstacle = function () {
                if (godMode) return;
                return originalHit.call(this);
            };

            originalUpdate = gameScene.update;
            gameScene.update = function (t, dt) {
                originalUpdate.call(this, t, dt);

                const scoreBoosts = [0, 0.15, 0.40, 1.0, 50.0];
                let ext = scoreBoosts[speedLevel];

                if (ext > 0) {
                    this.score += ext;
                    if (this.scoreText) {
                        this.scoreText.setText('Distance: ' + Math.floor(this.score));
                    }
                }
            };
        }
        return origForEach.call(this, cb, thisArg);
    };
})();