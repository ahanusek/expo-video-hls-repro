# expo-video Bunny HLS repro check

Minimal Expo SDK 56 project for checking Bunny CDN signed HLS playback with `expo-video`.

## Result

On iOS Simulator with Expo SDK 56 / React Native 0.85 / `expo-video@56.1.2`, the Bunny HLS URL loads successfully in this clean project:

- `firstFrameRender`
- `status=readyToPlay`

This means the playback issue seen in the main app is not reproduced by a clean Expo SDK 56 project with only `expo-video`. The next suspect is app-specific native configuration, build settings, or another dependency interaction.

## Run

```sh
npm install
npm run ios
```

If another Metro server is using port `8081`, stop it first. The debug iOS build uses the default Metro port unless configured otherwise.

## HLS URL

```txt
https://vz-8783a668-834.b-cdn.net/bcdn_token=Jyjg39cMVfOMChuklyM3kAR7tyDlqy005mqHUC5yQCI&expires=1779578302&token_path=%2F9874c261-9675-40d0-9183-fe7ad3d0e08e%2F/9874c261-9675-40d0-9183-fe7ad3d0e08e/playlist.m3u8
```

## Diagnostics

```sh
npx expo-doctor@latest
```

Current clean project result:

```txt
21/21 checks passed. No issues detected!
```
