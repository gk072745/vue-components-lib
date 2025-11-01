# Menu Component

A versatile base component for creating dropdowns, tooltips, popovers, and other overlay UI elements with advanced positioning and interaction capabilities.

## Overview

The Menu component provides:
- Flexible trigger mechanisms (click or hover)
- Smart positioning with collision detection and automatic flipping
- Responsive positioning that updates on window resize and scroll
- Teleport functionality for better z-index management
- Keyboard navigation support
- Focus management
- Customizable offset, placement, and width options

## When to Use

This is a **base component** - don't use it directly. Instead, use components built with it:
- [Dropdown](/components/dropdown/)
- [Tooltip](/components/tooltip/)
- [Popover](/components/popover/)

## Key Features

- **Trigger Types**: Click or hover activation with configurable delay
- **Smart Positioning**: Automatically detects viewport boundaries and flips placement when needed
- **Collision Detection**: Prevents menu overflow by adjusting position or flipping to opposite side
- **Responsive**: Updates position automatically on window resize and scroll events
- **Teleport**: Content is moved to document body for better positioning and z-index handling
- **Customizable Width**: Set custom width or match trigger element width
- **Accessibility**: Full keyboard navigation and focus management
- **REM-aware**: Uses the global REM conversion utilities for accurate positioning

## Advanced Features

### Collision Detection
The menu automatically detects when it would overflow the viewport and intelligently flips to the opposite side or adjusts its position to stay within bounds.

### Hover Support
When configured for hover activation, the menu includes a small delay before closing to prevent accidental dismissal when moving between trigger and menu.

### Responsive Positioning
The menu maintains proper positioning relative to its trigger element even when the window is resized or the page is scrolled.

[API Reference →](./api)

[View Code →](./code)