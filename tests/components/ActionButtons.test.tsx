import { fireEvent, render, screen } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { BackButton } from '../../src/components/actions/BackButton';
import { PrimaryButton } from '../../src/components/actions/PrimaryButton';
import { getTheme } from '../../src/theme';

const theme = getTheme('light');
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

describe('action buttons', () => {
  it('BackButton이 최소 터치 영역을 유지하며 뒤로가기를 전달한다', () => {
    const onPress = jest.fn();

    render(<BackButton onPress={onPress} theme={theme} />);

    const button = screen.getByRole('button', { name: 'ui.back' });

    expect(button).toHaveStyle({
      height: theme.size.iconButton,
      minHeight: theme.size.iconButton,
      minWidth: theme.size.iconButton,
      width: theme.size.iconButton,
    });

    fireEvent.press(button);

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('BackButton이 포커스와 눌림 상태를 시각적으로 드러낸다', () => {
    const onPress = jest.fn();
    let testRenderer!: ReturnType<typeof TestRenderer.create>;

    act(() => {
      testRenderer = TestRenderer.create(<BackButton onPress={onPress} theme={theme} />);
    });

    const getBackPressable = () =>
      testRenderer.root.findByProps({
        accessibilityLabel: 'ui.back',
        accessibilityRole: 'button',
      });

    act(() => {
      getBackPressable().props.onFocus();
    });

    expect(getPressableStyle(getBackPressable().props)).toMatchObject({
      borderColor: theme.colors.border.focus,
      borderWidth: 3,
    });
    expect(getPressableStyle(getBackPressable().props, true)).toMatchObject({
      transform: [{ scale: theme.motion.scale.press }],
    });
    expect(renderPressableChildren(getBackPressable().props, true)).toBeTruthy();

    act(() => {
      getBackPressable().props.onBlur();
    });

    act(() => {
      getBackPressable().props.onPress();
    });

    expect(getBackPressable().props.accessibilityHint).toBe('ui.backHint');
    expect(getPressableStyle(getBackPressable().props)).toMatchObject({
      borderColor: theme.colors.border.subtle,
      borderWidth: 1,
    });
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('PrimaryButton이 단일 CTA 토큰을 유지하며 재생 액션을 전달한다', () => {
    const onPress = jest.fn();

    render(<PrimaryButton label="ui.replay" onPress={onPress} theme={theme} />);

    const button = screen.getByRole('button', { name: 'ui.replay' });

    expect(button).toHaveStyle({
      height: theme.size.buttonHeight,
      minHeight: theme.size.buttonHeight,
      minWidth: theme.size.touchMin,
      paddingHorizontal: theme.component.button.horizontalPadding,
    });
    expect(screen.getByText('ui.replay')).toHaveStyle({
      fontSize: theme.typography.styles.button.fontSize,
    });

    fireEvent.press(button);

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('PrimaryButton이 로딩 중 안내를 보여주고 다시 누르지 못하게 막는다', () => {
    const onPress = jest.fn();

    render(
      <PrimaryButton
        helperText="ui.replayHelperPreparing"
        label="ui.replayLocked"
        loading
        onPress={onPress}
        theme={theme}
      />
    );

    const button = screen.getByRole('button', { name: 'ui.replayLocked' });

    expect(button.props.accessibilityState).toMatchObject({
      busy: true,
      disabled: true,
    });
    expect(button.props.accessibilityHint).toBe('ui.replayHelperPreparing');
    expect(screen.getByTestId('primary-button-spinner')).toBeOnTheScreen();
    expect(screen.getByText('ui.replayHelperPreparing')).toBeOnTheScreen();

    fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
  });

  it('PrimaryButton이 비활성 이유를 가까이 안내한다', () => {
    const onPress = jest.fn();

    render(
      <PrimaryButton
        disabled
        disabledReason="지금은 누를 수 없어."
        label="ui.replay"
        onPress={onPress}
        theme={theme}
      />
    );

    const button = screen.getByRole('button', { name: 'ui.replay' });
    let testRenderer!: ReturnType<typeof TestRenderer.create>;

    act(() => {
      testRenderer = TestRenderer.create(
        <PrimaryButton
          disabled
          disabledReason="지금은 누를 수 없어."
          label="ui.replay"
          onPress={onPress}
          theme={theme}
        />
      );
    });
    const getPrimaryPressable = () =>
      testRenderer.root.findByProps({
        accessibilityLabel: 'ui.replay',
        accessibilityRole: 'button',
      });

    expect(button.props.accessibilityState).toMatchObject({
      busy: false,
      disabled: true,
    });
    expect(button.props.accessibilityHint).toBe('지금은 누를 수 없어.');
    expect(screen.getByText('지금은 누를 수 없어.')).toBeOnTheScreen();
    expect(getPressableStyle(getPrimaryPressable().props)).toMatchObject({
      backgroundColor: theme.colors.action.secondaryBg,
      borderColor: theme.colors.border.subtle,
      borderWidth: 1,
    });

    fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
  });

  it('PrimaryButton이 disabledReason이 없으면 helper text를 비활성 안내로 재사용한다', () => {
    const onPress = jest.fn();

    render(
      <PrimaryButton
        disabled
        helperText="잠깐 기다려줘."
        label="ui.replay"
        onPress={onPress}
        theme={theme}
      />
    );

    const button = screen.getByRole('button', { name: 'ui.replay' });

    expect(button.props.accessibilityHint).toBe('잠깐 기다려줘.');
    expect(screen.getByText('잠깐 기다려줘.')).toBeOnTheScreen();

    fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
  });

  it('PrimaryButton이 일반 helper text와 포커스/눌림 반응을 함께 제공한다', () => {
    const onPress = jest.fn();

    render(
      <PrimaryButton
        accessibilityHint="animal.dog.name 소리를 들어봐"
        helperText="한 번만 눌러줘."
        label="ui.replay"
        onPress={onPress}
        theme={theme}
      />
    );

    const button = screen.getByRole('button', { name: 'ui.replay' });
    let testRenderer!: ReturnType<typeof TestRenderer.create>;

    act(() => {
      testRenderer = TestRenderer.create(
        <PrimaryButton
          accessibilityHint="animal.dog.name 소리를 들어봐"
          helperText="한 번만 눌러줘."
          label="ui.replay"
          onPress={onPress}
          theme={theme}
        />
      );
    });
    const getPrimaryPressable = () =>
      testRenderer.root.findByProps({
        accessibilityLabel: 'ui.replay',
        accessibilityRole: 'button',
      });

    expect(button.props.accessibilityHint).toBe('animal.dog.name 소리를 들어봐. 한 번만 눌러줘.');
    expect(screen.getByText('한 번만 눌러줘.')).toBeOnTheScreen();
    expect(getPressableStyle(getPrimaryPressable().props)).toMatchObject({
      backgroundColor: theme.colors.action.primaryBg,
      borderWidth: 0,
    });

    act(() => {
      getPrimaryPressable().props.onFocus();
    });

    expect(getPressableStyle(getPrimaryPressable().props)).toMatchObject({
      borderColor: theme.colors.border.focus,
      borderWidth: 3,
    });
    expect(getPressableStyle(getPrimaryPressable().props, true)).toMatchObject({
      backgroundColor: theme.colors.action.primaryBgPressed,
      transform: [{ scale: theme.motion.scale.press }],
    });
    expect(renderPressableChildren(getPrimaryPressable().props, true)).toBeTruthy();

    act(() => {
      getPrimaryPressable().props.onBlur();
    });
    fireEvent.press(button);

    expect(getPressableStyle(getPrimaryPressable().props)).toMatchObject({
      borderColor: 'transparent',
      borderWidth: 0,
    });
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
