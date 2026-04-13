id: 40cd2029-6481-44ef-86fb-6db1f9240944
sessionId: 726b6b25-a8ac-4f8f-b336-56edc8ff78f2
date: '2026-04-13T13:26:46.115Z'
label: Fix missing toolbar in AI Configuration DockPanel
---
# Fix missing toolbar in AI Configuration DockPanel

## Goal
Toolbar items registered for sub-widgets inside the AI Configuration dock panel (e.g., the "Reset Token Count" button for `AITokenUsageConfigurationWidget`) are not visible because the dock panel is created without a `DockPanelRenderer`, resulting in plain Lumino `TabBar` instances instead of Theia's `ToolbarAwareTabBar`.

## Design
The root cause is in `AIConfigurationContainerWidget.initUI()`. When creating the dock panel via `this.dockPanelFactory(...)`, no `renderer` option is passed. Without a renderer, `TheiaDockPanel` (which extends Lumino's `DockPanel`) falls back to the default Lumino tab bar renderer, which creates plain `TabBar` widgets that have no toolbar support.

The fix is to inject `DockPanelRendererFactory`, create a `DockPanelRenderer`, and pass it as the `renderer` option when constructing the dock panel — exactly as `ApplicationShell.createMainPanel()` and `ApplicationShell.createBottomPanel()` do.

This will cause the dock panel to create `ToolbarAwareTabBar` instances (via `DockPanelRenderer.createTabBar()`), which integrate with `TabBarToolbarRegistry` and render toolbar items for the active child widget.

## Implementation Steps

### Step 1: Inject `DockPanelRendererFactory` and pass renderer to dock panel
- `packages/ai-ide/src/browser/ai-configuration/ai-configuration-widget.tsx`
  1. Add import for `DockPanelRendererFactory` from `@theia/core/lib/browser/shell/application-shell`
  2. Add an `@inject(DockPanelRendererFactory)` field to the class
  3. In `initUI()`, create a renderer via `this.dockPanelRendererFactory()` and pass it in the options object to `this.dockPanelFactory({ mode: 'multiple-document', renderer, spacing: 0 })`

## Reference Examples
- `packages/core/src/browser/shell/application-shell.ts:579-594` — `createMainPanel()` shows the pattern: create renderer via factory, then pass as `renderer` option to `dockPanelFactory`
- `packages/core/src/browser/shell/application-shell.ts:678-685` — `createBottomPanel()` does the same
- `packages/core/src/browser/shell/application-shell.ts:88-158` — `DockPanelRenderer` class, whose `createTabBar()` method creates `ToolbarAwareTabBar` with toolbar registry/factory support

## Verification
1. Build the `ai-ide` package
2. Start Theia browser app
3. Open the AI Configuration view (command palette → "AI Configuration")
4. Navigate to the "Token Usage" tab within the AI Configuration dock panel
5. Verify that the "Reset Token Count" toolbar button (discard icon) is now visible in the tab bar of the Token Usage sub-widget
6. Verify that other sub-widgets (Agents, Variables, MCP, etc.) also show their respective toolbar items if any are registered
