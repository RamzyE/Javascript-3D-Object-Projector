const background = "#000000";
const foreground = "#50FF50";

game.width = 800;
game.height = 800;
const ctx = game.getContext("2d");

function clear() {
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, game.width, game.height);
}

function point({ x, y }) {
  // Places the points themselves
  // Putting the curly brackets allows it to also take in objects
  const s = 20;
  ctx.fillStyle = foreground;
  ctx.fillRect(x - s / 2, y - s / 2, s, s); // Doing this now centers the quardinates instead of placing cords in top left
}
function line(p1, p2) {
  ctx.lineWidth = 2;
  ctx.strokeStyle = foreground;
  // This will connect the points together to make the wireframe more belivable
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();
}
function screen(p) {
  // Renders stuff on the screen
  return {
    x: ((p.x + 1) / 2) * game.width,
    y: (1 - (p.y + 1) / 2) * game.height, // We do this so the y cord is reveresd, putting a positive value makes it go down, this makes it go up
  };
}

function project({ x, y, z }) {
  return {
    x: x / z,
    y: y / z,
  };
}
const fps = 60; // Frames per second
let dz = 1;
let angle = 0;

function translate_z({ x, y, z }, dz) {
  return { x, y, z: z + dz }; // Just Transforms z with the dz variable
}

function rotate_xz({ x, y, z }, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: x * cos - z * sin,
    y: y,
    z: x * sin + z * cos,
  };
}

function rotate_yz({ x, y, z }, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: x,
    y: y * cos - z * sin,
    z: y * sin + z * cos,
  };
}

function rotate_xy({ x, y, z }, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return {
    x: x * sin + y * cos,
    y: x * cos - y * sin,
    z: z,
  };
}

const vs = [
  // Array of all the unique points in the wireframe
  { x: 0.25, y: 0.25, z: 0.25 },
  { x: -0.25, y: 0.25, z: 0.25 },
  { x: -0.25, y: -0.25, z: 0.25 },
  { x: 0.25, y: -0.25, z: 0.25 },

  { x: 0.25, y: 0.25, z: -0.25 },
  { x: -0.25, y: 0.25, z: -0.25 },
  { x: -0.25, y: -0.25, z: -0.25 },
  { x: 0.25, y: -0.25, z: -0.25 },
  /*{ x: 0, y: 0, z: 0 },
  { x: 0, y: 0.25, z: 0 },
  { x: 0, y: -0.25, z: 0 }, */
];

const fs = [
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
  /*[8, 9],
  [8, 10], */
];

function frame() {
  // Responsible for animating the points in the vs array
  const dt = 1 / fps;
  // dz += 1 * dt;
  angle += Math.PI * dt;
  clear();

  /* Makes the points but we don't need it since we have Line makers
  for (const v of vs) {
    point(screen(project(translate_z(rotate_xz(v, angle), dz))));
  } */

  for (const f of fs) {
    for (let i = 0; i < f.length; ++i) {
      const a = vs[f[i]];
      const b = vs[f[(i + 1) % f.length]];
      line(
        screen(project(translate_z(rotate_xz(a, angle), dz))),
        screen(project(translate_z(rotate_xz(b, angle), dz))),
      );
    }
  }

  setTimeout(frame, 1000 / fps);
}

setTimeout(frame, 1000 / fps);
