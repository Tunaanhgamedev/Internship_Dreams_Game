import Phaser from 'phaser';
import { gameConfig } from './config/gameConfig';

const game = new Phaser.Game(gameConfig);

// Cho phép công cụ kiểm thử trình duyệt (Browser Subagent) đọc trạng thái FPS & Scene an toàn
if (typeof window !== 'undefined') {
  (window as unknown as Record<string, unknown>).__PHASER_GAME__ = game;
}

export default game;
