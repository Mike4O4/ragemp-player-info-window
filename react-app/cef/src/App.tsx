import { useState, useEffect } from "react";
import "./App.css";

// Player data interface
interface PlayerData {
  name: string;
  position: {
    x: string;
    y: string;
    z: string;
  };
  health: number;
  armor: number;
}

// Type augmentation for RAGE:MP CEF environment
declare global {
  interface Window {
    updatePlayerData?: (data: PlayerData) => void;
  }
}

function App() {
  const [playerData, setPlayerData] = useState<PlayerData | null>(null);
  const [markerVisible, setMarkerVisible] = useState(false);

  // Listen for player data updates from the game
  useEffect(() => {
    window.updatePlayerData = (data: PlayerData) => {
      setPlayerData(data);
    };

    // Cleanup function
    return () => {
      window.updatePlayerData = undefined;
    };
  }, []);

  const handlePostPosition = () => {
    if (typeof mp !== "undefined") {
      const pos = (mp as any).players.local.position;
      const posString = `{ x: ${pos.x.toFixed(2)}, y: ${pos.y.toFixed(
        2
      )}, z: ${pos.z.toFixed(2)} }`;
      (mp as any).gui.chat.push(`Position: ${posString}`);
    } else {
      const pos = playerData?.position;
      if (pos) {
        const posString = `{ x: ${pos.x}, y: ${pos.y}, z: ${pos.z} }`;
        console.log("Position posted:", posString);
        alert(`Position posted: ${posString}`);
      }
    }
  };

  const toggleMarker = () => {
    const newMarkerState = !markerVisible;
    setMarkerVisible(newMarkerState);

    if (typeof mp !== "undefined") {
      (mp as any).trigger("ui:toggleMarker", newMarkerState);
    }
  };

  const handleClose = () => {
    if (typeof mp !== "undefined") {
      (mp as any).trigger("ui:close");
    }
  };

  if (!playerData) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-white">Loading player data...</div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-gray-800 bg-opacity-90 rounded-lg overflow-hidden shadow-lg">
      <div className="bg-gray-900 px-4 py-3 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">Player Information</h2>
      </div>

      <div className="p-4">
        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-400">Name:</span>
          <span className="font-medium">{playerData.name || "-"}</span>
        </div>

        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-400">Position:</span>
          <span className="font-mono">
            X: {playerData.position.x} Y: {playerData.position.y} Z:{" "}
            {playerData.position.z}
          </span>
        </div>

        <div className="flex justify-between mb-2 text-sm">
          <span className="text-gray-400">Health:</span>
          <span className="font-medium">{Math.round(playerData.health)}</span>
        </div>

        <div className="flex justify-between mb-4 text-sm">
          <span className="text-gray-400">Armor:</span>
          <span className="font-medium">{Math.round(playerData.armor)}</span>
        </div>

        <button
          onClick={handlePostPosition}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded mb-2 transition-colors"
        >
          Post Position to Chat
        </button>

        <button
          onClick={toggleMarker}
          className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded mb-2 transition-colors border border-gray-600"
        >
          {markerVisible ? "Hide Marker" : "Show Marker"}
        </button>

        <button
          onClick={handleClose}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default App;
