# Local development

Run these commands from a clone with the pinned Node and Vite+ toolchain.

```sh
git switch carry/published
vp install --frozen-lockfile
cd apps/web
vp test run src/catppuccin.browser.test.ts src/components/RightPanelTabs.browser.test.tsx src/components/chat/MessagesTimeline.browser.test.tsx src/components/chat/useTimelinePositionRestore.test.ts src/components/chat/timelineScrollAnchoring.test.tsx src/themeBoot.test.ts src/themePalette.test.ts src/hooks/useDefaultTheme.test.ts --maxWorkers=2
cd ../../packages/contracts
vp test run src/settings.test.ts
cd ../..
git show origin/carry/control:.carry/desktop.sh | bash
```

The development app uses loopback, a separate Electron profile, and local
`.t3/userdata` with automatic seeding and updates disabled. Select Catppuccin
Latte / Frappé with system appearance in the development app. Avoid opening the
same working tree for concurrent edits. Quit the development app before
switching branches in this checkout.
