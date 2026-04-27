# IAMAW2323 App Meeting

A standalone **Expo React Native** prototype for the IAMAW2323 meeting concept.

## Features implemented
- Role selection: `member`, `controller`, `admin`
- Start/end meeting (controller/admin)
- Screen share toggle (controller/admin)
- Compliance toggles: camera required, face presence, recording detection (removes user)
- Main feed selection / active speaker mode
- Active member management (admin/controller)
- Hand raise, chat, emoji reactions
- Voting controls and tally
- Break mode with preset timer selection and policy message
- Single app-session login behavior

## Run locally
```bash
npm install
npm run start
```

Then open on:
- iOS simulator/device
- Android emulator/device
- Web (`npm run web`)

## Notes
This is a front-end prototype with local state only. Production behavior like global single-session enforcement, real anti-recording detection, and biometric presence checks requires backend + platform integrations.
