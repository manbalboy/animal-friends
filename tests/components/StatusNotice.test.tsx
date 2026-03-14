import { render, screen } from '@testing-library/react-native';

import { StatusNotice } from '../../src/components/feedback/StatusNotice';
import { getTheme } from '../../src/theme';

const theme = getTheme('light');

describe('StatusNotice', () => {
  it('상태 토큰을 사용해 에러 안내를 렌더링한다', () => {
    render(<StatusNotice message="ui.errorTitle" theme={theme} tone="error" />);

    const message = screen.getByText('ui.errorTitle');
    const notice = screen.UNSAFE_getByProps({ accessibilityRole: 'alert' });

    expect(notice).toBeTruthy();
    expect(message).toHaveStyle({
      color: theme.colors.status.error.fg,
      fontSize: theme.typography.styles.body.fontSize,
    });
  });

  it('info tone 안내는 summary 시맨틱으로 노출한다', () => {
    render(<StatusNotice message="소리를 들어봐!" theme={theme} tone="info" />);

    const notice = screen.UNSAFE_getByProps({ accessibilityRole: 'summary' });

    expect(notice).toBeTruthy();
    expect(notice.props.accessibilityLabel).toBe('안내. 소리를 들어봐!');
    expect(notice.props.accessible).toBe(true);
  });

  it('success tone 안내는 성공 맥락을 포함해 읽힌다', () => {
    render(<StatusNotice message="animal.dog.sound" theme={theme} tone="success" />);

    const notice = screen.UNSAFE_getByProps({ accessibilityRole: 'summary' });

    expect(notice.props.accessibilityLabel).toBe('성공 안내. animal.dog.sound');
  });

  it('메시지가 없으면 floating notice를 렌더링하지 않는다', () => {
    render(<StatusNotice message="" theme={theme} tone="info" />);

    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.queryByRole('summary')).toBeNull();
  });
});
