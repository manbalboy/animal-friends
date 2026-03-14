const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Disable watchman (broken due to missing libfmt.10.dylib)
config.watchFolders = [__dirname];
config.watcher = {
  watchman: {
    deferStates: [],
  },
  healthCheck: {
    enabled: false,
  },
};

module.exports = config;
