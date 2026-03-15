import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './src/locales/i18n';

import { DetailScreen } from './src/screens/DetailScreen';
import { MainScreen } from './src/screens/MainScreen';
import { getTheme } from './src/theme';
import { useAnimalExperience, type AnimalLoader, type PlaybackController } from './src/viewmodels/useAnimalExperience';
import { SystemPlaybackController } from './src/controllers/SystemPlaybackController';

type AppProps = {
  animalLoader?: AnimalLoader;
  playbackController?: PlaybackController;
};

export default function App(props: AppProps) {
  const defaultPlaybackController = useMemo(() => new SystemPlaybackController(), []);
  const { animalLoader, playbackController = defaultPlaybackController } = props;
  const colorScheme = useColorScheme();
  const theme = getTheme(colorScheme);
  const experience = useAnimalExperience(playbackController, animalLoader);

  if (experience.selectedAnimal) {
    return (
      <SafeAreaProvider>
        <DetailScreen
          animal={experience.selectedAnimal}
          isPreparingPlayback={experience.isPreparingPlayback}
          isPlaying={experience.isPlaying}
          notice={experience.notice}
          onBack={experience.closeDetail}
          onReplay={experience.replayAnimal}
          theme={theme}
        />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <MainScreen
        animals={experience.animals}
        contentState={experience.collectionState}
        notice={experience.notice}
        onRetry={experience.reloadAnimals}
        onSelect={experience.openAnimal}
        theme={theme}
      />
    </SafeAreaProvider>
  );
}
