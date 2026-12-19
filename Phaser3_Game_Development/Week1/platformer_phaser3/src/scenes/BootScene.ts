import Phaser from 'phaser';
import { SCENE_KEYS, resolveViewportDimensions } from '../config/constants';
import { AudioManager } from '../systems/AudioManager';
import { SaveManager } from '../systems/SaveManager';

/**
 * BootScene: Khởi tạo Scale Manager theo chế độ khung hình đã lưu,
 * bật lọc mượt cho texture chữ HiDPI (trong khi PreloadScene khóa NEAREST riêng cho Pixel-Art)
 * để chữ tiếng Việt không bị mờ/đứt nét dấu khi co giãn màn hình.
 */
export class BootScene extends Phaser.Scene {
  constructor() {
    super(SCENE_KEYS.BOOT);
  }

  public create(): void {
    const saved = SaveManager.load();

    // Tách chế độ lọc: bỏ ép pixelated CSS lên toàn bộ framebuffer để chữ HiDPI sắc nét,
    // còn các sprite/tileset Pixel-Art sẽ khóa gl.NEAREST trực tiếp ở mức WebGL Texture.
    if (this.game.canvas) {
      this.game.canvas.style.imageRendering = 'auto';
    }
    const rendererWithConfig = this.game.renderer as unknown as {
      config?: { antialias?: boolean };
    } | null;
    if (rendererWithConfig && rendererWithConfig.config) {
      rendererWithConfig.config.antialias = true;
    }

    const dims = resolveViewportDimensions(saved.viewportMode);
    this.scale.setGameSize(dims.width, dims.height);

    AudioManager.setMuted(saved.muted);
    AudioManager.bind(this);
    this.scene.start(SCENE_KEYS.PRELOAD);
  }
}
