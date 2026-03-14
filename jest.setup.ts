import { cleanup } from '@testing-library/react-native';

const originalWarn = console.warn;

console.warn = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('SafeAreaView has been deprecated')) {
    return;
  }

  originalWarn(...args);
};

jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));

jest.mock('expo-video', () => {
  const React = require('react');
  const { View } = require('react-native');
  return {
    useVideoPlayer: jest.fn(() => ({
      play: jest.fn(),
      pause: jest.fn(),
      replace: jest.fn(),
      seekBy: jest.fn(),
      replay: jest.fn(),
    })),
    VideoView: (props: any) => React.createElement(View, props),
  };
});

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageCode: 'ko', languageTag: 'ko-KR' }],
}));

jest.mock('react-i18next', () => ({
  initReactI18next: { init: jest.fn(), type: '3rdParty' },
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock('react-native/src/private/animated/NativeAnimatedHelper', () => ({
  API: {
    addAnimatedEventToView: jest.fn(),
    addListener: jest.fn(),
    connectAnimatedNodeToView: jest.fn(),
    connectAnimatedNodes: jest.fn(),
    createAnimatedNode: jest.fn(),
    disableQueue: jest.fn(),
    disconnectAnimatedNodeFromView: jest.fn(),
    disconnectAnimatedNodes: jest.fn(),
    dropAnimatedNode: jest.fn(),
    extractAnimatedNodeOffset: jest.fn(),
    flattenAnimatedNodeOffset: jest.fn(),
    flushQueue: jest.fn(),
    getValue: jest.fn(),
    removeAnimatedEventFromView: jest.fn(),
    removeListener: jest.fn(),
    restoreDefaultValues: jest.fn(),
    setAnimatedNodeOffset: jest.fn(),
    setAnimatedNodeValue: jest.fn(),
    setWaitingForIdentifier: jest.fn(),
    startAnimatingNode: jest.fn(),
    stopAnimation: jest.fn(),
    unsetWaitingForIdentifier: jest.fn(),
    updateAnimatedNodeConfig: jest.fn(),
  },
  assertNativeAnimatedModule: jest.fn(),
  shouldUseNativeDriver: () => false,
}));

afterEach(() => {
  cleanup();
  jest.clearAllMocks();
  jest.useRealTimers();
});
