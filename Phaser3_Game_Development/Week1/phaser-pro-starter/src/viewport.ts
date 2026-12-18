import Phaser from "phaser";

export const WIDTH = 1200;
export const HEIGHT = 676;

// Round up in steps to avoid reallocating the canvas on every resize pixel.
export function renderScale() {
  const fit = Math.min(window.innerWidth / WIDTH, window.innerHeight / HEIGHT);
  const density = fit * window.devicePixelRatio;
  return Phaser.Math.Clamp(Math.ceil(density * 4) / 4, 1, 2.5);
}

// Keep the same world and UI coordinates at every backing canvas resolution.
export function setupCamera(scene: Phaser.Scene) {
  const camera = scene.cameras.main;
  camera.centerOn(WIDTH / 2, HEIGHT / 2);
  const resize = () => {
    const { x, y } = camera.midPoint;
    camera.setZoom(scene.scale.width / WIDTH).centerOn(x, y);
  };
  resize();
  scene.scale.on("resize", resize);
  scene.events.once("shutdown", () => scene.scale.off("resize", resize));
  return camera;
}
