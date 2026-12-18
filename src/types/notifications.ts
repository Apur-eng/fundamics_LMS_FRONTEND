export type NotificationCategory =
  | 'ALL'
  | 'ACADEMIC'
  | 'EXAMINATIONS'
  | 'ADMINISTRATIVE'
  | 'SCHEDULE';

export interface NotificationItem {
  id: string;
  title: string;
  content: string;
  category: NotificationCategory;
  date: string;
  priority?: import('./backend').BackendNoticeResponse['priority'];
  hasAttachment?: boolean;
  isUrgent?: boolean;
  isRead?: boolean;
  signatory?: string;
  attachmentName?: string;
}
