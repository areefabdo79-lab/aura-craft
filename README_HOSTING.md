# AURA CRAFT — Hosted Server Package

## What this package contains
- The Godot 4 game project (the client remains on Windows/Android).
- A Node.js HTTP server for health checks and saving world JSON files.
- The Godot client uploads each successful local world save to the hosted server.

## Hosting setup
1. Upload/extract the contents of this ZIP into the hosting server's project root.
2. Select **Node.js** as the runtime.
3. Set the startup command to: `npm start`
4. The server reads `SERVER_PORT` first, then `PORT`, and falls back to `3000`.
5. Bind address is `0.0.0.0`, as required by most container hosts.

## API endpoints
- `GET /health` — confirms that the server is online.
- `GET /api/worlds` — lists saved world IDs.
- `GET /api/worlds/<world-id>` — returns a saved world.
- `PUT /api/worlds/<world-id>` — saves a world JSON payload.

## Important
The Godot game still runs on the player's computer or Android device; this Node.js service stores uploaded world saves.
This package does not turn the game into a dedicated 3D game server or add multiplayer synchronization.
The configured client URL is `http://fi7.bot-hosting.cloud:25247` in `scripts/game_config.gd`.
If your host provides HTTPS or a different address/port, update `server_url` there and rebuild/export the game.
The hosting platform must allow HTTP traffic on its assigned port. Check its panel if the health endpoint is not reachable.

The ZIP keeps the project files at the archive root (no extra wrapper folder).
