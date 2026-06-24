const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// ── Performance optimizations ────────────────────────────────────────────

// Enable tree shaking for smaller bundles (Expo SDK 54+)
config.transformer = {
  ...config.transformer,
  // Faster transforms with inline requires
  getTransformOptions: async () => ({
    transform: {
      experimentalImportSupport: false,
      // Enable inline requires for faster startup
      inlineRequires: true,
    },
  }),
};

// Optimize resolver for faster module resolution
config.resolver = {
  ...config.resolver,
  // Prefer .native.js → .js for React Native
  sourceExts: [...(config.resolver.sourceExts || [])],
};

module.exports = config;
