import Phaser from 'phaser';
import { ASSET_KEYS } from '../config/constants';
import { EventBus, GameEvents } from '../core/EventBus';

export type SfxKey =
  | 'coin'
  | 'jump'
  | 'dash'
  | 'slash'
  | 'hit_enemy'
  | 'hit_boss'
  | 'player_hurt'
  | 'boss_telegraph'
  | 'checkpoint'
  | 'gameover'
  | 'victory';

const SFX_COOLDOWN_MS: Readonly<Record<SfxKey, number>> = {
  coin: 55,
  jump: 85,
  dash: 110,
  slash: 95,
  hit_enemy: 70,
  hit_boss: 80,
  player_hurt: 200,
  boss_telegraph: 350,
  checkpoint: 300,
  gameover: 600,
  victory: 600,
};

const SFX_VOLUME: Readonly<Record<SfxKey, number>> = {
  coin: 0.55,
  jump: 0.45,
  dash: 0.5,
  slash: 0.5,
  hit_enemy: 0.6,
  hit_boss: 0.72,
  player_hurt: 0.68,
  boss_telegraph: 0.62,
  checkpoint: 0.65,
  gameover: 0.65,
  victory: 0.7,
};

/**
 * Quản lý nhạc nền (BGM), hiệu ứng âm thanh (SFX) từ Audio Sprite và trạng thái tắt tiếng.
 * Áp dụng khoảng nghỉ riêng cho từng loại SFX (Trang 7) để tránh chồng âm chói tai.
 */
class AudioSystem {
  private soundManager: Phaser.Sound.BaseSoundManager | null = null;
  private bgmInstance: Phaser.Sound.BaseSound | null = null;
  private muted = false;
  private readonly lastPlayedAt: Record<SfxKey, number> = {
    coin: -1000,
    jump: -1000,
    dash: -1000,
    slash: -1000,
    hit_enemy: -1000,
    hit_boss: -1000,
    player_hurt: -1000,
    boss_telegraph: -1000,
    checkpoint: -1000,
    gameover: -1000,
    victory: -1000,
  };

  public bind(scene: Phaser.Scene): void {
    this.soundManager = scene.sound;
    this.soundManager.mute = this.muted;

    if (this.soundManager.locked) {
      this.soundManager.once(Phaser.Sound.Events.UNLOCKED, () => {
        if (!this.muted && this.bgmInstance && !this.bgmInstance.isPlaying) {
          this.startBgm(scene);
        }
      });
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(value: boolean): void {
    this.muted = value;
    if (this.soundManager) {
      this.soundManager.mute = value;
    }
    EventBus.emit(GameEvents.AUDIO_MUTE_CHANGED, this.muted);
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public startBgm(scene: Phaser.Scene): void {
    this.bind(scene);
    if (!scene.cache.audio.exists(ASSET_KEYS.AUDIO_SPRITE)) {
      return;
    }
    if (this.bgmInstance && this.bgmInstance.isPlaying) {
      return;
    }
    if (this.bgmInstance) {
      this.bgmInstance.destroy();
      this.bgmInstance = null;
    }
    try {
      this.bgmInstance = scene.sound.addAudioSprite(ASSET_KEYS.AUDIO_SPRITE);
      this.bgmInstance.play('bgm_loop', { volume: 0.28, loop: true });
    } catch {
      // Bỏ qua an toàn nếu trình duyệt chưa mở khóa AudioContext
    }
  }

  public stopBgm(): void {
    if (this.bgmInstance) {
      this.bgmInstance.stop();
    }
  }

  public playSfx(scene: Phaser.Scene, key: SfxKey): void {
    if (this.muted || !scene.cache.audio.exists(ASSET_KEYS.AUDIO_SPRITE)) {
      return;
    }
    const now = performance.now();
    if (now - this.lastPlayedAt[key] < SFX_COOLDOWN_MS[key]) {
      return;
    }
    this.lastPlayedAt[key] = now;
    try {
      scene.sound.playAudioSprite(ASSET_KEYS.AUDIO_SPRITE, key, {
        volume: SFX_VOLUME[key],
      });
    } catch {
      // Bỏ qua an toàn nếu trình duyệt chặn autoplay trước tương tác đầu tiên
    }
  }
}

export const AudioManager = new AudioSystem();
