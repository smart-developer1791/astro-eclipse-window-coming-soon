interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const roots = document.querySelectorAll<HTMLElement>('[data-orbital-countdown]');

const pad = (value: number, digits: number): string => String(value).padStart(digits, '0');

const buildParts = (diff: number): CountdownParts => {
  const totalSeconds = Math.max(0, Math.floor(diff / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: pad(days, 3),
    hours: pad(hours, 2),
    minutes: pad(minutes, 2),
    seconds: pad(seconds, 2)
  };
};

roots.forEach((root) => {
  if (root.dataset.bound === 'true') {
    return;
  }

  root.dataset.bound = 'true';

  const target = Date.parse(root.dataset.target || '');
  const origin = Date.parse(root.dataset.origin || '');
  const duration = Number(root.dataset.duration || target - origin || 1000);
  const loopParam = root.dataset.loopParam || 'loop';
  const loopEnabled = new URLSearchParams(window.location.search).get(loopParam) === '1';

  const fields = {
    days: root.querySelector<HTMLElement>('[data-unit-value="days"]'),
    hours: root.querySelector<HTMLElement>('[data-unit-value="hours"]'),
    minutes: root.querySelector<HTMLElement>('[data-unit-value="minutes"]'),
    seconds: root.querySelector<HTMLElement>('[data-unit-value="seconds"]')
  };
  const statusNode = root.querySelector<HTMLElement>('[data-countdown-state]');

  if (!Number.isFinite(target) || !Number.isFinite(origin)) {
    return;
  }

  const resolveTarget = (now: number): number => {
    if (!loopEnabled || now <= target) {
      return target;
    }

    const elapsed = now - target;
    const jumps = Math.floor(elapsed / duration) + 1;
    return target + jumps * duration;
  };

  const paint = (parts: CountdownParts): void => {
    fields.days && (fields.days.textContent = parts.days);
    fields.hours && (fields.hours.textContent = parts.hours);
    fields.minutes && (fields.minutes.textContent = parts.minutes);
    fields.seconds && (fields.seconds.textContent = parts.seconds);
  };

  let intervalId = 0;

  const tick = (): void => {
    const now = Date.now();
    const effectiveTarget = resolveTarget(now);
    const diff = effectiveTarget - now;

    if (loopEnabled && statusNode) {
      statusNode.textContent = 'Loop preview active';
    }

    if (!loopEnabled && diff <= 0) {
      paint(buildParts(0));
      if (statusNode) {
        statusNode.textContent = 'Window open';
      }
      if (intervalId) {
        window.clearInterval(intervalId);
      }
      return;
    }

    paint(buildParts(diff));
  };

  tick();
  intervalId = window.setInterval(tick, 1000);
});
