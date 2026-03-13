# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Marble Roulette is a browser-based lucky draw application where marbles fall through physics-based obstacle courses. Users enter participant names, and marbles representing each name compete to reach the goal. The application uses Box2D for physics simulation and HTML5 Canvas for rendering.

## Commands

- `npm run dev` - Start development server (Parcel on port 1235)
- `npm run build` - Production build with service worker generation
- `npm run lint` - Run ESLint with auto-fix on TypeScript files

## Architecture

### Core Game Loop

The main game loop is in `Roulette` class (`src/roulette.ts`):
1. Physics simulation via `IPhysics` interface
2. Marble position updates and goal detection
3. Camera tracking of leading marbles
4. Canvas rendering via `RouletteRenderer`

### Key Components

**Physics Layer** (`src/IPhysics.ts`, `src/physics-box2d.ts`)
- `IPhysics` interface abstracts physics engine
- `Box2dPhysics` implements Box2D WASM-based simulation
- Handles marble creation, stage entities (polylines, boxes, circles), and collision detection

**Rendering** (`src/rouletteRenderer.ts`)
- Canvas-based renderer with dark/light theme support
- Renders stage entities, marbles, effects, and UI overlays
- Special marble skins loaded for specific names

**UI Objects** (`src/UIObject.ts`)
- Interface for interactive overlay components (minimap, rank display, fast-forward)
- Components receive mouse events and render independently

**Stage/Map System** (`src/data/maps.ts`)
- `StageDef` defines stage geometry using `MapEntity` objects
- Entities are polylines, boxes, or circles with physics properties
- Multiple predefined maps selectable at runtime

**Marble System** (`src/marble.ts`)
- Each marble has physics body, visual properties, and optional skill system
- Weight affects size and skill activation rate
- Stuck detection shakes marbles that haven't moved

### Localization

`src/localization.ts` with translations in `src/data/languages.ts`. Elements with `data-trans` attribute are automatically translated based on browser locale.

### Entry Point

`index.html` contains UI markup and initialization logic. `src/index.ts` creates the Roulette instance and exposes it globally as `window.roulette`.

## Build System

- Parcel bundler with SCSS support
- Service worker generated via `workbox-build` (see `scripts/build-sw.js`)
- TypeScript with experimental decorators enabled