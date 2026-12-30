import type { MouseEvent } from 'react';
import { usePlatform } from '@/platform';
import { telegramContactUrl } from './format';

export function TelegramContact({ contact }: { contact: string }) {
  const { platform, openTelegramLink } = usePlatform();
  const url = telegramContactUrl(contact);
  if (!url) return <>{contact}</>;

  // внутри Telegram обычный переход по t.me не открывает чат
  const handleClick = (event: MouseEvent) => {
    if (platform !== 'telegram') return;
    event.preventDefault();
    openTelegramLink(url);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="text-accent-400 hover:underline"
    >
      {contact}
    </a>
  );
}
