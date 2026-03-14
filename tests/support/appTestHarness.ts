import * as ReactNative from 'react-native';
import type { ColorSchemeName, ScaledSize } from 'react-native';

type MockAppEnvironmentOptions = {
  colorScheme?: ColorSchemeName;
  fontScale?: number;
  height?: number;
  scale?: number;
  width?: number;
};

export function createDeferred<T>() {
  let reject!: (error?: unknown) => void;
  let resolve!: (value: T | PromiseLike<T>) => void;

  const promise = new Promise<T>((nextResolve, nextReject) => {
    resolve = nextResolve;
    reject = nextReject;
  });

  return {
    promise,
    reject,
    resolve,
  };
}

export async function flushMicrotasks(times = 2) {
  for (let index = 0; index < times; index += 1) {
    await Promise.resolve();
  }
}

export function mockAppEnvironment(options: MockAppEnvironmentOptions = {}) {
  const {
    colorScheme = 'light',
    fontScale = 1,
    height = 844,
    scale = 2,
    width = 390,
  } = options;

  jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(colorScheme);
  jest.spyOn(ReactNative, 'useWindowDimensions').mockReturnValue({
    fontScale,
    height,
    scale,
    width,
  } as ScaledSize);
}
