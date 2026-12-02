# Countdown Timer

A small, always-on-top desktop countdown timer for Windows and macOS.

## Install

Download the installer for your operating system from the latest GitHub Actions
run:

- Windows: run the `.exe` installer, then launch **Countdown Timer** from the
  Start menu.
- macOS: open the `.dmg`, drag **Countdown Timer** into **Applications**, then
  launch it from Applications.

The releases are not code-signed. Windows SmartScreen may warn that the app is
from an unknown publisher; choose **More info**, then **Run anyway** if you trust
the download. On macOS, Gatekeeper may block the app on first launch; Control-click
the app in Finder, choose **Open**, and confirm the warning.

## Platform limits

- On Windows, exclusive full-screen apps such as some games cannot be overlaid.
- On macOS, floating above full-screen apps requires the optional **Float above
  full-screen apps** setting and is disabled by default.
- Linux may build, but it is outside the supported and tested platforms.

## Development

Install dependencies and start the development app:

```bash
npm install
npm run dev
```

Build an installer on the corresponding operating system:

```bash
npm run build:win
npm run build:mac
```

Before submitting changes, run:

```bash
npm run typecheck
npm test
npm run lint
```
