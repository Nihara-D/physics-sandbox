# Physics Sandbox - Quick Start Guide

Welcome to the Interactive 3D Physics Sandbox! This guide will help you get started in under 5 minutes.

## Installation & Setup

### Prerequisites
- Node.js 18+ or later
- npm, yarn, or pnpm package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Quick Install
```bash
# Clone or navigate to project directory
cd physics-sandbox

# Install dependencies
pnpm install
# or: npm install
# or: yarn install

# Start development server
pnpm dev

# Open browser to http://localhost:3000
```

## Basic Usage

### Mode 1: Sandbox Builder (Start Here!)

**Goal:** Create structures and watch them fall/interact with physics

**Steps:**
1. The app opens in **Sandbox Builder** mode by default
2. A gray ground plane is automatically created
3. Click the **Box** button in the toolbar (pre-selected)
4. Click the **Add** button to spawn a box
5. Watch it fall! Press **Pause** to stop simulation
6. Click the box in the 3D view to select it
7. In the right panel, adjust:
   - **Mass:** Higher = heavier
   - **Friction:** Higher = stickier
   - **Bounciness:** Higher = more bouncy
8. Deselect by clicking the **X** button

**Experiment:**
- Try different object types (use toolbar buttons)
- Create towers and watch them collapse
- Adjust friction and restitution to see differences
- Use **Clear All** to reset

### Mode 2: Creature Designer

**Goal:** Design creatures that will be evolved

**Steps:**
1. Click **Creature Designer** in the left sidebar
2. Select creature type: **Soft** (organic) or **Rigid** (mechanical)
3. Click **Create Creature** button
4. View your creature in the left panel
5. Click **Mutate** to create genetic variants
6. Create 5-10 creatures to build population

**Tips:**
- Soft-body creatures have springy, organic motion
- Rigid-body creatures move like machines
- Mutations randomly change shape/mass/joints
- Delete creatures you don't like

### Mode 3: Evolution Simulator

**Goal:** Watch creatures evolve through natural selection

**Steps:**
1. Click **Evolution Simulator** in the left sidebar
2. Adjust **Population Size** slider (5-50 recommended)
3. Choose **Fitness Metric:**
   - **Speed:** Creatures that move farthest win
   - **Height:** Creatures that jump highest win
   - **Stability:** Smooth walkers win
   - **Hybrid:** Balanced challenge
4. Select **Environment:** Flat, Slope, Water, or Obstacles
5. Click **Start Evolution**
6. Watch creatures evolve in real-time!

**Understanding the Display:**
- **Generation:** Which generation of evolution
- **Best Fitness:** Best creature's score
- **Avg Fitness:** Population average
- **Status:** Running or Paused

**Tips:**
- Start with "Speed" metric and "Flat" environment
- Let evolution run for 10+ generations
- Change metrics to see different behaviors
- Click **Pause** to examine creatures
- **Reset** to start fresh with new population

## Controls

### Camera
- **Click + Drag:** Rotate view around object
- **Scroll:** Zoom in/out
- **Right-Click + Drag:** Pan camera (not in all modes)

### UI
- **Pause/Resume:** Toggle simulation play/pause (top header)
- **Debug:** Toggle FPS/stats display (top right)
- **Menu:** Toggle sidebar visibility (top left)

### Interactions
- **Click Object:** Select for editing (Sandbox mode)
- **Deselect:** Click X in properties panel or click empty space

## Tips & Tricks

### Getting Best Results

**For Sandbox:**
- Spawn objects in groups to create interesting interactions
- Adjust gravity in advanced settings for different planets
- Combine different masses and friction for complex behaviors

**For Creatures:**
- Mix soft and rigid body creatures
- Start with 3-4 segment creatures for faster evolution
- Heavier creatures need stronger motors

**For Evolution:**
- 20-30 creatures is optimal for GA
- 15-20 generations shows visible improvement
- Stable environments (flat) are easier to optimize for
- Switch metrics to see different solutions

### Common Issues

**Creatures not moving:**
- Check they're not too heavy (mass > 5)
- Verify motors are enabled on joints
- Try a simpler environment first

**Simulation runs slow:**
- Reduce population size or object count
- Use fewer complex geometries
- Close other browser tabs

**Can't select objects:**
- Make sure Sandbox mode is active
- Objects must be visible on screen
- Try clicking object center, not edges

## Next Steps

### Explore Advanced Features
1. **Save Sandboxes:** (Future) Save your favorite object arrangements
2. **Export Creatures:** (Future) Share successful creatures
3. **Custom Environments:** (Future) Build your own terrain

### Learning Resources
- Read `README.md` for complete documentation
- Check `IMPLEMENTATION_SUMMARY.md` for technical details
- Inspect source code in `lib/` folder for algorithms

### Modifications
- Change colors, object sizes, creature designs
- Adjust physics parameters in `lib/physics-utils.ts`
- Add new fitness metrics in `lib/genetics.ts`

## FAQ

**Q: Can I save my work?**  
A: Sandbox configurations auto-save to localStorage. Cloud sync coming soon!

**Q: How many objects can I add?**  
A: Typically 50-100 objects before slowdown, depending on your computer.

**Q: Can creatures reproduce?**  
A: Not in current version. Evolution simulator creates new generations through mutation and selection.

**Q: Can I use this offline?**  
A: Yes! No internet connection needed after initial load.

**Q: How do I change physics settings?**  
A: Currently limited in UI. Modify `PHYSICS_DEFAULTS` in `lib/physics-utils.ts` for advanced tweaking.

## Keyboard Shortcuts (Future)

These are planned for future versions:
- `Space` - Pause/Resume
- `Delete` - Remove selected object
- `R` - Reset scene
- `C` - Clear all objects
- `S` - Save sandbox
- `+/-` - Adjust time scale

## Support

**Issues or Suggestions?**  
Contact: Nihara Dayarathne (shniharard@gmail.com)

## Version

- **Current Version:** 1.0.0
- **Last Updated:** April 2026
- **Status:** Production Ready

---

**Have fun exploring physics!** 🚀
