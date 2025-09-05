import type * as ex from 'excalibur';

let engine: ex.Engine | null = null;

export async function initGame(canvas: HTMLCanvasElement): Promise<ex.Engine> {
  if (engine) return engine;
  const exMod = await import('excalibur');
  engine = new exMod.Engine({
    canvasElement: canvas,
    width: 600,
    height: 400,
    displayMode: exMod.DisplayMode.FitScreen,
    pixelArt: true,
    pointerScope: exMod.PointerScope.Canvas,
    grabWindowFocus: false,
    scrollPreventionMode: exMod.ScrollPreventionMode.None
  });

  // Pokémon-inspired light sky background
  engine.backgroundColor = exMod.Color.fromHex("#b7e1ff");

  return engine;
}

export function getGame(): ex.Engine | null {
  return engine;
}
