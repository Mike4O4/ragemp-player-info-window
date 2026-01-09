"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let isUIOpen = false;
let playerMarker = null;
// Create browser instance
const browser = mp.browsers.new("package://cef/index.html");
browser.active = false;
// Toggle UI function
function toggleUI() {
    isUIOpen = !isUINullCheck();
    if (isUIOpen) {
        // Show UI and disable controls
        mp.gui.cursor.show(true, true);
        mp.gui.chat.activate(false);
        mp.game.ui.displayRadar(false);
        // Send player data to UI
        const player = mp.players.local;
        const pos = player.position;
        browser.execute(`
            window.updatePlayerData(${JSON.stringify({
            name: player.name,
            position: {
                x: pos.x.toFixed(2),
                y: pos.y.toFixed(2),
                z: pos.z.toFixed(2),
            },
            health: player.getHealth(),
            armor: player.getArmour(),
        })});
        `);
        browser.active = true;
    }
    else {
        // Hide UI and restore controls
        mp.gui.cursor.show(false, false);
        mp.gui.chat.activate(true);
        mp.game.ui.displayRadar(true);
        browser.active = false;
    }
}
// Check if UI is open
function isUINullCheck() {
    return browser !== null && browser.active;
}
// Bind F6 key to toggle UI
mp.keys.bind(0x75, true, toggleUI);
// Handle UI events
mp.events.add("ui:toggleMarker", (show) => {
    if (show) {
        if (!playerMarker) {
            playerMarker = mp.markers.new(1, mp.players.local.position, 2.0, {
                color: [255, 0, 0, 100],
                dimension: 0,
                visible: true,
            });
            // Update marker position when player moves
            mp.events.add("render", updateMarkerPosition);
        }
    }
    else {
        if (playerMarker) {
            playerMarker.destroy();
            playerMarker = null;
            mp.events.remove("render", updateMarkerPosition);
        }
    }
});
mp.events.add("ui:postPosition", () => {
    const pos = mp.players.local.position;
    const posString = `{ x: ${pos.x.toFixed(2)}, y: ${pos.y.toFixed(2)}, z: ${pos.z.toFixed(2)} }`;
    mp.gui.chat.activate(true);
    mp.gui.chat.push(`Position: ${posString}`);
    mp.gui.chat.activate(false);
});
function updateMarkerPosition() {
    if (playerMarker) {
        playerMarker.position = mp.players.local.position;
    }
}
mp.events.add("ui:close", () => {
    if (isUINullCheck()) {
        toggleUI();
    }
});
