module.exports = function (api) {
  api.cache(true);
  return {
    // Per the NativeWind v4 official install guide: both
    // `jsxImportSource: 'nativewind'` and `'nativewind/babel'` belong here.
    // https://www.nativewind.dev/docs/getting-started/installation
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    // Reanimated 4 ships its own worklets via react-native-worklets/plugin.
    // Must be last in the plugin chain.
    plugins: ['react-native-worklets/plugin'],
  };
};
