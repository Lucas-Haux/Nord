# Nord for Obsidian

A dark [Nord](https://www.nordtheme.com/) theme for [Obsidian](https://obsidian.md), based on [Eric Davis’s Obsidian Nord](https://github.com/insanum/obsidian_nord). The sidebars and tab bar use a lighter shade of Polar Night, while the active tab matches the darker note background.

Nord keeps your text and monospace fonts, gives each heading level its own color, and marks missing links with a dashed underline.

[Compare the two themes](https://lucas-haux.github.io/Nord/) · [Explore all 22 task markers](https://lucas-haux.github.io/Nord/#markers)

![Nord in Obsidian with the dark Trail map note between the lighter file explorer and outline](dark1.png)

## What's new in 2.3.1

All 22 task markers use the Nord palette. A clock marks tasks in progress, a ban symbol marks cancelled tasks, and a checkmark marks completed tasks. [Compare these three states](https://lucas-haux.github.io/Nord/?issue=69) in Reading view, Live Preview, and a Tasks query.

This update also brightens emphasis, improves syntax highlighting, and refines callouts, blockquotes, tabs, sidebars, menus, and settings.

## Install

1. [Download Nord](https://github.com/Lucas-Haux/Nord/archive/refs/heads/master.zip) and unzip the archive.
2. Place `theme.css` and `manifest.json` directly inside `.obsidian/themes/Nord/` in your vault. If you already have a `Nord` folder in the archive, copy it into `.obsidian/themes/`.
3. Open **Settings → Appearance**, set the base color scheme to **Dark**, and select **Nord** under **Themes**. Reload Obsidian if it doesn’t appear.

## Task markers

Type a marker at the beginning of a line. The icons appear in Live Preview and Reading view without a plugin. The theme changes how tasks look. Obsidian or your task plugin controls what happens when you click a checkbox.

| Markdown | Meaning |
| --- | --- |
| `- [ ]` | Open |
| `- [/]` | In progress |
| `- [x]` or `- [X]` | Done |
| `- [-]` | Cancelled |
| `- [>]` | Deferred |
| `- [?]` | Question |
| `- [!]` | Important |
| `- [<]` | Scheduled |
| `- [*]` | Starred |
| `- ["]` | Quote |
| `- [l]` | Location |
| `- [b]` | Bookmark |
| `- [i]` | Information |
| `- [S]` | Savings |
| `- [I]` | Idea |
| `- [p]` | Pros |
| `- [c]` | Cons |
| `- [f]` | Fire |
| `- [k]` | Key |
| `- [w]` | Win |
| `- [u]` | Up |
| `- [d]` | Down |

Case matters. Use lowercase `i` for information, uppercase `I` for an idea, lowercase `l` for a location, and uppercase `S` for savings. Unrecognized checked markers use a checkmark.

Try [all 22 markers](Checkboxes.md) or [the trail plan](Example.md). The theme supplies the icons. For status filters or a custom click sequence, configure your task plugin.

[![All 22 task markers with their Markdown shortcuts](dark2.png)](https://lucas-haux.github.io/Nord/#markers)

## Compatibility

Tested in Obsidian 1.15.1 on Linux, including Tasks 8.7.0 queries. No plugin is required. Obsidian handles syntax highlighting, so specify a language such as `js` or `python` on the opening code fence. Operating system menus follow your system theme.
