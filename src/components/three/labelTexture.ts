import * as THREE from "three";
import { DrinkSpec } from "@/data/drinks";

/**
 * Generates crisp 1024x1024 diffuse + emissive CanvasTextures for the bottle wrap label,
 * ensuring sharp technical typography and mipmap padding (inspired by animate-a-station-sign).
 */
export function createBottleLabelTextures(drink: DrinkSpec): {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
} {
  const width = 1024;
  const height = 1024;

  const diffuseCanvas = document.createElement("canvas");
  diffuseCanvas.width = width;
  diffuseCanvas.height = height;
  const ctx = diffuseCanvas.getContext("2d");

  const emissiveCanvas = document.createElement("canvas");
  emissiveCanvas.width = width;
  emissiveCanvas.height = height;
  const eCtx = emissiveCanvas.getContext("2d");

  if (ctx && eCtx) {
    // Matte obsidian paper base
    ctx.fillStyle = "#090910";
    ctx.fillRect(0, 0, width, height);

    eCtx.fillStyle = "#000000";
    eCtx.fillRect(0, 0, width, height);

    // Label wrap faces the front (+Z corresponds to center of cylinder UV = 0.5)
    const cx = width * 0.5;
    const panelW = 520;
    const panelX = cx - panelW / 2;

    // Subtle brushed grain band on front panel
    const grad = ctx.createLinearGradient(panelX, 120, panelX + panelW, 900);
    grad.addColorStop(0, "rgba(255,255,255,0.05)");
    grad.addColorStop(0.5, "rgba(255,255,255,0.01)");
    grad.addColorStop(1, "rgba(255,255,255,0.04)");
    ctx.fillStyle = grad;
    ctx.fillRect(panelX, 110, panelW, 804);

    // Outer technical frame
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.strokeRect(panelX, 110, panelW, 804);

    // Accent top & bottom neon hairline bars (diffuse + emissive)
    ctx.fillStyle = drink.accentHex;
    ctx.fillRect(panelX, 110, panelW, 8);
    ctx.fillRect(panelX, 906, panelW, 6);

    eCtx.fillStyle = drink.accentHex;
    eCtx.fillRect(panelX, 110, panelW, 8);
    eCtx.fillRect(panelX, 906, panelW, 6);

    // Header brand stamp
    ctx.fillStyle = "#F6F7FB";
    ctx.font = "700 32px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("AKSHAY // LABS", panelX + 34, 175);

    ctx.fillStyle = drink.accentHex;
    ctx.font = "600 22px ui-monospace, SFMono-Regular, monospace";
    ctx.textAlign = "right";
    ctx.fillText(`EDITION ${drink.code}`, panelX + panelW - 34, 175);

    eCtx.fillStyle = drink.accentHex;
    eCtx.font = "600 22px ui-monospace, SFMono-Regular, monospace";
    eCtx.textAlign = "right";
    eCtx.fillText(`EDITION ${drink.code}`, panelX + panelW - 34, 175);

    // Giant Edition Number Watermark
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.font = "800 250px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(drink.code, cx, 445);

    // Drink Title
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 58px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    const words = drink.name.split(" ");
    words.forEach((word, idx) => {
      ctx.fillText(word, panelX + 34, 515 + idx * 66);
    });

    // Glow strip next to title
    ctx.fillStyle = drink.accentHex;
    ctx.fillRect(panelX + 34, 610, 88, 5);
    eCtx.fillStyle = drink.accentHex;
    eCtx.fillRect(panelX + 34, 610, 88, 5);

    // Category + Origin specs
    ctx.fillStyle = "#A5AAC0";
    ctx.font = "500 21px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(drink.category, panelX + 34, 662);
    ctx.fillText(drink.origin, panelX + 34, 696);

    // Divider
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.moveTo(panelX + 34, 738);
    ctx.lineTo(panelX + panelW - 34, 738);
    ctx.stroke();

    // ABV & Volume block
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 38px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(drink.abv, panelX + 34, 800);

    ctx.fillStyle = "#8C91A8";
    ctx.font = "500 18px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText("ALC. BY VOL.", panelX + 34, 830);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 38px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(drink.volume, panelX + 230, 800);

    ctx.fillStyle = "#8C91A8";
    ctx.font = "500 18px ui-monospace, SFMono-Regular, monospace";
    ctx.fillText(drink.batch, panelX + 230, 830);

    // Minimalist barcode graphic on right
    const barStartX = panelX + panelW - 102;
    const barWidths = [3, 6, 2, 5, 2, 7, 3, 4, 2, 6, 3, 4];
    let bx = barStartX;
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    for (const w of barWidths) {
      ctx.fillRect(bx, 764, w, 68);
      bx += w + 3;
    }

    // Back-side micro-copy so spinning 360 degrees reveals real back design
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.font = "500 18px ui-monospace, SFMono-Regular, monospace";
    ctx.textAlign = "left";
    ctx.fillText("DISTILLED IN LIGHT // COLD MACERATION", 36, 480);
    ctx.fillText(`SERVE AT ${drink.serveTemp}`, 36, 515);
    ctx.fillText("AKSHAY BOTANICAL SPIRITS", 36, 550);
  }

  const map = new THREE.CanvasTexture(diffuseCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  map.needsUpdate = true;

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = 8;
  emissiveMap.needsUpdate = true;

  return { map, emissiveMap };
}

/**
 * Generates a soft radial alpha gradient texture for floor neon aura & contact grounding.
 */
export function createRadialGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.35)");
    gradient.addColorStop(0.75, "rgba(255,255,255,0.06)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
