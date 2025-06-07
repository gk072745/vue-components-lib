# OVerticalAppBar Component

A customizable vertical app bar component that provides a side navigation panel with support for nested items, expandable sections, and various display options.

## Overview

The OVerticalAppBar component provides:

- Vertical navigation panel with customizable width and height
- Support for nested navigation items with expandable sections
- Logo and title display with click handlers
- Multiple positioning options (left/right)
- Expandable/collapsible behavior
- Customizable styling and transitions
- Overlay backdrop support

## When to Use

Use the OVerticalAppBar component when you need to:

- Create a side navigation panel for your application
- Display hierarchical navigation items
- Implement a collapsible sidebar
- Show application branding (logo and title)
- Create a responsive navigation system

## Key Features

- **Positioning and Layout**:

  - Left or right side positioning
  - Customizable width and height
  - Floating or fixed positioning
  - Sticky positioning option
  - Elevation/shadow support

- **Navigation Features**:

  - Hierarchical navigation items
  - Expandable/collapsible sections
  - Active item highlighting
  - Multi-level navigation support
  - Icon support for navigation items
  - Chevron indicators for expandable items

- **Header Section**:

  - Logo display with optional rounded style
  - Title display
  - Close button
  - Customizable prepend height
  - Click handlers for logo and title

- **Display Options**:

  - Expand on hover
  - Expand on click
  - Persist icons when collapsed
  - Overlay backdrop support
  - Customizable transition duration

- **Styling Customization**:

  - Custom background color
  - Custom title color
  - Custom logo sizes
  - Custom navigation icon sizes
  - Elevation control

- **Interactive Features**:
  - Item click handling
  - Logo click handling
  - Title click handling
  - Close button handling
  - Expand/collapse animations

## Props

| Prop               | Type    | Default   | Description                                 |
| ------------------ | ------- | --------- | ------------------------------------------- |
| width              | String  | '20rem'   | Width of the app bar                        |
| height             | String  | '100%'    | Height of the app bar                       |
| elevation          | Boolean | true      | Whether to show elevation/shadow            |
| floating           | Boolean | true      | Whether the app bar should float            |
| sticky             | Boolean | true      | Whether the app bar should be sticky        |
| logo               | String  | ''        | URL or SVG string for the logo              |
| roundedLogo        | Boolean | false     | Whether to show rounded logo                |
| title              | String  | ''        | Title text                                  |
| showCloseButton    | Boolean | true      | Whether to show close button                |
| prependHeight      | String  | '4rem'    | Height of the prepend section               |
| navigationLogoSize | String  | '2.5rem'  | Size of navigation icons                    |
| logoSize           | String  | '2.5rem'  | Size of the logo                            |
| titleColor         | String  | '#111'    | Color of the title text                     |
| backgroundColor    | String  | '#f2f2f2' | Background color                            |
| modelValue         | Boolean | true      | Controls visibility of the app bar          |
| persistIconsOnHide | Boolean | true      | Whether to show icons when collapsed        |
| expandOnHover      | Boolean | false     | Whether to expand on hover                  |
| expandOnClick      | Boolean | true      | Whether to expand on click                  |
| overlay            | Boolean | true      | Whether to show overlay backdrop            |
| position           | String  | 'left'    | Position of the app bar ('left' or 'right') |
| transitionDuration | String  | '0.3s'    | Duration of transitions                     |
| items              | Array   | []        | Navigation items array                      |
| activeItem         | String  | ''        | Currently active item                       |
| showChevron        | Boolean | true      | Whether to show chevron icons               |
| multiExpand        | Boolean | true      | Whether to allow multiple expanded sections |

## Events

| Event             | Description                          |
| ----------------- | ------------------------------------ |
| logoClick         | Emitted when logo is clicked         |
| closeClick        | Emitted when close button is clicked |
| titleClick        | Emitted when title is clicked        |
| update:modelValue | Emitted when visibility changes      |
| update:activeItem | Emitted when active item changes     |

## Slots

| Slot     | Description                          |
| -------- | ------------------------------------ |
| default  | Main content slot                    |
| prepend  | Header section slot                  |
| logo     | Logo slot with click handler         |
| title    | Title slot with click handler        |
| closeBtn | Close button slot with click handler |
| content  | Navigation items content slot        |
| append   | Footer section slot                  |

[API Reference →](./api)

[View Code →](./code)
