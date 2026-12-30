import { expect, it } from "vite-plus/test";
import { applyThemePalette, CATPPUCCIN_THEME } from "./themePalette";
import "./index.css";

it("pairs the composer, navigation and status colors in both appearances", () => {
  const root = document.documentElement;
  const originalClass = root.className;
  const probe = document.createElement("span");
  const tabs = document.createElement("div");
  tabs.dataset.rightPanelTabbar = "";
  const active = document.createElement("button");
  active.dataset.activeTab = "true";
  tabs.append(active);
  const controls = document.createElement("div");
  controls.dataset.workspaceTitlebarControls = "";
  const pressed = document.createElement("button");
  pressed.dataset.slot = "toggle";
  pressed.setAttribute("aria-pressed", "true");
  controls.append(pressed);
  document.body.append(probe, tabs, controls);
  const color = (role: string) => {
    probe.style.color = `var(--${role})`;
    return getComputedStyle(probe).color;
  };
  try {
    for (const mode of ["light", "dark"] as const) {
      const dark = mode === "dark";
      root.classList.toggle("dark", dark);
      applyThemePalette(CATPPUCCIN_THEME.id, mode);
      expect(color("message-action")).toBe(dark ? "rgb(242, 213, 207)" : "rgb(220, 138, 120)");
      expect(color("message-action-hover")).toBe(
        dark ? "rgb(238, 190, 190)" : "rgb(221, 120, 120)",
      );
      expect(color("primary")).toBe(dark ? "rgb(186, 187, 241)" : "rgb(114, 135, 253)");
      expect(color("primary")).toBe(color("ring"));
      const blue = dark ? "#8caaee" : "#1e66f5";
      probe.style.backgroundColor = `color-mix(in srgb, ${blue} 11%, var(--background))`;
      expect(color("message-surface")).toBe(getComputedStyle(probe).backgroundColor);
      probe.style.backgroundColor = `color-mix(in srgb, ${blue} 7%, var(--background))`;
      const slate = dark ? "#a5adce" : "#5c5f77";
      const ink = dark ? blue : `color-mix(in srgb, ${blue} 78%, var(--foreground))`;
      probe.style.color = `color-mix(in srgb, ${ink} 45%, ${slate})`;
      for (const element of [active, pressed]) {
        expect(getComputedStyle(element).color).toBe(getComputedStyle(probe).color);
        expect(getComputedStyle(element).backgroundColor).toBe(
          getComputedStyle(probe).backgroundColor,
        );
      }
      expect(color("success")).toBe(dark ? "rgb(166, 209, 137)" : "rgb(64, 160, 43)");
      expect(color("terminal-cursor")).toBe(dark ? "rgb(129, 200, 190)" : "rgb(23, 146, 153)");
    }
  } finally {
    root.className = originalClass;
    applyThemePalette("system");
    probe.remove();
    tabs.remove();
    controls.remove();
  }
});
