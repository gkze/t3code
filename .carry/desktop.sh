#!/bin/bash
set -eu
cd "$(git rev-parse --show-toplevel)"
test -f packages/shared/src/macosTitlebar.ts || { echo "Switch to the integrated carry/published branch first." >&2; exit 1; }
unset T3CODE_CLI_PATH T3CODE_LISTENER_OWNER T3CODE_DESKTOP_HOST_SCOPE T3CODE_THREAD_ID ELECTRON_RUN_AS_NODE VITE_HTTP_URL VITE_WS_URL
export PATH="/usr/bin:$PWD/node_modules/.bin:$PATH"
export T3CODE_HOME="$PWD/.t3" T3CODE_DESKTOP_USER_DATA_DIR="$PWD/.t3/electron"
export T3CODE_PORT_OFFSET=727 T3CODE_DEV_SEED=0 T3CODE_DISABLE_AUTO_UPDATE=1 T3CODE_TELEMETRY_ENABLED=false
export GOMAXPROCS=3 RAYON_NUM_THREADS=3
exec vp run dev:desktop --home-dir "$T3CODE_HOME" --no-seed
