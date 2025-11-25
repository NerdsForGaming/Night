# NightV2 Motion Graphics Video Plan

## 1. Concept & Direction
**Goal**: Introduce NightV2 as the ultimate productivity tool for students.
**Vibe**: Premium, Intelligent, Seamless. Think Apple's "Don't Blink" or Google's "Design" videos.
**Visual Style**: High contrast. Deep blacks (Night mode) mixed with clean whites (Paper). Neon accents (Blue/Purple) for "AI" and "Focus".
**Audio**: Upbeat, rhythmic, minimal electronic/bass. Sound effects are crucial (clicks, whooshes, pops).

## 2. Visual Identity
*   **Color Palette**:
    *   **Backgrounds**: Deep Charcoal (`#121212`) or Pure White (`#FFFFFF`) - use high contrast cuts.
    *   **Accents**: Electric Blue (`#2563EB`), Vivid Purple (`#9333EA`), Success Green (`#16A34A`).
*   **Typography**: `Inter` or `SF Pro Display`. Bold weights for headlines, clean regular for UI.
*   **Motion**:
    *   **Easing**: All movements must have aggressive easing (e.g., `Expo.easeOut` or `Quint.easeOut`). No linear moves.
    *   **Speed**: Snappy. Things shouldn't "drift"; they should *arrive*.

## 3. Storyboard & Script (60 Seconds)

| Time | Visual Action | Text / Copy | Audio / SFX |
| :--- | :--- | :--- | :--- |
| **0:00-0:05** | **Intro**. Fast cuts of chaotic student life: messy papers, scattered books, blurry clock. Screen goes BLACK. | "School is chaos." | Fast ticking clock. Sudden silence on black. |
| **0:05-0:10** | **The Reveal**. A single glowing dot expands into the Night logo. Smooth, liquid animation. Background turns to sleek dark mode. | "Bring order to the night." | Deep bass drop. Digital "boot up" sound. |
| **0:10-0:20** | **Dashboard**. The Dashboard UI flies in, tilted in 3D space. The "Study Time" and "Test Score" cards pop up one by one in sync with the beat. | "Your Academic Command Center." | Rhythmic pops for each card appearing. Whoosh for 3D tilt. |
| **0:20-0:30** | **Flashcards**. Transition to Flashcards view. A card flies to center screen. It flips (3D rotation) to reveal the answer. Particles emit on flip. | "Master any subject."<br>"AI-Powered Recall." | Paper flip sound. "Ding" for correct answer. |
| **0:30-0:40** | **Focus Mode**. Camera zooms into a specific course module (e.g., Physics). The UI elements fade away, leaving only the content. | "Distraction-free learning." | Ambient underwater/muffled sound effect (focus). |
| **0:40-0:50** | **Montage**. Rapid fire cuts of features: Kanban board moving items, checkbox being ticked, dark mode toggle, mobile view. | "Plan."<br>"Track."<br>"Succeed." | Fast paced beat. Mechanical keyboard clicks. |
| **0:50-1:00** | **Outro**. The Night logo re-assembles. A "Get Started" button pulses. URL fades in. | "NightV2"<br>"Master Your Classes." | Final bass hit. Reverb tail out. |

## 4. Production Checklist
### Assets
- [ ] **Screen Recordings**: Capture high-res (4K if possible) walkthroughs of:
    - Dashboard (hovering over stats).
    - Flashcards (flipping cards).
    - Course navigation.
- [ ] **UI Elements**: Export SVG icons (Brain, Book, CheckCircle) for standalone animations.
- [ ] **Music**: Find a track with a strong beat and "drops" to sync transitions to.

### DaVinci Resolve / Fusion Tips
1.  **Spline Editor is King**: Never leave keyframes as default. Select all keyframes -> Press `F` (Flat) -> Drag handles to create an "S" curve. This makes movement feel natural and premium.
2.  **Motion Blur**: Enable "Motion Blur" in the settings of your Transform nodes. Shutter angle: 180. Quality: High. This is the difference between amateur and pro.
3.  **3D Camera**: Use the 3D system in Fusion (ImagePlane3D -> Merge3D -> Camera3D -> Renderer3D) for the UI tilt shots. It adds depth that 2D scaling can't match.
4.  **Glow**: Add a soft glow (Glow node) to the blue/purple accents to make them feel "electric".
5.  **Match Cuts**: Cut exactly on the beat. If the music has a snare hit, that's when the scene changes or a button is clicked.

## 5. Specific Shot Breakdown (Fusion)
### The "Card Flip" (0:25)
*   **Nodes**: `Loader` (Front Image) + `Loader` (Back Image) -> `ImagePlane3D` (for each).
*   **Animation**: Rotate the `Merge3D` node 180 degrees on the Y-axis.
*   **Trick**: Hide the "Back" plane until rotation > 90 degrees, or place them slightly apart back-to-back.
*   **Polish**: Add a `ParticleEmitter` that bursts small stars/circles when the card hits 180 degrees.

### The "Dashboard Fly-in" (0:10)
*   **Nodes**: `Loader` (Dashboard Screenshot) -> `Transform3D`.
*   **Animation**: Start with Z-position at -500 (far away) and Z-rotation at -20. Animate to Z=0 and Rotation=0.
*   **Curve**: Fast start, very slow end (Ease Out).
