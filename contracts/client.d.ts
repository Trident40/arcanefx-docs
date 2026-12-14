/**
 * ArcaneMP Client Runtime TypeScript Contract for ArcaneFX (arcanefx)
 * Official reference model: https://docs.arcane.mp/reference/client/
 */

/**
 * 3D coordinate vector used for positions, directions, and offsets.
 * @luaReceiver vec
 */
export interface Vector3 {
  /** X coordinate. */
  x: number;
  /** Y coordinate. */
  y: number;
  /** Z coordinate. */
  z: number;
}

/**
 * RGBA color representation with channel values from 0 to 255.
 * @luaReceiver color
 */
export interface Color {
  /** Red channel (0-255). */
  r: number;
  /** Green channel (0-255). */
  g: number;
  /** Blue channel (0-255). */
  b: number;
  /** Alpha opacity (0-255). */
  a: number;
}

/**
 * Unit quaternion representing 3D rotation.
 * @luaReceiver quat
 */
export interface Quaternion {
  /** X component. */
  x: number;
  /** Y component. */
  y: number;
  /** Z component. */
  z: number;
  /** W scalar component. */
  w: number;
}

/**
 * Client-side read/observe view of a replicated entity StateBag.
 * @luaReceiver stateBag
 */
export interface StateBag {
  /**
   * Reads a replicated state value from the entity's bag.
   * @param key State key name.
   * @returns Stored value or nil.
   */
  get(key: string): any;

  /**
   * Registers a local change listener for a replicated state key.
   * @param key State key name.
   * @param handler Callback receiving the new value and previous value.
   */
  onChange(key: string, handler: (newValue: any, oldValue: any) => void): void;
}

/**
 * Client-side event bus for ArcaneMP engine events and server-to-client dispatches.
 * @luaReceiver Events
 */
export declare class Events {
  /**
   * Subscribes to a client runtime or server-dispatched event.
   * @param eventName Event identifier.
   * @param handler Callback invoked when the event triggers.
   */
  static on(eventName: string, handler: (...args: any[]) => void): void;

  /**
   * Subscribes to an event for a single invocation.
   * @param eventName Event identifier.
   * @param handler Callback invoked once.
   */
  static once(eventName: string, handler: (...args: any[]) => void): void;

  /**
   * Unsubscribes a listener from a client event.
   * @param eventName Event identifier.
   * @param handler Callback reference to remove.
   */
  static off(eventName: string, handler: (...args: any[]) => void): void;

  /**
   * Emits a client-local event inside the client sandbox.
   * @param eventName Event identifier.
   * @param args Event payload arguments.
   */
  static emit(eventName: string, ...args: any[]): void;
}

/**
 * Local client player controller for position, movement, HUD, and local state.
 * @luaReceiver LocalPlayer
 */
export declare class LocalPlayer {
  /** Local player's runtime session ID. */
  static readonly id: number;

  /** Read-only replicated StateBag synchronized from the server. */
  static readonly state: StateBag;

  /**
   * Returns the local player's current world position.
   * @returns 3D world position vector.
   */
  static getPosition(): Vector3;

  /**
   * Returns the local player's current facing rotation in Euler degrees.
   * @returns Euler rotation vector.
   */
  static getRotation(): Vector3;

  /**
   * Returns the local player's current health points.
   * @returns Health number.
   */
  static getHealth(): number;

  /**
   * Checks whether the local player is currently mounted on a broom or beast.
   * @returns True if mounted.
   */
  static isMounted(): boolean;

  /**
   * Toggles visibility of the native game HUD layers.
   * @param visible Whether the game HUD should be shown.
   */
  static setHudVisible(visible: boolean): void;

  /**
   * Freezes or unfreezes local player movement controls.
   * @param frozen True to lock character movement.
   */
  static setControlsFrozen(frozen: boolean): void;
}

/**
 * Client camera manipulation, cinematic interpolation, and raycast helpers.
 * @luaReceiver Camera
 */
export declare class Camera {
  /**
   * Returns the current active camera world position.
   * @returns Camera 3D position vector.
   */
  static getPosition(): Vector3;

  /**
   * Returns the normalized forward direction vector of the active camera.
   * @returns Forward unit vector.
   */
  static getForwardVector(): Vector3;

  /**
   * Transitions to a scripted cinematic camera at the specified position and target.
   * @param position Camera placement coordinates.
   * @param lookAt Target coordinates the camera faces.
   * @param blendSeconds Smooth blend duration in seconds.
   * @returns Resolves once the camera blend finishes.
   */
  static setScriptedView(position: Vector3, lookAt: Vector3, blendSeconds?: number): Promise<void>;

  /**
   * Restores control back to the default gameplay follow camera.
   * @param blendSeconds Smooth blend duration in seconds.
   */
  static resetToGameplay(blendSeconds?: number): void;

  /**
   * Triggers a screen shake impulse on the local camera.
   * @param intensity Shake strength (0.1 - 2.0).
   * @param durationSeconds Duration in seconds.
   */
  static shake(intensity: number, durationSeconds: number): void;
}

/**
 * Client keyboard, mouse, and controller input bindings.
 * @luaReceiver Input
 */
export declare class Input {
  /**
   * Registers a handler when a specific key is pressed down.
   * @param key Key code or label (e.g. 'F', 'E', 'Escape', 'F5').
   * @param handler Callback invoked on key press.
   */
  static onKeyDown(key: string, handler: () => void): void;

  /**
   * Registers a handler when a specific key is released.
   * @param key Key code or label.
   * @param handler Callback invoked on key release.
   */
  static onKeyUp(key: string, handler: () => void): void;

  /**
   * Checks if a key is currently held down.
   * @param key Key code or label.
   * @returns True if pressed.
   */
  static isKeyPressed(key: string): boolean;

  /**
   * Enables or disables mouse cursor visibility and UI pointer focus.
   * @param visible True to show the cursor.
   * @param lockGameInput True to block gameplay camera rotation while cursor is active.
   */
  static setCursorVisible(visible: boolean, lockGameInput?: boolean): void;
}

/**
 * Low-level ArcaneMP WebView panel manager (wrapped cleanly by arcanefx's UI.* bridge).
 * @luaReceiver WebView
 */
export declare class WebView {
  /**
   * Creates an HTML/JS WebView overlay panel from a resource file path or URL.
   * @param url Relative resource URI (e.g. 'ui/index.html') or HTTPS URL.
   * @param options Optional width, height, and transparency settings.
   * @returns Resolves with the created WebView handle.
   */
  static create(url: string, options?: Record<string, any>): Promise<Record<string, any>>;

  /**
   * Emits a structured message event into the WebView JavaScript context.
   * @param eventName Event name listened for inside the WebView.
   * @param payload JSON-serializable table payload.
   */
  static emit(eventName: string, payload: Record<string, any>): void;

  /**
   * Registers a callback for messages posted from the WebView page.
   * @param eventName Action identifier sent from the page.
   * @param handler Callback receiving the payload table.
   */
  static on(eventName: string, handler: (payload: Record<string, any>) => void): void;

  /**
   * Shows or hides the WebView surface.
   * @param visible True to display the WebView.
   */
  static setVisible(visible: boolean): void;

  /**
   * Destroys the WebView instance and frees browser memory.
   */
  static destroy(): void;
}

/**
 * Client-side spellcasting triggers, cooldown queries, and slot assignments.
 * @luaReceiver Spells
 */
export declare class Spells {
  /**
   * Casts a spell from the local player toward an optional world target coordinate.
   * @param spellName Spell identifier (e.g. 'Lumos', 'Accio', 'Protego', 'Expelliarmus').
   * @param target Optional target world coordinates.
   */
  static cast(spellName: string, target?: Vector3): void;

  /**
   * Checks whether a spell is currently on cooldown.
   * @param spellName Spell identifier.
   * @returns Remaining cooldown in seconds (0 if ready).
   */
  static getCooldown(spellName: string): number;

  /**
   * Assigns a spell to one of the player's four quick-cast spell diamond slots.
   * @param slotIndex Slot index from 1 to 4.
   * @param spellName Spell identifier.
   */
  static equipToSlot(slotIndex: number, spellName: string): void;

  /**
   * Registers a listener fired whenever the local player casts a spell.
   * @param handler Callback receiving spellName and target position.
   */
  static onCast(handler: (spellName: string, target: Vector3) => void): void;
}

/**
 * Client character appearance, outfit presets, and animation playback API.
 * @luaReceiver Character
 */
export declare class Character {
  /**
   * Applies a visual outfit preset or gear table to the local character.
   * @param appearance Table of appearance slot keys and asset IDs.
   * @returns Resolves true when assets finish streaming.
   */
  static applyAppearance(appearance: Record<string, any>): Promise<boolean>;

  /**
   * Plays an animation montage on the local character mesh.
   * @param montageId Animation asset identifier.
   * @param blendInSeconds Blend-in duration.
   */
  static playMontage(montageId: string, blendInSeconds?: number): void;

  /**
   * Stops any currently playing scripted montage.
   * @param blendOutSeconds Blend-out duration.
   */
  static stopMontage(blendOutSeconds?: number): void;
}

/**
 * Client-side local audio playback for UI chimes, ambient cues, and spatial sound.
 * @luaReceiver Audio
 */
export declare class Audio {
  /**
   * Plays a 2D UI or feedback sound locally for the client.
   * @param soundName Sound asset identifier.
   * @param volume Gain multiplier (0.0 - 1.0).
   */
  static play2D(soundName: string, volume?: number): void;

  /**
   * Plays a localized 3D sound at a world position.
   * @param soundName Sound asset identifier.
   * @param position World coordinates.
   * @param volume Gain multiplier (0.0 - 1.0).
   */
  static play3D(soundName: string, position: Vector3, volume?: number): void;
}

/**
 * Client-side read-only world queries and local environmental helpers.
 * @luaReceiver World
 */
export declare class World {
  /**
   * Performs a raycast from start to end coordinates against world geometry.
   * @param start Ray origin vector.
   * @param endPos Ray destination vector.
   * @returns Hit result table with hit boolean, position, and normal, or nil.
   */
  static raycast(start: Vector3, endPos: Vector3): Record<string, any> | undefined;

  /**
   * Returns the current client-synchronized time of day.
   * @returns Table containing hour and minute.
   */
  static getTimeOfDay(): { hour: number; minute: number };
}
