"use client";

import { useEffect, useRef } from "react";
import { Counter } from "@/component";
import { initGame } from "@/game-components/Game";

export default function Home() {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return; // guard StrictMode double-mount in dev
    initializedRef.current = true;

    (async () => {
      const canvas = document.getElementById(
        "game",
      ) as HTMLCanvasElement | null;
      if (!canvas) {
        console.error("Canvas with id 'game' not found");
        return;
      }

      const engine = await initGame(canvas);
      const ex = await import("excalibur");

      const basicPlayer = new ex.Actor({
        name: "player",
        width: 16,
        height: 16,
        color: ex.Color.fromHex("#ff0000"),
        pos: new ex.Vector(40, 40),
      });

      basicPlayer.actions.repeatForever((builder) => {
        builder.moveBy(ex.vec(48, 0), 20);
        builder.moveBy(ex.vec(-48, 0), 20);
      });

      engine.add(basicPlayer);

      engine.start().catch((err) => {
        console.error("Excalibur failed to start", err);
      });
    })();

    return () => {
      // Note: actor cleanup happens after engine resolves, so guard missing refs
      try {
        const maybeCanvas = document.getElementById("game");
        if (maybeCanvas) {
          // engine keeps running persistently; we just remove transient actors in examples
        }
      } catch {}
    };
  }, []);

  return (
    <main className="min-h-screen p-8">
      <header className="mb-6">
        <h1 className="text-[18px] text-[var(--poke-black)]">Pokémon Lab</h1>
        <p className="text-[12px] text-[var(--poke-black)] opacity-80">
          Press Start to begin
        </p>
      </header>
      <div className="ui-panel w-full max-w-[960px] h-[60vh] rounded-none overflow-hidden">
        {/* <canvas id="game" className="w-full h-full block" /> */}
      </div>
      <div className="mt-4">
        <Counter />
        <button type="button" className="pixel-btn">
          Start
        </button>
      </div>
    </main>
  );
}
