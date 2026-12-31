// CGEventTypes.h: kCGEventSourceStateCombinedSessionState, kCGEventKeyUp, kCGEventFlagMaskCommand.
const COMBINED_SESSION_STATE = 0;
const KEY_UP_EVENT = 11;
const COMMAND_FLAG_MASK = 0x100000;
// HIToolbox/Events.h: every key that can type a letter, in any layout, has a virtual key code up to kVK_ANSI_Grave.
const LAST_TYPING_KEY_CODE = 0x32;

interface MacKeyboard {
  readonly isDown: (keyCode: number) => boolean;
  readonly releaseCount: () => number;
  readonly flags: () => number;
  readonly canListen: () => boolean;
}

let macKeyboard: Promise<MacKeyboard> | undefined;
let loadedMacKeyboard: MacKeyboard | undefined;

const loadMacKeyboard = (): Promise<MacKeyboard> =>
  (macKeyboard ??= import("ffi-rs").then(({ DataType, load, open }) => {
    const library = "t3-macos-core-graphics";
    open({ library, path: "/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics" });
    const keyboard: MacKeyboard = {
      isDown: (keyCode) =>
        load({
          library,
          funcName: "CGEventSourceKeyState",
          retType: DataType.Boolean,
          paramsType: [DataType.I32, DataType.I32],
          paramsValue: [COMBINED_SESSION_STATE, keyCode],
        }),
      releaseCount: () =>
        load({
          library,
          funcName: "CGEventSourceCounterForEventType",
          retType: DataType.U32,
          paramsType: [DataType.I32, DataType.I32],
          paramsValue: [COMBINED_SESSION_STATE, KEY_UP_EVENT],
        }),
      flags: () =>
        load({
          library,
          funcName: "CGEventSourceFlagsState",
          retType: DataType.U64,
          paramsType: [DataType.I32],
          paramsValue: [COMBINED_SESSION_STATE],
        }),
      canListen: () =>
        load({
          library,
          funcName: "CGPreflightListenEventAccess",
          retType: DataType.Boolean,
          paramsType: [],
          paramsValue: [],
        }),
    };
    loadedMacKeyboard = keyboard;
    return keyboard;
  }));

function startHoldWatch(keyboard: MacKeyboard, captureBaselineSync: boolean): () => boolean {
  const releases = keyboard.releaseCount();
  const pressed = Array.from({ length: LAST_TYPING_KEY_CODE + 1 }, (_, code) => code).filter(
    keyboard.isDown,
  );
  if (pressed.length > 0) {
    return () => keyboard.releaseCount() === releases && pressed.every(keyboard.isDown);
  }
  // Without Input Monitoring permission, macOS returns false from CGEventSourceKeyState for
  // typing keys while still reporting key-up counts and Command modifier flags. Only rely on
  // the release-count baseline when captured synchronously at keydown.
  if (
    captureBaselineSync &&
    !keyboard.canListen() &&
    (keyboard.flags() & COMMAND_FLAG_MASK) !== 0
  ) {
    return () =>
      keyboard.releaseCount() === releases && (keyboard.flags() & COMMAND_FLAG_MASK) !== 0;
  }
  return () => false;
}

/** Preloads CoreGraphics bindings so the first Cmd+Q keydown captures its release baseline synchronously. */
export function warmMacKeyHold(): void {
  void loadMacKeyboard().catch(() => {});
}

/**
 * Call on a keydown. The returned check is true while the keys down at that moment have all stayed
 * down, including releases macOS never sends the app. It is false when the state cannot be read.
 */
export function watchMacKeyHold(): () => boolean {
  if (loadedMacKeyboard) {
    return startHoldWatch(loadedMacKeyboard, true);
  }
  let isHeld = () => false;
  void loadMacKeyboard().then(
    (keyboard) => {
      isHeld = startHoldWatch(keyboard, false);
    },
    () => {},
  );
  return () => isHeld();
}
