// This project is driven by the React Native CLI (`react-native start` /
// `run-android`) but still uses Expo modules (expo-camera, expo-image-picker),
// so Metro must keep Expo's config: it registers the asset resolver and the
// `expo/virtual/env` module that those packages rely on. Swapping this for
// '@react-native/metro-config' would break them.
//
// Expected side effect: the CLI prints a warning saying the Metro config
// "should extend '@react-native/metro-config'". It is advisory only. The check
// is a global flag that only @react-native/metro-config sets, and the CLI
// already applies React Native's framework defaults before loading this file
// (see @react-native/community-cli-plugin/dist/utils/loadMetroConfig.js).
// Verified: InitializeCore.js still runs before the entry point.
const { getDefaultConfig } = require('expo/metro-config')
module.exports = getDefaultConfig(__dirname)
