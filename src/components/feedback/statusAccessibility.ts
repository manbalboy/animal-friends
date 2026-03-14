import type { StatusTone } from '../../theme/tokens';

const statusAnnouncementPrefixMap: Record<StatusTone, string> = {
  error: '오류 안내',
  info: '안내',
  success: '성공 안내',
  warning: '주의 안내',
};

export function getStatusAnnouncementLabel(tone: StatusTone, message: string) {
  return `${statusAnnouncementPrefixMap[tone]}. ${message}`;
}
