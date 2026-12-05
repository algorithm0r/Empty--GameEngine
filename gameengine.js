// This game shell was happily modified from Googler Seth Ladd's "Bad Aliens" game and his Google IO talk in 2011

class GameEngine {
    constructor(options) {
        // What you will use to draw
        // Documentation: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D
        this.ctx = null;

        // Everything that will be updated and drawn each frame
        this.entities = [];

        // Information on the input
        this.click = null;
        this.mouse = null;
        this.wheel = null;
        this.keys = {};

        // Information on the gamepad (controller), updated every frame by pollGamepad()
        // null when no controller is connected, otherwise true/false for each button name below
        this.gamepad = null;

        // Button numbers for a "standard" controller (Xbox layout)
        // If your controller reports different numbers, turn on debugging to see them and change these
        this.gamepadButtons = {
            a: 0, b: 1, x: 2, y: 3, l: 4, r: 5, select: 8, start: 9,
            up: 12, down: 13, left: 14, right: 15
        };

        // Keyboard keys that each button also presses, so keyboard games work with a controller
        // Change these to the keys your game uses (null means the button presses no key)
        this.gamepadKeys = {
            up: "ArrowUp", down: "ArrowDown", left: "ArrowLeft", right: "ArrowRight",
            a: " ", b: null, x: null, y: null, l: null, r: null,
            select: "Escape", start: "Enter"
        };

        // Options and the Details
        this.options = options || {
            debugging: false,
        };
    };

    init(ctx) {
        this.ctx = ctx;
        this.startInput();
        this.timer = new Timer();
    };

    start() {
        this.running = true;
        const gameLoop = () => {
            this.loop();
            requestAnimFrame(gameLoop, this.ctx.canvas);
        };
        gameLoop();
    };

    startInput() {
        const getXandY = e => ({
            x: e.clientX - this.ctx.canvas.getBoundingClientRect().left,
            y: e.clientY - this.ctx.canvas.getBoundingClientRect().top
        });
        
        this.ctx.canvas.addEventListener("mousemove", e => {
            if (this.options.debugging) {
                console.log("MOUSE_MOVE", getXandY(e));
            }
            this.mouse = getXandY(e);
        });

        this.ctx.canvas.addEventListener("click", e => {
            if (this.options.debugging) {
                console.log("CLICK", getXandY(e));
            }
            this.click = getXandY(e);
        });

        this.ctx.canvas.addEventListener("wheel", e => {
            if (this.options.debugging) {
                console.log("WHEEL", getXandY(e), e.wheelDelta);
            }
            e.preventDefault(); // Prevent Scrolling
            this.wheel = e;
        });

        this.ctx.canvas.addEventListener("contextmenu", e => {
            if (this.options.debugging) {
                console.log("RIGHT_CLICK", getXandY(e));
            }
            e.preventDefault(); // Prevent Context Menu
            this.rightclick = getXandY(e);
        });

        this.ctx.canvas.addEventListener("keydown", event => this.keys[event.key] = true);
        this.ctx.canvas.addEventListener("keyup", event => this.keys[event.key] = false);
    };

    pollGamepad() {
        // Browsers do not send events for controller buttons, so we check the first controller every frame
        // (Chrome only reports a controller after one of its buttons has been pressed)
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        let pad = null;
        for (const p of pads) {
            if (p && p.connected) {
                pad = p;
                break;
            }
        }

        const state = {};
        for (const name in this.gamepadButtons) {
            const button = pad ? pad.buttons[this.gamepadButtons[name]] : undefined;
            state[name] = button !== undefined && button.pressed;
        }

        // The left stick (or an arcade stick that reports as one) also counts as the directional pad
        const DEAD_ZONE = 0.5;
        if (pad && pad.axes.length >= 2) {
            state.left = state.left || pad.axes[0] < -DEAD_ZONE;
            state.right = state.right || pad.axes[0] > DEAD_ZONE;
            state.up = state.up || pad.axes[1] < -DEAD_ZONE;
            state.down = state.down || pad.axes[1] > DEAD_ZONE;
        }

        if (this.options.debugging && pad) {
            pad.buttons.forEach((button, i) => {
                if (button.pressed) console.log("GAMEPAD_BUTTON", i);
            });
        }

        // Press or release the matching keyboard key only when a button changes,
        // so the keyboard still works while a controller is connected
        const previous = this.gamepad || {};
        for (const name in state) {
            const key = this.gamepadKeys[name];
            if (key && state[name] !== Boolean(previous[name])) {
                this.keys[key] = state[name];
            }
        }

        this.gamepad = pad ? state : null;
    };

    addEntity(entity) {
        this.entities.push(entity);
    };

    draw() {
        // Clear the whole canvas with transparent color (rgba(0, 0, 0, 0))
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);

        // Draw latest things first
        for (let i = this.entities.length - 1; i >= 0; i--) {
            this.entities[i].draw(this.ctx, this);
        }
    };

    update() {
        let entitiesCount = this.entities.length;

        for (let i = 0; i < entitiesCount; i++) {
            let entity = this.entities[i];

            if (!entity.removeFromWorld) {
                entity.update();
            }
        }

        for (let i = this.entities.length - 1; i >= 0; --i) {
            if (this.entities[i].removeFromWorld) {
                this.entities.splice(i, 1);
            }
        }
    };

    loop() {
        this.clockTick = this.timer.tick();
        this.pollGamepad();
        this.update();
        this.draw();
    };

};

// KV Le was here :)