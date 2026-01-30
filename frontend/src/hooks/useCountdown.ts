import { useEffect, useState } from 'react';

export function useCountdown(ms: number): string {
  const [timeLeft, setTimeLeft] = useState(ms);

  useEffect(() => {
    if (ms <= 0) {
      setTimeLeft(0);
      return;
    }

    setTimeLeft(ms);
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1000));
    }, 1000);

    return () => clearInterval(timer);
  }, [ms]);

  if (timeLeft <= 0) return '00:00:00';

  const hours = Math.floor(timeLeft / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
