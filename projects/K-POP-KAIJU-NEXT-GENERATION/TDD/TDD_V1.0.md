# TECHNICAL DESIGN DOCUMENT — V1.0
**K-POP KAIJU: NEXT GENERATION · BGS-013**

**Status:** DOCUMENTED / PROPOSED. Babylon.js is a candidate only. Final engine selection requires a representative target-device benchmark and explicit gate approval.

## 1. Technical goals
Deliver a responsive third-person 3D action-RPG on Android-class hardware, initially validated in Chrome mobile. Priorities: stable controls, deterministic gameplay systems, predictable memory use, modular content loading, offline-capable core loop and reproducible builds.

## 2. Candidate stack
- Runtime candidate: Babylon.js.
- Language: TypeScript preferred for production code; JavaScript output.
- Graphics: WebGL 2.0 baseline. WebGPU is optional future capability, never required for launch.
- Content: glTF 2.0 / GLB, KTX2 textures where supported, compressed audio.
- Build: Vite or equivalent static bundler, pinned dependencies and lockfile.
- Tests: unit tests for pure systems; browser automation and manual device smoke tests for runtime.
- Android packaging: only after web runtime is stable; evaluate Capacitor or another maintained wrapper based on WebGL support, offline assets and lifecycle behavior.

All tools and versions must be pinned after the benchmark. Do not infer compatibility from desktop success.

## 3. Engine decision gate
Build a benchmark scene containing:
- one fully rigged operative with idle/run/attack/dodge/skill animations;
- three AI companion proxies with navigation and combat states;
- one representative region cell with terrain, buildings, foliage and lighting;
- one KAIJU with animated skeleton and multiple attack states;
- representative particles, hit effects, shadows and post-processing;
- touch HUD and camera controls.

Measure on the Tecno Spark 40: average and 1% low FPS, frame time, memory, load time, thermal behavior, context loss, input latency and battery impact. If Babylon.js cannot meet agreed thresholds with acceptable visual quality, document the evidence and evaluate a different free engine. No engine switch by intuition alone.

## 4. Runtime architecture
Suggested modules:
- AppBootstrap: startup, feature detection, error boundary.
- GameState: authoritative state machine and scene lifecycle.
- WorldStreamer: region cells, loading queue, unloading and cache.
- AssetRegistry: manifest, hashes, version and license metadata.
- CharacterSystem: stats, animation state, equipment and skills.
- SquadSystem: player slot, companion roster, switching and commands.
- CombatSystem: hit detection, damage, status, stagger and encounter rules.
- KaijuAI: perception, telegraphs, phase graph and navigation.
- ResonanceSystem: compatibility, synchronization and effects.
- MissionSystem: objectives, triggers, rewards and completion.
- SaveSystem: versioned local save and migration.
- UIController: HUD, menus, settings and accessibility.
- AudioManager: music, SFX, voice and ducking.
- PerformanceManager: quality profile, resolution scale and telemetry.
- PlatformAdapter: browser lifecycle, storage and Android wrapper integration.

Systems should communicate through typed events or narrow interfaces, not direct circular dependencies.

## 5. Data model
Use versioned JSON or equivalent typed data assets for:
- operative definitions and progression;
- skill definitions and cooldowns;
- relic definitions and compatibility;
- KAIJU profiles, attacks and phases;
- mission definitions and rewards;
- region manifests and streaming cells;
- localization strings;
- accessibility and graphics settings.

Every content entity has a stable ID. Balance values are data-driven and not hard-coded into UI components. Validate schemas during build.

## 6. World streaming
Represent each region as a sequence of bounded cells. Maintain:
- current cell and neighbor prefetch;
- explicit memory budget;
- priority queue for visible and mission-critical assets;
- cancellation of obsolete loads;
- deterministic unload/dispose;
- cache limits and LRU policy;
- transition fallback if a cell fails to load.

Avoid loading every region at startup. Keep mission-critical gameplay data local. Provide a clear loading state and recover from failed asset fetches.

## 7. Rendering and performance
- Frustum and distance culling.
- LOD groups for characters, KAIJU and environment.
- Instancing for repeated props.
- Texture atlases or texture arrays where appropriate.
- Compressed textures and mipmaps.
- Pooled particles and transient objects.
- Limit real-time shadow casters; use baked or simplified lighting where suitable.
- Adaptive render resolution and quality presets.
- Limit transparent overdraw and full-screen post effects.
- Avoid excessive skeletal meshes on screen.
- Pause animation/audio work when the app is backgrounded.
- Handle WebGL context loss and restoration gracefully.

Proposed profiles: Low / Balanced / High. Low is the reference target. Quality settings must not change combat fairness or hide critical telegraphs.

## 8. Controls and camera
Use normalized input actions rather than direct button-to-gameplay coupling. Support touch, keyboard and gamepad for development. Camera collision, smoothing and sensitivity are data-driven. Boss framing must preserve player visibility and telegraph readability. Include a manual camera reset.

## 9. AI and combat simulation
Use finite-state machines or behavior trees with bounded update rates. Companion decision logic can run at a lower frequency than player input and animation. Navigation must support recovery from blocked paths. Boss phases should be explicit state graphs with transition guards. Damage and status resolution must be deterministic within a frame step.

## 10. Save and offline
- Local save slots with schema version and migration.
- Atomic write or safe temp-then-rename pattern where supported.
- Save after mission completion and major progression events.
- Never store credentials or secrets in client assets.
- Core single-player gameplay must not require a network connection.
- Cloud sync is not in initial scope.

## 11. Security and privacy
No secrets in source, public repository or client bundle. Avoid collecting personal data. If telemetry is ever added, make it opt-in, documented and minimal. External AI services are not required for the core game. Any future account or network service requires a separate privacy/security review.

## 12. Build and repository standards
- Keep source, docs, manifests, tests and workflows separate.
- Pin package versions and commit lockfiles.
- Use deterministic build scripts.
- Validate all content manifests and schema.
- Add static checks and unit tests before large content expansion.
- Build a web artifact first; Android packaging is a separate verified step.
- Keep build logs, artifact names, commit SHA and checksums.

## 13. Proposed performance acceptance targets
These are targets to measure, not claims:
- Low profile: aim for stable 30 FPS on reference device.
- Input feedback: immediate visual response; avoid long main-thread stalls.
- Startup: show useful progress and avoid a blank screen.
- Streaming: no repeated long freeze when entering adjacent cells.
- Memory: stable after repeated region transitions; no unbounded asset retention.
- Recovery: app survives background/foreground transitions and WebGL context loss where the browser permits.

## 14. Technical risks
- WebGL driver differences on mobile.
- Browser memory pressure and tab eviction.
- Large skeletal KAIJU models and animation cost.
- Particle overdraw and transparent materials.
- Asset download size and offline storage limits.
- AI navigation in segmented environments.
- Android wrapper lifecycle differences.

Each risk must have a reproduction test and mitigation. No claim of compatibility before device verification.

## 15. Technical acceptance
The engine benchmark, vertical slice, memory/streaming tests, save migration tests, input tests, WebGL recovery tests and Android package smoke test must all be recorded separately. A successful browser build is not an Android release.
