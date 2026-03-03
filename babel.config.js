module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      [
        'module-resolver',
        {
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            screens: './src/screens',
            context: './src/context',
            store: './src/store',
            hooks: './src/hooks',
            components: './src/components',
            utils: './src/utils',
            types: './src/types',
            const: './src/const',
            navigation: './src/navigation',
          },
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};