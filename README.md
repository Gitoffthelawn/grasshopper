# Grasshopper

> *Godspeed You Tab Emperor*

[Download for Firefox](https://addons.mozilla.org/firefox/addon/grasshopper-urls/)
| [Credits](md/credits.md) | [Lore](md/lore.md) | [Reviews](md/reviews.md) | [Development](md/development.md) | [Privacy](docs/privacy.md)

![](img/screenshot.jpg)

## What is this?

Grasshopper is a power-user tab manager extension for **Firefox** (with experimental Chrome support), usable as a **sidebar** or a **popup**. It ships with **930+ settings** across 30 categories and **630+ commands** launchable via a command palette, mouse/wheel events, gestures, or keyboard shortcuts.

Its depth and configurability make it feel more like a **desktop environment** or **window manager** built on top of Firefox. Because nearly every aspect of both appearance and behavior can be configured and exported, different setups can be saved, shared, or packaged as distinct "distros."

---

## Quick Start

1. Install Grasshopper from [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/grasshopper-urls/) (or load it from source — see [Development](md/development.md)).
2. Open it with the default browser shortcuts:
   - `Ctrl+Shift+Space` — Toggle the **Sidebar**
   - `Ctrl+Space` — Open the **Popup**
3. Press `Ctrl` twice (`Ctrl Ctrl`) inside Grasshopper to open the **Command Palette** and search all 630+ commands.
4. Right-click the Grasshopper toolbar button for quick access to modes, browser commands, and popup commands.
5. Start typing anywhere to filter your tabs immediately.

---

## Modes

Switch between five views at any time:

- **Tabs** — Manage all tabs in the current window.
- **Global** — View and switch across tabs from all open browser windows.
- **History** — Browse and deep-search recent browsing history *(optional permission)*.
- **Bookmarks** — Browse folders, filter, bookmark tabs, and auto-file with bookmark rules *(optional permission)*.
- **Closed** — View and restore recently closed tabs.

---

## Features

### Tab Management & Organization
- **Core Operations** — Focus, move, close, duplicate, pin/unpin, unload, reload, mute/unmute, detach to new window, and multi-select tabs.
- **Tab Groups** — Create, rename, filter, select, and ungroup native browser tab groups, with optional auto-grouping by color or custom icon.
- **Zones (Headers & Subheaders)** — Create special visual divider tabs to structure your tab list into sections, jump between zones, or select/close entire zone groups.
- **Tags** — Attach one or more tags to tabs, display them inline or via icons, and filter or batch-edit by tag.
- **Colors** — Assign custom colors to tabs and choose how they render (icon, border, text, or background).
- **Custom Icons & Titles** — Define custom icons and custom titles (including prepend/append) per tab, persisted across browser restarts via Firefox sessions.
- **Containers** — Open tabs in Firefox Multi-Account Containers, detach tabs back to the default container, and display container badges.
- **Tree Tracking** — Track parent-child tab relationships with tree indicators and operations (go to parent, select/close child nodes) without forcing a rigid tree-style layout.
- **Pinline** — A configurable separator between pinned and normal tabs displaying live counts and drag-to-pin/unpin support.
- **Tab Box** — A secondary docked panel to keep specific tab sets (pins, playing, recent, tags, bookmark folders, history picks, etc.) always in view.
- **Close Tabs** — 16+ targeted closing modes (duplicates, unloaded, loaded, playing, empty, same/other domain, filtered, clusters, grouped, pinned, normal, all, and more).
- **Obfuscate Tabs** — Scramble tab titles and favicons on demand for privacy, and restore them anytime.

### Filtering & Navigation
- **Instant Filtering** — Filter by typing with support for `|` (OR), `&` (AND), quoted phrases, aliases, and 30+ filter modes.
- **Prefix Queries** — Narrow searches with prefixes like `title:`, `url:`, `re:`, `re_title:`, `re_url:`, `tag:`, `color:`, `zone:`, `container:`, `icon:`, `char:`, and `sim:` (fuzzy similarity).
- **Filterable Context Menus** — Every context menu can be filtered by typing to jump straight to any entry.
- **Go Back (Step Back)** — Jump back through previously visited tabs with a button or shortcut.
- **Playing Tabs** — Quickly jump to or list tabs currently emitting audio.
- **Idle & Cluster Detection** — Spot idle tabs and automatically group similar/clustered tabs.

### Automation, Input & Integrations
- **Command Palette & 630+ Commands** — Every action is a command that can be invoked from the palette, mapped to mouse/keyboard events, placed in menus or favorites, or chained into combos.
- **Command Combos & Custom Commands** — Chain sequences of commands into reusable combos, or define parameterized custom commands.
- **Domain & Bookmark Rules** — Automatically apply tags, colors, icons, titles, or target bookmark folders based on URL/title wildcards or regular expressions.
- **Auto Close** — Automatically close unused tabs after a configurable idle period (with granular exclusions for pinned, playing, muted, edited, media, or zone tabs).
- **Mouse Events & Gestures** — Map commands to click, double-click, middle-click, click-press, middle-click-press, modifier clicks (`Ctrl`, `Shift`, `Ctrl+Shift`), and scroll wheel across UI elements; middle-click and drag for configurable gestures.
- **Keyboard Shortcuts** — Bind custom key combinations inside Grasshopper plus up to 10 global browser commands and 10 popup commands.
- **Auto Click** — Trigger clicks automatically by hovering over items or controls for a configurable delay.
- **Signals** — Interface with external local scripts or services via `GET`, `POST`, `PUT`, and `DELETE` requests (manual, on startup, or on intervals) — e.g. display "Now Playing" metadata in the title bar or automate tab/settings backups. An example companion server is included in [`more/signals/main.py`](more/signals/main.py).
- **Cael (Optional AI Assistant)** — Chat, ask how to find settings/commands, or run Grasshopper commands via natural language using your own OpenRouter API key.

### Appearance & Workspace
- **Theming & Custom CSS** — Customize background/text/border colors, background images (built-in or uploaded), blur/color effects, fonts, spacing, opacity, and custom CSS.
- **Themed Week & Auto Color** — Rotate themes by day of the week or shift colors automatically.
- **Title Bar & Footer** — Display custom titles, live date/clock, dynamic Signal output, tab counts, and quick controls.
- **Favorites Bar** — Dock a customizable bar of favorite commands on any side, with optional hover auto-hide.
- **Auto Blur** — Automatically blur the sidebar when the mouse leaves and unblur when it returns.
- **Warnings** — Configurable confirmation dialogs for destructive actions (closing playing tabs, closing multiple tabs, etc.).

### Built-in Tools
- **Notes** — Global scratchpad plus per-tab notes persisted with each tab.
- **Media Viewer** — Browse images, videos, and audio directly from open tabs, history, or bookmarks.
- **Datastore** — Save, browse, and restore versioned snapshots of settings, themes, tab URL lists, and notes.
- **Lock Screen** — Soft-lock the sidebar behind a custom image and optional password.
- **Extras** — Built-in color picker, calculator, password generator, word counter, gematria, oracle, and a few easter eggs.

---

## Permissions & Privacy

Grasshopper runs **100% locally** and collects no telemetry or user data (see [Privacy Policy](docs/privacy.md)).

- **Core permissions** (`tabs`, `sessions`, `storage`, `contextualIdentities`, `cookies`, `contextMenus`, `tabGroups`) are used solely to manage tabs and persist your local settings and per-tab edits.
- **Optional permissions** (`history`, `bookmarks`, `clipboardRead`, `scripting`, `activeTab`) are only requested when you use a feature that requires them.
- Network requests are only made if you explicitly configure **Signals** or provide an OpenRouter API key for **Cael**.

---

## Building from Source

```bash
git clone https://github.com/madprops/grasshopper.git
cd grasshopper

# Bundle JS files and generate the Firefox (or Chrome) manifest
./utils/prepare_firefox.sh
# or: ./utils/prepare_chrome.sh
```

Then load `manifest.json` as a temporary add-on in Firefox via `about:debugging` (or as an unpacked extension in Chrome via `chrome://extensions`). See [md/development.md](md/development.md) for release packaging and development notes.

---

## Is this AI slop?

No. Grasshopper was started in 2022 and written by hand from scratch without AI. It sits at around **68k lines of code** in total (vanilla JavaScript, no frameworks), including bundled libraries where roughly half were written specifically for this project. AI has only been used recently (2026) in a focused role to help audit and fix specific bugs — and it should stay that way: AI as an assistant, not the author. Formatting and structure are maintained by hand alongside ESLint checks for consistency.

---

## Contributing

You can contribute by reporting bugs or suggesting improvements with concepts, pseudocode, or small code examples, though pull requests are not accepted.

Email: grasshopper@merkoba.com

---

## License

Copyright (c) 2022 Merkoba

This software is dual-licensed:

1. Under the GNU General Public License v3.0 (GPLv3) or later.
   You may use, modify, and distribute this software under the terms of the
   GPLv3. A copy of this license is included in the file LICENSE.GPL or
   available at <https://www.gnu.org/licenses/gpl-3.0.html>.

   ANY DERIVATIVE WORKS DISTRIBUTED MUST BE UNDER THE GPLv3 AND THE COMPLETE
   CORRESPONDING SOURCE CODE MUST BE MADE AVAILABLE.

2. Under a commercial license.
   If you wish to use this software in a closed-source, proprietary, or
   commercial product without the obligations of the GPLv3, contact
   grasshopper@merkoba.com to obtain a commercial license.

Unless you have entered into a separate commercial license agreement, your
use of this software is governed by the GPLv3.
