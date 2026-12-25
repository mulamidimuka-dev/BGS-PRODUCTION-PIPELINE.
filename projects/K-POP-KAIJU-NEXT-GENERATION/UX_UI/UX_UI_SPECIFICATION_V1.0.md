# UX/UI SPECIFICATION — V1.0
**K-POP KAIJU: NEXT GENERATION · BGS-013**  
**Status:** DOCUMENTED / PROPOSED; not yet approved or implemented.

## 1. UX principles
- Touch-first, thumb-reachable controls for portrait-independent landscape gameplay.
- Combat clarity over decoration.
- Colorful K-pop-inspired identity with controlled visual density.
- Consistent iconography, readable typography and responsive layouts.
- All critical information uses shape, icon and text as well as color.
- Menus remain lightweight and fast on 4 GB RAM devices.

## 2. Orientation and safe areas
Gameplay target: landscape. Menus should adapt to device aspect ratio and safe areas. The 720×1600 reference device must be tested in both orientation transitions and browser full-screen behavior. Avoid placing essential buttons under system gestures or browser chrome.

## 3. Core screens
1. Splash / studio identity.
2. Game logo and loading.
3. Title screen.
4. Main hub / POP CITY.
5. Squad management.
6. Operative profile and skills.
7. Relic synchronization.
8. Region / mission selection.
9. Mission briefing.
10. Gameplay HUD.
11. Pause menu.
12. Results and rewards.
13. Inventory / equipment.
14. Settings and accessibility.
15. Save / load recovery.

BGS identity sequence proposal: black opening screen → animated game logo → BLIZZARD GAME STUDIO mark → loading. Use “BLIZZARD GAME STUDIO” as a subtle recurring signature, not an obstruction. Slogan: LESS TALK, MORE PLAY.

## 4. Gameplay HUD
- Top-left: player health and key status.
- Upper area: mission objective and compact squad status.
- Bottom-left: virtual movement stick.
- Bottom-right: attack, dodge and skill buttons.
- Lower center: character switch / squad quick action.
- Context action near interaction target.
- Boss health and phase indicator near top center.
- Optional small developer diagnostics only in development builds, never exposed as a normal gameplay feature.

The HUD must scale for small screens and allow button-size/opacity adjustments.

## 5. Combat feedback
- Attack hit: brief impact response and sound.
- Weakness hit: distinct symbol and animation.
- Stagger: explicit state indicator.
- Incoming boss attack: directional telegraph and readable ground marker.
- Skill ready: icon state plus subtle pulse.
- Cooldown: numeric or radial progress.
- Companion support: small portrait indicator and cooldown state.
- Relic sync: meter plus short, non-blocking effect.

Do not cover the enemy silhouette with VFX. Avoid using flashing effects as the only warning.

## 6. Menus and navigation
Use a small number of stable top-level categories: PLAY, SQUAD, RELICS, WORLD, COLLECTION, SETTINGS. Do not create nested menus deeper than necessary. Back action always returns to the previous safe state. During missions, pause must expose Resume, Settings and Exit Mission with clear consequences.

## 7. Accessibility
- UI scale and button scale.
- Subtitle size and background.
- Camera sensitivity.
- Aim assistance.
- Vibration on/off.
- Reduced camera shake.
- Reduced flashes and screen distortion.
- High-contrast telegraph mode.
- Audio sliders for music, SFX and voice.
- Color-blind-safe indicators.

## 8. UX states
Every interactive component must define idle, focused/selected, pressed, disabled, loading, success, error and unavailable states as appropriate. Network-dependent states must not block core offline gameplay.

## 9. Acceptance criteria
- All primary actions reachable without awkward finger overlap.
- HUD remains legible at 720×1600 and common Android aspect ratios.
- Pause/resume does not duplicate mission state.
- Critical warnings are perceivable without color alone.
- Settings persist across app restarts.
- No UI element blocks required boss telegraphs.
