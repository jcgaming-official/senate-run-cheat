# Senate Run - In-Game Cheat Menu 🎮✨

A lightweight, client-side overlay cheat menu designed for the Phaser.js-based game **Senate Run** https://senate-run.jopel.app/. This cheat menu provides powerful utilities to bypass game-over logic, accelerate gameplay speeds, custom-render backgrounds, and easily manage in-game scores. 

Fully optimized and tested for seamless functionality on both **desktop** and **mobile** browsers.

---

## 🚀 Key Features

| Feature | Description | Status |
| :--- | :--- | :--- |
| **🛡️ God Mode** | Disables collision detection (`hitObstacle`) so you can run forever without taking damage. | Active |
| **⚡ Variable Speed Control** | Choose between 5 speed settings (Normal, Fast, Ultra, Light, Warp 1000x) that adjust the game's physics speed and player animations. | Active |
| **📈 Dynamic Score Multiplier** | Integrates with the speed settings to automatically scale distance/score accumulation as speed increases. | Active |
| **🖼️ Funny BG Toggle** | Replaces the game's default backdrop with a custom background texture loaded on the fly. | Active |
| **💥 Force Game Over** | Ends the session instantly and transitions to the `OverScene` to save or showcase your high score. | Active |
| **📱 Mobile & Desktop Friendly** | Fully draggable UI utilizing unified Mouse & Touch events. The overlay is minimizable to avoid screen clutter. | Active |

---

## 🛠️ How it Works under the Hood

Instead of modifying the game's core minified code, this script hooks into the Phaser.js engine dynamically:
1. **Auto-Hooking**: It intercepts `Array.prototype.forEach`. When Phaser iterates over group members (like obstacles or scene children), the script captures the current `GameScene` context.
2. **Method Swapping**: Once the context is obtained, it stores the original `hitObstacle` function and replaces it with a wrapped version that check if `God Mode` is active.
3. **Loop Injections**: Overrides `gameScene.update` to inject a distance/score boosting factor depending on the selected speed level.
4. **Single Load Protection**: Uses `window.DevMenuLoaded` to prevent duplicate menu overlays from spawning if injected multiple times.

---

## 📦 Installation & Usage

You can load this cheat script using one of the three methods below:

### Method 1: Browser Console (Quickest)
1. Launch the **Senate Run** game in your browser.
2. Open Developer Tools:
   - **Windows/Linux**: `Ctrl` + `Shift` + `I` (or `F12`)
   - **Mac**: `Cmd` + `Opt` + `I`
3. Click on the **Console** tab.
4. Copy the entire contents of `cheat.js`, paste it into the console, and hit `Enter`.

### Method 2: Bookmarklet (Best for Mobile & Desktop)
Create a bookmarklet to trigger the menu with a single tap/click:

1. Create a new bookmark in your browser.
2. Set the name to `Senate Run Cheat`.
3. Paste the following code into the URL field:
   ```javascript
   javascript:(function(){const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/jcgaming-official/senate-run-cheat/cheat.js';document.body.appendChild(s);})();
   ```
   *(Note: Ensure you host `cheat.js` or copy the raw code directly into a bookmarklet closure if you prefer self-hosting).*
4. Navigate to the game page and click/tap the bookmark.

### Method 3: Userscript (Tampermonkey / Violentmonkey)
To make the script load automatically every time you visit the game page, add a Userscript wrapper:

```javascript
// ==UserScript==
// @name         Senate Run Cheat Menu
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Cheat menu for Senate Run
// @author       jcgaming-official
// @match        *://*/*senate-run*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';
    // Paste the full cheat.js contents here
})();
```

---

## 🎮 Mobile vs. Desktop Optimization

Special care was taken to guarantee usability across multiple device types:

### 💻 Desktop Features:
* **Draggable Window**: Click and hold the header bar (`Senate Run Cheat`) to move the menu anywhere on the screen.
* **Minimized State**: Click the `[-]` icon to collapse the menu into a header-only block to preserve screen real estate. Click `[+]` to restore it.
* **Key Bindings & Clicks**: Instantly triggers speed modes and toggles.

### 📱 Mobile Features:
* **Touch-Friendly Dragging**: Includes full support for `touchstart`, `touchmove`, and `touchend` events so you can reposition the menu with swipe gestures.
* **Responsive Styling**: Restrained to `90vw` max-width and `box-sizing` rules to ensure buttons don't overflow the screen on smaller, portrait screens.
* **Alert Notifications**: Direct alert indicators notify you if you click buttons (e.g., speed, custom background) before the Phaser game loop has initialized.

---

## ⚙️ Speed Settings Specs

| Speed Level | Display Label | Physics Speed | Animation Scale | Score Boost Rate |
| :--- | :---: | :---: | :---: | :---: |
| 0 | `NORMAL` | `6` | `1.0x` | `+0` / tick |
| 1 | `FAST` | `22` | `3.5x` | `+0.15` / tick |
| 2 | `ULTRA` | `45` | `6.0x` | `+0.40` / tick |
| 3 | `LIGHT` | `90` | `12.0x` | `+1.00` / tick |
| 4 | `WARP 1000x` | `6000` | `100.0x` | `+50.00` / tick |

---

## 🤝 Credits & Disclaimer

Created by **[jcgaming-official](https://github.com/jcgaming-official/senate-run-cheat)**. 

*Disclaimer: This script is intended solely for educational purposes only.
