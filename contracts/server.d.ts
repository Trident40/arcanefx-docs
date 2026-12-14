/**
 * ArcaneMP Server Runtime TypeScript Contract for ArcaneFX (arcanefx)
 * Official reference model: https://docs.arcane.mp/reference/server/
 */

/**
 * 3D Cartesian coordinate vector used for world positions, rotations, and velocities.
 * @luaReceiver vec
 */
export interface Vector3 {
  /** Horizontal X axis coordinate. */
  x: number;
  /** Horizontal Y axis coordinate. */
  y: number;
  /** Vertical Z axis coordinate. */
  z: number;
}

/**
 * RGBA color representation with channel values from 0 to 255.
 * @luaReceiver color
 */
export interface Color {
  /** Red channel intensity (0-255). */
  r: number;
  /** Green channel intensity (0-255). */
  g: number;
  /** Blue channel intensity (0-255). */
  b: number;
  /** Alpha opacity channel (0-255). */
  a: number;
}

/**
 * Unit quaternion representing 3D orientation without gimbal lock.
 * @luaReceiver quat
 */
export interface Quaternion {
  /** X imaginary component. */
  x: number;
  /** Y imaginary component. */
  y: number;
  /** Z imaginary component. */
  z: number;
  /** W scalar component. */
  w: number;
}

/**
 * Replicated key-value store attached to players, NPCs, beasts, or the global world.
 * Changes made on the server automatically synchronize to connected clients.
 * @luaReceiver stateBag
 */
export interface StateBag {
  /**
   * Reads a replicated value from the state bag.
   * @param key State key name.
   * @returns Stored value or nil if unset.
   */
  get(key: string): any;

  /**
   * Writes a value to the state bag and replicates it to subscribed clients.
   * @param key State key name.
   * @param value Serializable value to store.
   * @param replicated Whether to synchronize this key across the network.
   */
  set(key: string, value: any, replicated?: boolean): void;

  /**
   * Checks whether a key exists in this state bag.
   * @param key State key name.
   * @returns True if the key is defined.
   */
  has(key: string): boolean;

  /**
   * Subscribes to changes on a specific state bag key.
   * @param key State key name to watch.
   * @param handler Callback receiving the new value and previous value.
   */
  onChange(key: string, handler: (newValue: any, oldValue: any) => void): void;
}

/**
 * Authoritative server event bus for built-in ArcaneMP lifecycle and gameplay hooks.
 * @luaReceiver Events
 */
export declare class Events {
  /**
   * Registers a listener for a built-in ArcaneMP server event.
   * @param eventName Name of the server event (e.g. 'playerJoined', 'playerLeft', 'playerSpawned').
   * @param handler Callback invoked when the event fires.
   */
  static on(eventName: string, handler: (...args: any[]) => void): void;

  /**
   * Registers a one-time listener that removes itself after its first invocation.
   * @param eventName Name of the server event.
   * @param handler Callback invoked once.
   */
  static once(eventName: string, handler: (...args: any[]) => void): void;

  /**
   * Removes a previously registered listener from an event.
   * @param eventName Name of the server event.
   * @param handler Callback reference to unsubscribe.
   */
  static off(eventName: string, handler: (...args: any[]) => void): void;

  /**
   * Emits a server-local event to all listeners within the runtime.
   * @param eventName Event identifier.
   * @param args Event payload arguments.
   */
  static emit(eventName: string, ...args: any[]): void;
}

/**
 * Authoritative server representation of a connected player.
 * @luaReceiver player
 */
export declare class BasePlayer {
  /** Unique runtime session identifier for this player. */
  readonly id: number;

  /** Persistent ArcaneMP account identifier. */
  readonly accountId: string;

  /** Replicated key-value state bag bound to this player entity. */
  readonly state: StateBag;

  /**
   * Returns the player's current display name.
   * @returns Player display name.
   */
  getName(): string;

  /**
   * Returns the player's current world coordinates.
   * @returns Current 3D position vector.
   */
  getPosition(): Vector3;

  /**
   * Teleports the player to the specified world position.
   * @param position Target world coordinates.
   * @param rotation Optional facing rotation vector.
   */
  setPosition(position: Vector3, rotation?: Vector3): void;

  /**
   * Returns the player's current health points.
   * @returns Health value.
   */
  getHealth(): number;

  /**
   * Sets the player's health points on the server.
   * @param amount Target health amount.
   */
  setHealth(amount: number): void;

  /**
   * Moves the player into a specific virtual world routing bucket.
   * @param worldId Virtual world ID (0 is the default public world).
   */
  setVirtualWorld(worldId: number): void;

  /**
   * Returns the player's active virtual world ID.
   * @returns Virtual world number.
   */
  getVirtualWorld(): number;

  /**
   * Sends a private chat message directly to this player.
   * @param message Text message to display.
   * @param color Optional RGBA message tint.
   */
  sendChat(message: string, color?: Color): void;

  /**
   * Emits an ArcaneMP runtime event specifically to this player's client.
   * @param eventName Event identifier.
   * @param args Arguments passed to the client listener.
   */
  emitClient(eventName: string, ...args: any[]): void;

  /**
   * Disconnects the player from the server with a visible reason message.
   * @param reason Reason displayed on the disconnect screen.
   */
  kick(reason: string): void;

  /**
   * Persists the player's current character appearance and position snapshot.
   * @returns Resolves true when saved to server storage.
   */
  saveProfile(): Promise<boolean>;
}

/**
 * Global player registry for querying and iterating connected players.
 * @luaReceiver Players
 */
export declare class Players {
  /**
   * Returns an array-style table of all currently connected players.
   * @returns List of BasePlayer instances.
   */
  static getAll(): BasePlayer[];

  /**
   * Looks up a connected player by their runtime session ID.
   * @param id Session player ID.
   * @returns Matching BasePlayer or nil.
   */
  static getById(id: number): BasePlayer | undefined;

  /**
   * Looks up a connected player by their persistent ArcaneMP account ID.
   * @param accountId Account identifier string.
   * @returns Matching BasePlayer or nil.
   */
  static getByAccountId(accountId: string): BasePlayer | undefined;

  /**
   * Returns the total number of players currently connected.
   * @returns Connected player count.
   */
  static getCount(): number;

  /**
   * Finds all players within a spherical radius of a world coordinate.
   * @param coords Center world coordinates.
   * @param radius Search radius in meters.
   * @returns List of nearby BasePlayer instances.
   */
  static getNearby(coords: Vector3, radius: number): BasePlayer[];

  /**
   * Finds all players within a spherical radius of a world coordinate (alias of getNearby).
   * @param origin Center coordinate.
   * @param radius Search radius in meters.
   * @returns List of nearby BasePlayer instances.
   */
  static getInRadius(origin: Vector3, radius: number): BasePlayer[];

  /**
   * Sends a chat message only to players within a spherical radius of a world coordinate.
   * Ideal for proximity chat and local area announcements in 300-player shards.
   * @param coords Center world coordinates.
   * @param radius Broadcast radius in meters.
   * @param message Text message to deliver.
   * @param color Optional RGBA message tint.
   */
  static broadcastNearby(coords: Vector3, radius: number, message: string, color?: Color): void;
}

/**
 * High-concurrency server-to-client networking and RPC bridge provided by arcanefx.
 * Includes spatial proximity dispatch and targeted player batching for 300-player shards.
 * @luaReceiver Net
 * @luaSeparator .
 */
export declare class Net {
  /**
   * Registers a server listener for a client-triggered event (subject to config.json netRateLimitPerSec).
   * @param eventName Event identifier.
   * @param handler Callback receiving the sending BasePlayer and payload arguments.
   */
  static on(eventName: string, handler: (player: BasePlayer, ...args: any[]) => void): void;

  /**
   * Registers a request/response RPC handler callable from clients via Net.request().
   * @param rpcName RPC identifier.
   * @param handler Callback returning a JSON-serializable response table.
   */
  static handle(rpcName: string, handler: (player: BasePlayer, ...args: any[]) => any): void;

  /**
   * Emits a networked event to a single target player.
   * @param player Target BasePlayer instance.
   * @param eventName Event identifier.
   * @param args Event payload arguments.
   */
  static emitClient(player: BasePlayer, eventName: string, ...args: any[]): void;

  /**
   * Emits a networked event only to players within a spatial radius of world coordinates.
   * Avoids unnecessary network fan-out on 300-player servers.
   * @param coords Origin world coordinates.
   * @param radius Delivery radius in meters.
   * @param eventName Event identifier.
   * @param args Event payload arguments.
   */
  static emitNearby(coords: Vector3, radius: number, eventName: string, ...args: any[]): void;

  /**
   * Emits a networked event to an explicit array-style table of BasePlayer instances.
   * @param playersTable List of target BasePlayer instances.
   * @param eventName Event identifier.
   * @param args Event payload arguments.
   */
  static emitToPlayers(playersTable: BasePlayer[], eventName: string, ...args: any[]): void;

  /**
   * Broadcasts a networked event to every connected player on the server.
   * @param eventName Event identifier.
   * @param args Event payload arguments.
   */
  static broadcast(eventName: string, ...args: any[]): void;
}

/**
 * Global world simulation controller for time, weather, virtual worlds, and environmental effects.
 * @luaReceiver World
 */
export declare class World {
  /** Global replicated state bag for server-wide world metadata. */
  static readonly state: StateBag;

  /**
   * Sets the synchronized in-game clock time.
   * @param hour Hour of day (0-23).
   * @param minute Minute of hour (0-59).
   */
  static setTimeOfDay(hour: number, minute: number): void;

  /**
   * Returns the current in-game hour and minute table.
   * @returns Table containing hour and minute fields.
   */
  static getTimeOfDay(): { hour: number; minute: number };

  /**
   * Changes the active synchronized weather preset across the world.
   * @param preset Weather preset identifier (e.g. 'Clear', 'Rain', 'Storm', 'Snow', 'Fog').
   * @param transitionSeconds Blend duration in seconds.
   */
  static setWeather(preset: string, transitionSeconds?: number): void;

  /**
   * Sets the active calendar season across the realm.
   * @param season Season name ('Spring', 'Summer', 'Autumn', 'Winter').
   */
  static setSeason(season: string): void;

  /**
   * Triggers a synchronized visual particle effect at a world position.
   * @param effectName Effect asset identifier.
   * @param position World coordinates.
   * @param virtualWorld Optional virtual world ID.
   */
  static playEffect(effectName: string, position: Vector3, virtualWorld?: number): void;
}

/**
 * Server-side chat broadcast and command registration utilities.
 * @luaReceiver Chat
 */
export declare class Chat {
  /**
   * Broadcasts a formatted chat message to all connected players.
   * @param payload Message text or structured chat payload table.
   */
  static broadcast(payload: string | { sender?: string; message: string; color?: Color }): void;

  /**
   * Sends a message to all players inside a specific virtual world.
   * @param worldId Target virtual world ID.
   * @param message Text to deliver.
   * @param color Optional RGBA tint.
   */
  static sendToWorld(worldId: number, message: string, color?: Color): void;

  /**
   * Registers a server-side slash command handler.
   * @param command Command name without leading slash.
   * @param handler Callback receiving the invoking player and argument list.
   */
  static registerCommand(command: string, handler: (player: BasePlayer, args: string[]) => void): void;
}

/**
 * Server-side NPC and companion character spawning and lifecycle manager.
 * @luaReceiver CharacterManager
 */
export declare class CharacterManager {
  /**
   * Spawns a networked NPC character at the specified world coordinates.
   * @param archetype Character archetype or preset ID.
   * @param position Spawn coordinates.
   * @param virtualWorld Optional virtual world ID.
   * @returns Resolves with the spawned character handle table.
   */
  static spawn(archetype: string, position: Vector3, virtualWorld?: number): Promise<Record<string, any>>;

  /**
   * Despawns an active networked NPC by its entity ID.
   * @param entityId Networked character entity ID.
   */
  static despawn(entityId: number): void;

  /**
   * Moves an NPC toward a target world coordinate.
   * @param entityId Networked character entity ID.
   * @param target Destination coordinates.
   * @param speed Movement speed multiplier.
   */
  static moveTo(entityId: number, target: Vector3, speed?: number): void;
}

/**
 * Server-side magical beast spawning, behavior, and care manager.
 * @luaReceiver BeastManager
 */
export declare class BeastManager {
  /**
   * Spawns a networked magical beast in the world.
   * @param species Beast species identifier (e.g. 'Hippogriff', 'Niffler', 'Thestral', 'Mooncalf').
   * @param position World spawn coordinates.
   * @param virtualWorld Optional virtual world ID.
   * @returns Resolves with the spawned beast entity table.
   */
  static spawn(species: string, position: Vector3, virtualWorld?: number): Promise<Record<string, any>>;

  /**
   * Removes an active beast from the world.
   * @param beastId Networked beast entity ID.
   */
  static despawn(beastId: number): void;

  /**
   * Lists all active beast entities currently tracked by the server.
   * @returns Table of active beast handles.
   */
  static getAll(): Record<string, any>[];
}

/**
 * Spatial trigger volumes and protected sanctuary zone manager.
 * @luaReceiver Zones
 */
export declare class Zones {
  /**
   * Creates a named spherical or box trigger zone in the world.
   * @param zoneId Unique zone identifier.
   * @param center Zone center coordinates.
   * @param radius Trigger radius in meters.
   * @param options Optional flags (e.g. safeZone, virtualWorld).
   */
  static createSphere(zoneId: string, center: Vector3, radius: number, options?: Record<string, any>): void;

  /**
   * Removes an existing zone by ID.
   * @param zoneId Zone identifier to delete.
   */
  static remove(zoneId: string): void;

  /**
   * Registers a callback when a player enters a zone.
   * @param zoneId Zone identifier.
   * @param handler Callback receiving the entering player.
   */
  static onEnter(zoneId: string, handler: (player: BasePlayer) => void): void;

  /**
   * Registers a callback when a player exits a zone.
   * @param zoneId Zone identifier.
   * @param handler Callback receiving the exiting player.
   */
  static onExit(zoneId: string, handler: (player: BasePlayer) => void): void;
}

/**
 * Instanced dueling arena and wave combat encounter manager.
 * @luaReceiver Arenas
 */
export declare class Arenas {
  /**
   * Creates an instanced arena match inside an isolated virtual world.
   * @param arenaId Arena template identifier.
   * @param participants List of participating BasePlayer instances.
   * @param options Match configuration (rounds, wager, ruleset).
   * @returns Resolves with the created arena instance table.
   */
  static createMatch(arenaId: string, participants: BasePlayer[], options?: Record<string, any>): Promise<Record<string, any>>;

  /**
   * Ends an active arena match and restores players to the main world.
   * @param matchId Active match identifier.
   * @param winner Optional winning player.
   */
  static endMatch(matchId: string, winner?: BasePlayer): void;
}

/**
 * Dynamic world camps, enemy encampments, and loot container manager.
 * @luaReceiver Camps
 */
export declare class Camps {
  /**
   * Spawns a dynamic enemy or sanctuary camp at the given position.
   * @param campTemplate Template identifier.
   * @param position World coordinates.
   * @returns Unique camp instance ID.
   */
  static spawnCamp(campTemplate: string, position: Vector3): string;

  /**
   * Resets all enemies and loot containers inside an active camp.
   * @param campId Camp instance ID.
   */
  static resetCamp(campId: string): void;

  /**
   * Removes a camp instance and cleans up its entities.
   * @param campId Camp instance ID.
   */
  static destroyCamp(campId: string): void;
}

/**
 * Server-authoritative potion brewing recipes and cauldron session manager.
 * @luaReceiver Brewing
 */
export declare class Brewing {
  /**
   * Registers a custom potion recipe on the server.
   * @param recipeId Unique potion recipe identifier.
   * @param config Recipe ingredients, brewDurationSeconds, and yield item.
   */
  static registerRecipe(recipeId: string, config: Record<string, any>): void;

  /**
   * Starts a brewing timer for a player at a cauldron station.
   * @param player Player initiating the brew.
   * @param recipeId Recipe identifier.
   * @returns Resolves true if brewing completed without interruption.
   */
  static startBrew(player: BasePlayer, recipeId: string): Promise<boolean>;
}

/**
 * Server-side 3D spatial audio emitter and music cue controller.
 * @luaReceiver Audio
 */
export declare class Audio {
  /**
   * Plays a 3D spatial sound cue for nearby players in a world.
   * @param soundName Sound asset key.
   * @param position Emitter coordinates.
   * @param volume Gain multiplier (0.0 - 1.0).
   */
  static playAtPosition(soundName: string, position: Vector3, volume?: number): void;

  /**
   * Plays a non-positional sound effect directly for a single player.
   * @param player Target player.
   * @param soundName Sound asset key.
   * @param volume Gain multiplier (0.0 - 1.0).
   */
  static playForPlayer(player: BasePlayer, soundName: string, volume?: number): void;
}
