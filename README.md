# NSPanel Easy Editor

A graphical editor for [NSPanel Easy](https://github.com/edwardtfn/NSPanel-Easy), right inside Home Assistant.
Instead of working through the long blueprint form, you tap a to-scale preview of your Sonoff NSPanel
and configure each element where it appears on the display.

## Features

- **Own sidebar panel** (administrators only)
- **Preview of every page**, based on the original NSPanel Easy layout: home, 4 button pages,
  4 entity pages, climate, water heater, humidifier, utilities (energy flow), QR code,
  notification, screensaver
- **All panel models:** NSPanel EU, NSPanel US (portrait), NSPanel US landscape and US landscape with
  buttons on the left. The model is detected from the device (NSPanel Easy's "Display model" select)
  and can be switched by hand.
- **Live states:** lights, covers, temperatures and sensors show their real values
- **Every blueprint input**, read directly from the installed blueprint. When NSPanel Easy is updated,
  the editor adapts by itself.
- **Entity search** over your real entities, filtered the same way as in the blueprint
- **Device picker** for the NSPanel (ESPHome devices)
- **Load and save** your NSPanel automations directly in Home Assistant, create new ones
- **Custom actions** (click, double click, hold …) as YAML with error checking
- **Backup before every save** (the last 10 per automation, stored in the browser), restorable with one click
- YAML view, copy and paste
- **Multilingual:** English and German, follows your Home Assistant language, switchable in the top bar.
  More languages can be added without code changes.

## Requirements

- Home Assistant **2026.11** or newer
- The **NSPanel Easy** blueprint is imported
  ([import blueprint](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fedwardtfn%2FNSPanel-Easy%2Frefs%2Ftags%2Flatest%2Fnspanel_easy_blueprint.yaml))

## Installation

### HACS (recommended)

1. Open HACS → ⋮ → **Custom repositories**
2. Enter the URL of this repository, type **Integration** → Add
3. Search for **NSPanel Easy Editor** and download it
4. Restart Home Assistant

That's it: as soon as Home Assistant sees an NSPanel running NSPanel Easy on your network, the
integration sets itself up and **NSPanel Editor** appears in the sidebar.

If it doesn't show up (e.g. mDNS doesn't reach Home Assistant), add it once by hand:
**Settings → Devices & services → Add integration → NSPanel Easy Editor**. No questions are asked.

### Manual

Copy the folder `custom_components/nspanel_easy_editor` to `/config/custom_components/` and restart
Home Assistant.

### Removing

Delete the integration under **Settings → Devices & services**. It will not set itself up again
automatically; to get it back, add it by hand as described above.

## Usage

1. Pick the NSPanel automation at the top (or **＋ New NSPanel automation**)
2. Tap an element on the display and configure it on the right
3. **More pages** holds climate, energy flow, screensaver and so on;
   **All settings** lists every blueprint input by section
4. **Save** (or Ctrl+S). Home Assistant reloads the automation immediately.

Only values that differ from the blueprint defaults are saved – just like Home Assistant's own
automation editor.

## How it works

The integration only serves the panel file and registers the panel. The editor itself uses the same
interfaces as the Home Assistant UI (`blueprint/list`, `config/automation/config/…`, device and entity
registries) with the logged-in user's session. There is no extra service, no cloud and no stored
credentials.

Automatic setup uses zeroconf: NSPanel Easy firmware announces `project_name=edwardtfn.NSPanel-Easy`
via ESPHome's mDNS record, which Home Assistant matches against this integration's manifest.

## Limitations

- Fonts and some details are approximated; positions come from the NSPanel Easy HMI sources
  (landscape and portrait).
- Backups live in the browser. They are not visible from another browser.

## Adding a language

Each language is a JSON file in `frontend/src/i18n/`. For French, for example:

1. Copy `frontend/src/i18n/en.json` to `fr.json` (file name = Home Assistant language code)
2. Set `"_name"` to `"Français"` and translate the texts. `{0}`, `{1}` are placeholders and stay as they are.
3. Optional:
   - `days`, `days_short`, `months`, `months_short` – for the date preview
   - `states` – translation of states such as `"on": "allumé"`
   - `sections` – names of the blueprint sections, keys as in `de.json`
   - `blueprint_rules` – list of `[regex, flags, replacement]` used to translate the blueprint's
     English input names (see `de.json` for an example)
4. `node scripts/check_i18n.mjs` shows missing or unknown keys; missing texts fall back to English.
5. `node scripts/build.mjs` – the new language then appears in the language picker automatically.

Pull requests with new languages are welcome.

## Development

```
frontend/src/editor.js      panel (web component)
frontend/src/i18n/*.json    language files (en.json is the fallback)
frontend/src/layouts.json   positions of all display elements, landscape and portrait (generated)
frontend/src/assets.js      preview background images (generated)
frontend/vendor/            js-yaml
scripts/build.mjs           builds custom_components/nspanel_easy_editor/frontend/nspanel-easy-editor.js
scripts/check_i18n.mjs      checks the language files against en.json
scripts/extract_layout.py   reads layouts and images from an NSPanel Easy checkout
```

When NSPanel Easy changes its display layout, pull in the new positions like this:

```
git clone https://github.com/edwardtfn/NSPanel-Easy ../NSPanel-Easy
python3 scripts/extract_layout.py ../NSPanel-Easy   # needs Pillow
node scripts/build.mjs
```

After changes in `frontend/`, run `node scripts/build.mjs` and commit the built file as well.
The GitHub action checks that it is up to date.

## License

MIT. Layout data, background images and the weather icon come from NSPanel Easy (MIT),
see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). This project is not affiliated with
NSPanel Easy, Sonoff or Home Assistant.
