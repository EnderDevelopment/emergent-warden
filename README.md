# Warden Emergence — Minecraft Bedrock Add-on

Warden Emergence is a Minecraft Bedrock Edition behavior pack add-on that transforms the way the Warden spawn egg works. Instead of spawning instantly, throwing a Warden spawn egg cancels the vanilla spawn and triggers a fully scripted sculk emergence animation: a deep heartbeat pulse, a trembling camera for nearby players, growing rings of sculk particles, and a final explosion of sound and effects as the Warden rises from the ground in front of the thrower. The add-on uses the official `@minecraft/server` scripting API, requires no resource pack, and works in the latest Bedrock versions.

## Install

1. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition. The behavior pack is imported automatically.
2. Create or edit a world and activate the **Warden Emergence** behavior pack under Add-Ons.
3. Enable **Cheats** (and the Beta/Script APIs if your version asks for it) so the camera shake effect can run.
4. Give yourself a Warden spawn egg, for example with:
   `/give @s warden_spawn_egg`

## Use

1. Look at the spot where you want the Warden to appear — it emerges about 5 blocks in front of you.
2. Use (throw) the Warden spawn egg.
3. Watch the ~4 second emergence sequence: sculk heartbeat, camera shake within 24 blocks, growing particle rings, then the Warden rises with an emerge roar.

Notes: the camera shake uses the `camerashake` command; without cheats the animation still plays. Particle and sound IDs are vanilla ones and may be skipped safely if unavailable on your version.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/80256582-81cc-4794-8901-71f6664bc90a?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=80256582-81cc-4794-8901-71f6664bc90a
