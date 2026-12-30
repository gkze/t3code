"""Check the build host and the arm64 Mach-O binaries that draw the window."""

import plistlib
import re
import subprocess
import sys
from pathlib import Path

MINIMUM = (26, 5)


def check(label, version):
    if not re.fullmatch(r"[0-9]+(?:\.[0-9]+){1,2}", version):
        raise SystemExit(f"{label}: missing or ambiguous macOS SDK {version!r}")
    print(f"{label}: macOS SDK {version}", flush=True)
    if tuple(map(int, version.split("."))) < MINIMUM:
        raise SystemExit(f"{label}: requires macOS SDK {'.'.join(map(str, MINIMUM))} or newer")


def xcrun(*args):
    return subprocess.check_output(["xcrun", *args], text=True).strip()


def verify(app):
    contents = app / "Contents"
    with (contents / "Info.plist").open("rb") as info:
        launcher = plistlib.load(info)["CFBundleExecutable"]
    for binary in (
        contents / "MacOS" / launcher,
        contents / "Frameworks/Electron Framework.framework/Electron Framework",
    ):
        build = xcrun("vtool", "-arch", "arm64", "-show-build", binary)
        if not re.search(r"(?m)^\s*platform\s+MACOS\s*$", build):
            raise SystemExit(f"{binary}: missing macOS build information")
        # minos is the deployment target. AppKit uses the linked SDK.
        check(binary.name, " ".join(re.findall(r"(?m)^\s*sdk\s+(\S+)", build)))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("usage: check_macos_sdk.py --host | PATH.app")
    if sys.argv[1] == "--host":
        check("Xcode", xcrun("--sdk", "macosx", "--show-sdk-version"))
    else:
        verify(Path(sys.argv[1]))
