import { fireEvent, render, screen } from '@testing-library/react-native';

import { FeedbackState } from '../../src/components/feedback/FeedbackState';
import { getTheme } from '../../src/theme';

const theme = getTheme('light');

describe('FeedbackState', () => {
  it('로딩 상태 문구를 24px 이상 큰 텍스트로 렌더링한다', () => {
    render(
      <FeedbackState
        description="ui.loadingDesc"
        emoji="🐾"
        theme={theme}
        title="ui.loadingTitle"
        tone="info"
      />
    );

    expect(screen.UNSAFE_getByProps({ accessibilityRole: 'summary' })).toBeTruthy();
    expect(screen.getByRole('header', { name: 'ui.loadingTitle' })).toHaveStyle({
      fontSize: theme.typography.styles.title.fontSize,
    });
    expect(screen.getByText('ui.loadingDesc')).toHaveStyle({
      fontSize: theme.typography.styles.body.fontSize,
    });
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('에러 상태에서는 회복 CTA를 64px 이상 터치 영역으로 제공한다', () => {
    const onAction = jest.fn();

    render(
      <FeedbackState
        actionLabel="ui.retryLabel"
        description="ui.errorDesc"
        emoji="☁️"
        onAction={onAction}
        theme={theme}
        title="ui.errorTitle"
        tone="error"
      />
    );

    const button = screen.getByRole('button', { name: 'ui.retryLabel' });
    const feedbackPanel = screen.UNSAFE_getByProps({ accessibilityRole: 'alert' });

    expect(feedbackPanel).toBeTruthy();
    expect(feedbackPanel.props.accessible).toBe(true);
    expect(feedbackPanel.props.accessibilityLabel).toBe('오류 안내. ui.errorTitle. ui.errorDesc');
    expect(screen.getByRole('header', { name: 'ui.errorTitle' })).toHaveStyle({
      fontSize: theme.typography.styles.title.fontSize,
    });
    expect(screen.getByText('ui.errorDesc')).toHaveStyle({
      fontSize: theme.typography.styles.body.fontSize,
    });
    expect(button).toHaveStyle({
      height: theme.size.buttonHeight,
      minHeight: theme.size.buttonHeight,
      minWidth: theme.size.touchMin,
    });
    expect(screen.getByText('ui.retryLabel')).toHaveStyle({
      fontSize: theme.typography.styles.button.fontSize,
    });

    fireEvent.press(button);

    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('비긴급 안내에 액션이 있으면 별도 summary/alert 없이 CTA 힌트를 연결한다', () => {
    const onAction = jest.fn();

    render(
      <FeedbackState
        actionLabel="ui.retryLabel"
        description="친구들을 한 번 더 찾아볼까?"
        emoji="🐾"
        onAction={onAction}
        theme={theme}
        title="조금만 더 찾아볼게"
        tone="info"
      />
    );

    const button = screen.getByRole('button', { name: 'ui.retryLabel' });
    const feedbackPanel = screen.getByLabelText('안내. 조금만 더 찾아볼게. 친구들을 한 번 더 찾아볼까?');

    expect(feedbackPanel.props.accessible).toBe(true);
    expect(feedbackPanel.props.accessibilityRole).toBeUndefined();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByRole('summary')).toBeNull();
    expect(button.props.accessibilityHint).toBe('친구들을 한 번 더 찾아볼까?');

    fireEvent.press(button);

    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
