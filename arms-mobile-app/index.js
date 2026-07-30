import { registerRootComponent } from 'expo';

// --- DIAGNOSTIC TOGGLE ------------------------------------------------------
// true  -> boot App.probe.jsx, which imports each native module one at a time
//          and paints the result, so a silent native crash names itself.
// false -> boot the real app. Flip this back when you're done diagnosing.
const USE_PROBE = false;
// ---------------------------------------------------------------------------

// Deliberately require()d rather than imported: a static `import './App'` would
// evaluate the whole screen graph (expo-camera and friends) even while probing,
// which is the exact thing we're trying to isolate.
const Root = USE_PROBE ? require('./App.probe').default : require('./App').default;

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(Root);
