"""Config flow for NSPanel Easy Editor.

There is nothing to configure, so no form is shown:

* As soon as Home Assistant sees an NSPanel Easy device via zeroconf
  (ESPHome TXT record ``project_name=edwardtfn.NSPanel-Easy``), the entry is
  created automatically. Installing through HACS and restarting is enough.
* "Add integration" creates the entry right away as well.

If the user removes the entry, a marker is stored so discovery does not add
it again on the next restart. Adding it manually clears the marker.
"""

from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult
from homeassistant.helpers.service_info.zeroconf import ZeroconfServiceInfo

from .const import DOMAIN, PANEL_TITLE, removed_store


class NSPanelEasyEditorConfigFlow(ConfigFlow, domain=DOMAIN):
    """Create the single config entry without asking anything."""

    VERSION = 1

    async def _create(self) -> ConfigFlowResult:
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title=PANEL_TITLE, data={})

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Manual setup: add the panel immediately."""
        await removed_store(self.hass).async_remove()
        return await self._create()

    async def async_step_zeroconf(
        self, discovery_info: ZeroconfServiceInfo
    ) -> ConfigFlowResult:
        """An NSPanel Easy device was found: add the panel automatically."""
        if await removed_store(self.hass).async_load():
            return self.async_abort(reason="removed_by_user")
        return await self._create()
