import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { AnimalCard } from '../../src/components/cards/AnimalCard';
import { getTheme } from '../../src/theme';
import { getAnimalById } from '../../src/data/localAnimalRepository';
import type { Animal } from '../../src/types/animal';

const theme = getTheme('light');
const dog = getAnimalById('dog');
const TestRenderer = require('react-test-renderer');
const { act } = TestRenderer;

function getPressableStyle(pressable: ComponentProps<typeof Pressable>, pressed = false) {
  const resolvedStyle =
    typeof pressable.style === 'function' ? pressable.style({ pressed }) : pressable.style;

  return StyleSheet.flatten(resolvedStyle);
}

function renderPressableChildren(pressable: ComponentProps<typeof Pressable>, pressed = false) {
  return typeof pressable.children === 'function' ? pressable.children({ pressed }) : pressable.children;
}

describe('AnimalCard', () => {
  it('토큰 크기를 유지하며 카드 탭 시 선택 콜백을 호출한다', () => {
    expect(dog).not.toBeNull();

    const onPress = jest.fn();

    render(
      <AnimalCard
        animal={dog!}
        onPress={onPress}
        selected
        surfaceColor={theme.colors.surface.cardSky}
        theme={theme}
        width={108}
      />
    );

    const card = screen.getByLabelText('ui.card');

    expect(card).toHaveStyle({
      minHeight: theme.size.touchMin,
      minWidth: theme.size.touchMin,
      width: 108,
    });
    expect(card.props.accessibilityState).toMatchObject({
      selected: true,
    });
    expect(screen.getByText('animal.dog.name')).toHaveStyle({
      fontSize: theme.typography.styles.cardLabel.fontSize,
    });

    fireEvent.press(card);

    expect(onPress).toHaveBeenCalledWith(dog);
  });

  it('선택되지 않은 카드도 포커스 반응을 유지하고 이미지 정보 누락 시에도 깨지지 않는다', () => {
    expect(dog).not.toBeNull();

    const onPress = jest.fn();
    const animalWithoutEmoji = {
      ...dog!,
      emoji: undefined,
    } as unknown as Animal;

    render(
      <AnimalCard
        animal={animalWithoutEmoji}
        onPress={onPress}
        surfaceColor={theme.colors.surface.cardMint}
        theme={theme}
        width={96}
      />
    );

    let testRenderer!: ReturnType<typeof TestRenderer.create>;

    act(() => {
      testRenderer = TestRenderer.create(
        <AnimalCard
          animal={animalWithoutEmoji}
          onPress={onPress}
          surfaceColor={theme.colors.surface.cardMint}
          theme={theme}
          width={96}
        />
      );
    });

    const card = screen.getByLabelText('ui.card');
    const getCardPressable = () =>
      testRenderer.root.findByProps({
        accessibilityLabel: 'ui.card',
        accessibilityRole: 'button',
      });

    expect(card.props.accessibilityState).toMatchObject({
      selected: false,
    });
    expect(getPressableStyle(getCardPressable().props)).toMatchObject({
      borderColor: theme.colors.border.subtle,
      borderWidth: 1,
    });
    expect(screen.getByText('animal.dog.name')).toBeOnTheScreen();

    act(() => {
      getCardPressable().props.onFocus();
    });

    expect(getPressableStyle(getCardPressable().props)).toMatchObject({
      borderColor: theme.colors.border.focus,
      borderWidth: 2,
    });
    expect(getPressableStyle(getCardPressable().props, true)).toMatchObject({
      transform: [{ scale: theme.motion.scale.press }],
    });
    expect(renderPressableChildren(getCardPressable().props, true)).toBeTruthy();

    act(() => {
      getCardPressable().props.onBlur();
    });
    fireEvent.press(card);

    expect(getPressableStyle(getCardPressable().props)).toMatchObject({
      borderColor: theme.colors.border.subtle,
      borderWidth: 1,
    });
    expect(onPress).toHaveBeenCalledWith(animalWithoutEmoji);
  });
});
