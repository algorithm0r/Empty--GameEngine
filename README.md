# Object-Oriented Game Engine (TCSS 491)

This is a starting point for your game in TCSS 491. It is a small engine for browser games written in plain JavaScript on a 1024x768 HTML canvas. It was modified from Seth Ladd's "Bad Aliens" game shell from Google I/O 2011. There is no build step and nothing to install, so the game should run in any browser that can open `index.html`. If you prefer to organize your game as entities, components and systems, the [Entity Component System Game Engine](https://github.com/algorithm0r/Entity-Component-System-Game-Engine) is the same engine rebuilt in that pattern, with a README that explains it.

## Entities with update and draw

In this engine every object in your game is an entity, and an entity is an object of your own class with two methods. The engine calls `update()` on each entity every frame, and then calls `draw(ctx, game)` on each one. You will usually pass the game into your constructor and keep it (`this.game = game`), so `update()` can read the input and the time since the last frame (`this.game.clockTick`, in seconds, capped at 0.05). You add an entity with `gameEngine.addEntity(entity)` in `main.js`. To remove one you should set `this.removeFromWorld = true`, and the engine removes it after the update step. The engine draws entities from the last one added to the first, so the entity you add first is drawn on top.

## Input and images

- Keyboard - `game.keys` holds `true` for every key that is down, by its name (`game.keys["ArrowUp"]`, `game.keys[" "]` for the space bar). The canvas must have focus to receive keys, so you may need to click the canvas if the keys stop working.
- Mouse - `game.mouse`, `game.click` and `game.rightclick` hold `{x, y}` positions on the canvas once the mouse has moved or clicked, and `game.wheel` is the last wheel event. The clicks keep their last value until you set them back to `null`.
- Controller - `game.gamepad` is `null` when no controller is connected, and otherwise holds `true` or `false` for each button name. (Chrome only reports a controller after one of its buttons has been pressed.) The controller also presses the arrow keys, space, Enter and Escape, so a game that uses those keys will usually work with a controller as it is. Please see the comments in `gameengine.js` to change the mapping.
- Images - You should call `ASSET_MANAGER.queueDownload(path)` in `main.js` before `downloadAll`, and `ASSET_MANAGER.getAsset(path)` returns the loaded image.
