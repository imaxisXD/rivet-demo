// import { actor } from "@rivetkit/actor";

// // Authoritative server-side mover that progresses even when the site is closed.
// // Uses a durable schedule tick so it survives restarts/unloads.
// export const mover = actor({
//   createState: () => ({
//     x: 0,
//     y: 0,
//     vx: 60, // units per second
//     vy: 0,
//     lastUpdated: Date.now(),
//   }),

//   onStart: (c) => {
//     // Kick off durable tick loop
//     c.schedule.after(50, "tick");
//   },

//   actions: {
//     setVelocity: (c, vx: number, vy: number) => {
//       c.state.vx = vx;
//       c.state.vy = vy;
//       return { vx, vy };
//     },

//     // Durable tick that re-schedules itself.
//     tick: (c) => {
//       const now = Date.now();
//       const dt = (now - c.state.lastUpdated) / 1000; // seconds

//       c.state.x += c.state.vx * dt;
//       c.state.y += c.state.vy * dt;
//       c.state.lastUpdated = now;

//       // Broadcast world state to any connected clients
//       c.broadcast("worldUpdate", { x: c.state.x, y: c.state.y });

//       // Re-schedule next tick (durable)
//       c.schedule.after(50, "tick");
//     },

//     getState: (c) => ({ x: c.state.x, y: c.state.y }),
//   },
// });

