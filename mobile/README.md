# Mesh Mobile (Expo Go)

Expo shell that loads the Mesh web app in a WebView for iPhone testing.

## Quick start

From the project root:

```bash
npx pnpm dev:iphone
```

Scan the QR code with **Expo Go** on your iPhone.

## How it works

- The web app runs on your Mac via Vite (`:5173`)
- This Expo app opens that URL in a WebView
- Your phone must be on the same Wi-Fi as your Mac
- **Requires Expo Go SDK 54** (check Settings → App Info → Supported SDK)

## Connect screen

If auto-connect fails, enter your Mac's LAN IP:

```
192.168.1.5:5173
```

Find your IP in the terminal output when running `dev:iphone`, or run:

```bash
ipconfig getifaddr en0
```

## Scripts

```bash
npm start    # Expo dev server only
```

## Standalone Expo commands

```bash
npm run ios      # iOS simulator (requires Xcode)
npm run android  # Android emulator
```
