# AURA CRAFT — Build 0.3

Open with Godot 4.3+ and run the project.

### New in 0.3
- Terrain blocks are organized under 16×16 chunk nodes (foundation for chunk streaming).
- Breaking blocks adds them to a local resource counter.
- In Survival, placing a block consumes one matching block; Creative placement is unlimited.
- Resource counts are saved with the world.
- Added on-screen movement, jump, break, place and camera buttons for touch devices.
- Keyboard/mouse controls remain supported.

### Controls
WASD move • Space jump • Mouse look • V camera • Left click break • Right click place
1/2/3 select Grass/Dirt/Stone • F5 save • Esc save and return to menu

### Current limitations
Chunk containers are organizational only: terrain is still made of individual block nodes. True greedy meshing, dynamic chunk streaming/infinite terrain, full mobile camera-look gestures, Android export testing, crafting recipes, health/hunger, creatures, and final realistic character/assets are not implemented yet. Survival resource counts are basic block counts, not a complete survival economy.
