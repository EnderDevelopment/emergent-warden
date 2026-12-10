import { world, system } from "@minecraft/server";

const DURATION_TICKS = 80; // total emergence time
const STEP_TICKS = 5;      // interval between animation frames
const SPAWN_DISTANCE = 5;  // blocks in front of the thrower

// Intercept the Warden spawn egg before the vanilla instant spawn happens.
world.beforeEvents.itemUse.subscribe((event) => {
  if (!event.itemStack || event.itemStack.typeId !== "minecraft:warden_spawn_egg") return;
  event.cancel = true;
  const player = event.source;
  system.run(() => startEmergence(player));
});

function getEmergenceCenter(player) {
  const dir = player.getViewDirection();
  const loc = player.location;
  return {
    x: loc.x + dir.x * SPAWN_DISTANCE,
    y: loc.y,
    z: loc.z + dir.z * SPAWN_DISTANCE
  };
}

function startEmergence(player) {
  const dim = player.dimension;
  const center = getEmergenceCenter(player);

  player.sendMessage("§3The ground trembles with a deep sculk pulse...");
  dim.playSound("mob.warden.heartbeat", center, { volume: 2, pitch: 0.7 });

  try {
    player.runCommand(`camerashake add @a[r=24] 0.25 ${Math.ceil(DURATION_TICKS / 20)} positional`);
  } catch { /* camerashake unavailable: animation still works */ }

  let frame = 0;
  const totalFrames = Math.floor(DURATION_TICKS / STEP_TICKS);

  const taskId = system.runInterval(() => {
    frame++;
    const progress = frame / totalFrames;

    if (frame < totalFrames) {
      // Growing rings of sculk particles and deepening heartbeat pulses.
      spawnSculkRing(dim, center, 1 + progress * 3);
      if (frame % 3 === 0) {
        dim.playSound("mob.warden.heartbeat", center, { volume: 1.5, pitch: 0.6 + progress * 0.4 });
      }
      if (frame % 2 === 0) {
        safeParticle(dim, "minecraft:sonic_explosion", above(center, progress));
      }
    } else {
      // Final emergence: explosion of particles, roar, and the Warden rises.
      system.clearRun(taskId);
      safeParticle(dim, "minecraft:sonic_explosion", above(center, 0.6));
      safeParticle(dim, "minecraft:huge_explosion_emitter", above(center, 0.4));
      dim.playSound("mob.warden.emerge", center, { volume: 3, pitch: 1 });
      dim.playSound("mob.warden.roar", center, { volume: 2, pitch: 0.9 });
      dim.spawnEntity("minecraft:warden", above(center, 0.2));
      player.sendMessage("§5§oThe Warden has emerged.");
    }
  }, STEP_TICKS);
}

function spawnSculkRing(dim, center, radius) {
  const points = 10;
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    safeParticle(dim, "minecraft:sculk_soul_particle", {
      x: center.x + Math.cos(angle) * radius,
      y: center.y + 0.1,
      z: center.z + Math.sin(angle) * radius
    });
    safeParticle(dim, "minecraft:sculk_charge_pop_particle", {
      x: center.x + Math.cos(angle) * radius * 0.6,
      y: center.y + 0.3,
      z: center.z + Math.sin(angle) * radius * 0.6
    });
  }
}

function above(loc, height) {
  return { x: loc.x, y: loc.y + height, z: loc.z };
}

function safeParticle(dim, particleName, location) {
  try {
    dim.spawnParticle(particleName, location);
  } catch { /* unknown particle id on this version: skip it */ }
}
