"""Constants for NSPanel Easy Editor."""

DOMAIN = "nspanel_easy_editor"

PANEL_URL_PATH = "nspanel-easy-editor"
PANEL_TITLE = "NSPanel Editor"
PANEL_ICON = "mdi:tablet-dashboard"
WEBCOMPONENT_NAME = "nspanel-easy-editor"

STATIC_URL_BASE = f"/{DOMAIN}_static"
FRONTEND_FILE = "nspanel-easy-editor.js"


def removed_store(hass):
    """Marker that the user removed the entry (blocks auto re-discovery)."""
    from homeassistant.helpers.storage import Store

    return Store(hass, 1, f"{DOMAIN}.removed_by_user")
