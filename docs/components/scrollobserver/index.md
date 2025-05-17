# ScrollObserver Component

A utility component that uses the Intersection Observer API to detect when an element is scrolled into view.

## Overview

The ScrollObserver component provides:
- A simple way to detect when content is scrolled to the bottom of a container
- Event emission when the observed element enters the viewport
- Minimal footprint with no visual impact on the UI

## When to Use

Use the ScrollObserver component when you need to:
- Implement infinite scrolling in lists or grids
- Trigger actions when the user scrolls to a specific point
- Load more content when the user reaches the end of a scrollable area
- Create "load more" functionality without explicit buttons

## Key Features

- **Intersection Detection**: Uses the modern Intersection Observer API
- **Event-Based**: Emits events when the observed element enters the viewport
- **Lightweight**: Minimal DOM footprint with just a 1px height element
- **No Dependencies**: Pure Vue component with no external dependencies
- **Easy Integration**: Simple to add to any scrollable container

[API Reference →](./api)

[View Code →](./code)
