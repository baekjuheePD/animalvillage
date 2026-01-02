import { GameEngine } from './engine.js';

window.onload = () => {
    const game = new GameEngine();
    // Expose for debugging
    window.game = game;
};
