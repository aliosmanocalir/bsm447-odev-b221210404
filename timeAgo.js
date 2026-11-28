export function formatTimeAgo(dateString) {
  if (!dateString) return '';

  const now = new Date();
  const published = new Date(dateString);
  const diffSeconds = Math.floor((now - published) / 1000);

  if (diffSeconds < 60) return 'Az önce';

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes} dk önce`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} saat önce`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays} gün önce`;

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) return `${diffMonths} ay önce`;

  const diffYears = Math.floor(diffDays / 365);
  return `${diffYears} yıl önce`;
}