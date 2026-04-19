# Changelog

All notable changes to Physics Sandbox will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-04-19

### Added

#### Core Features
- ✨ **Sandbox Builder Mode** - Interactive 3D physics object creation and manipulation
  - Support for 5 object types: Box, Sphere, Cylinder, Cone, Plane
  - Real-time physics simulation with Rapier3D
  - Object selection and property editing
  - Gravity, friction, and restitution controls
  - Save/load functionality

- ✨ **Creature Designer Mode** - Design creatures with neural network controllers
  - Soft-body creature design (spring-based, organic physics)
  - Rigid-body creature design (joint-based, mechanical)
  - Visual segment and joint editing
  - Mutation system for evolutionary exploration
  - Neural network integration

- ✨ **Evolution Simulator Mode** - Genetic algorithm-driven creature evolution
  - Population-based genetic algorithm framework
  - Neural network controllers for creature behavior
  - Multiple fitness metrics (Speed, Height, Stability, Hybrid)
  - Environmental challenges (Flat, Slope, Water, Obstacles)
  - Real-time fitness visualization and generational tracking
  - Tournament selection, crossover, and mutation operators
  - Elite preservation strategy

#### Technical Features
- ✨ Three.js 3D graphics rendering with React Three Fiber
- ✨ Rapier3D physics engine with rigid and soft body support
- ✨ Zustand for global state management
- ✨ TypeScript for type safety across the codebase
- ✨ Tailwind CSS with custom design system (cyan/indigo theme)
- ✨ Responsive UI with sidebar navigation
- ✨ Debug visualization and stats display
- ✨ localStorage integration for save/load

#### UI/UX
- ✨ Professional dark theme with cyan and indigo accents
- ✨ Header with pause/resume and debug controls
- ✨ Mode selector sidebar with descriptions
- ✨ Floating toolbars for quick access
- ✨ Interactive property panels for selected objects
- ✨ Real-time stats display
- ✨ Icon-based controls with Lucide React

#### Documentation
- 📝 Comprehensive README with usage examples
- 📝 API reference for store, physics utils, and genetics
- 📝 Architecture documentation
- 📝 Contributing guidelines
- 📝 Code of conduct
- 📝 Changelog (this file)
- 📝 Quick start guide
- 📝 Implementation summary

### Technical Stack

**Frontend:**
- React 19.2 with hooks
- Next.js 16.2 with Turbopack
- TypeScript 5.0+
- Tailwind CSS 4.0

**Graphics & Physics:**
- Three.js (WebGL)
- React Three Fiber
- Rapier3D physics engine
- React Three Rapier

**State & Logic:**
- Zustand state management
- Custom neural network implementation
- Genetic algorithm framework
- Custom physics utilities

**Development:**
- ESLint for code quality
- Prettier for formatting
- TypeScript for type checking

### Project Statistics

- **Lines of Code**: 5000+
- **Components**: 20+
- **Type Definitions**: 10+
- **Utility Modules**: 4
- **Dependencies**: 8 major packages
- **Build Size**: ~500KB gzipped
- **Compilation Time**: 5.4 seconds

### Browser Support

- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

Requires WebGL 2.0 and ES2020 JavaScript support.

### Performance

- **Target FPS**: 60
- **Physics Update Rate**: 60 Hz
- **Max Objects**: 100+ (system dependent)
- **Max Population**: 50 creatures
- **Evolution Speed**: ~30 generations per minute

### Limitations

- No multiplayer or collaborative features
- No persistent cloud saves (localStorage only)
- Basic neural network architecture (2 layers)
- Limited environment types (4 presets)
- No procedural terrain generation
- No advanced particle systems

### Known Issues

- None known at release

### Migration Guide

This is the initial release, so no migration is needed.

---

## Planned for v1.1

- [ ] Water/fluid dynamics simulation
- [ ] Particle effects and visual enhancements
- [ ] Procedural terrain generation
- [ ] Additional constraint types (pulleys, gears)
- [ ] Performance optimizations
- [ ] Mobile touch support improvements

---

## Planned for v1.2

- [ ] Web Worker support for non-blocking evolution
- [ ] Speciation and niching in genetic algorithm
- [ ] Coevolution (predator-prey scenarios)
- [ ] Novelty search fitness metric
- [ ] Custom environment editor
- [ ] Advanced save/load with exports

---

## Planned for v2.0

- [ ] Cloud save synchronization
- [ ] Creature sharing marketplace
- [ ] Evolution leaderboards
- [ ] Multiplayer collaborative sandbox
- [ ] Enhanced mobile support
- [ ] Plugin system for custom extensions
- [ ] Advanced data visualization and analysis

---

## Acknowledgments

### Technologies

- [Three.js](https://threejs.org/) - 3D graphics
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) - React renderer
- [Rapier3D](https://rapier.rs/) - Physics engine
- [React](https://react.dev/) - UI framework
- [Next.js](https://nextjs.org/) - Full-stack framework
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide React](https://lucide.dev/) - Icons

### Inspiration

- Classic physics sandbox games
- Genetic algorithm research papers
- Neural network evolution studies
- Web 3D graphics community

---

## Version History

| Version | Release Date | Status |
|---------|--------------|--------|
| 1.0.0 | 2026-04-19 | ✅ Stable |
| 1.1.0 | TBD | 🔜 Planned |
| 1.2.0 | TBD | 🔜 Planned |
| 2.0.0 | TBD | 🔜 Planned |

---

## Creator

**Nihara Dayarathne**  
📧 shniharard@gmail.com

---

**[⬆ Back to top](#changelog)**
