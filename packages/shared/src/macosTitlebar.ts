// Native buttons stay 14 points across at every renderer zoom level.
export const MACOS_BUTTON_INSET = 16;
const buttonRadius = 7;
export const MACOS_TITLEBAR_HEIGHT = 2 * (MACOS_BUTTON_INSET + buttonRadius);

export function macosButtonPosition(zoomFactor: number) {
  return {
    x: MACOS_BUTTON_INSET,
    y: Math.round((MACOS_TITLEBAR_HEIGHT * zoomFactor) / 2 - buttonRadius),
  };
}
