# QA, TEST & ANDROID RELEASE PLAN — V1.0
**K-POP KAIJU: NEXT GENERATION · BGS-013**

**Status:** Test plan documented. No tests are claimed as executed by this file.

## 1. QA strategy
Test early and continuously. Keep unit, integration, browser runtime, device performance, asset validation, accessibility, regression and Android packaging results separate.

## 2. Test layers
### Static and unit
- Type checking and lint.
- Content schema validation.
- Combat damage and status calculations.
- Relic compatibility and synchronization.
- Mission objective state transitions.
- Save schema and migration.
- Companion AI state transition guards.

### Integration
- Player input → combat action → hit detection → damage result.
- Character switch → camera → HUD → active skill.
- Squad AI → target selection → support ability.
- Relic synchronization → effect → save persistence.
- Region load → mission trigger → unload → return.
- Audio/UI state during pause and backgrounding.

### Runtime / end-to-end
- Launch and title screen.
- Start a mission.
- Complete an objective.
- Defeat a standard KAIJU.
- Complete a boss phase sequence.
- Switch characters.
- Use a relic interaction.
- Save, close, relaunch and restore.
- Pause/resume and app background/foreground.

### Performance
- FPS and frame-time distribution.
- Memory at startup and after repeated region transitions.
- Texture and mesh load time.
- Draw calls and animation cost.
- Particle overdraw.
- Thermal stability over sustained play.
- Input latency and camera response.
- WebGL context loss/recovery.

### Accessibility and UX
- HUD at 720×1600.
- Button reachability and overlap.
- Text/subtitle readability.
- Reduced flashes and camera shake.
- Color-independent warnings.
- Settings persistence.

## 3. Reference device matrix
Primary: Tecno Spark 40, Android 15, Chrome mobile, 4 GB RAM, 720×1600.  
Secondary devices should be added only when actually available. Desktop browser tests are useful but do not replace physical-device testing.

## 4. Proposed acceptance targets
- Low profile aims for stable 30 FPS on reference device.
- No repeatable progression-blocking bug.
- No uncontrolled memory growth after repeated region transitions.
- No loss of mission completion state after save/reload.
- No critical boss telegraph hidden by UI/VFX.
- No crash in the agreed smoke-test sequence.
- All required controls usable on touch.
These are targets pending measurement, not current results.

## 5. Android release workflow
1. Stabilize and test the web build.
2. Choose a maintained Android packaging route after checking WebGL compatibility.
3. Pin runtime, SDK, JDK, build tools and wrapper versions.
4. Configure reproducible CI.
5. Run tests and export a debug APK.
6. Verify APK exists, is non-empty and has expected package metadata.
7. Record SHA-256, file size, commit SHA and workflow run.
8. Install and smoke-test on a physical device.
9. Configure release signing only with owner-managed secrets.
10. Produce release APK and companion archive if useful.
11. Verify final artifact and provide direct delivery link.

Never commit signing keys, passwords, API keys or private tokens. A debug APK is not a production-signed release.

## 6. Evidence record template
For every run record:
- date/time;
- commit SHA;
- workflow name and run URL;
- runner/tool versions;
- test command;
- result and failure logs;
- artifact name/type/size;
- SHA-256;
- tested device and OS;
- tester;
- limitations and unresolved issues.

## 7. Status reporting
- DOCUMENTED: test plan exists.
- IMPLEMENTED: code exists.
- BUILD SUCCEEDED: named build completed.
- TESTED: named tests ran and passed.
- VALIDATED (CLOUD): automated checks and artifact inspection passed.
- VALIDATED (DEVICE): physical-device acceptance passed.
- DELIVERED: exact verified artifact linked.

Never claim device validation from an emulator or desktop browser. Never claim APK delivery before verifying the file.
