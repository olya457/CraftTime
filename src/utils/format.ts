export const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

export const formatPercent = (value: number) => `${value.toFixed(1)}%`;

export const formatTimer = (seconds: number) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return [hours, minutes, secs].map(part => String(part).padStart(2, '0')).join(':');
};

export const formatMinutes = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return `${hours} h ${remainingMinutes} min`;
};

export const parseLocalizedNumber = (value: string) => {
  const normalized = value.replace(',', '.').trim();

  if (!normalized.length) {
    return Number.NaN;
  }

  return Number(normalized);
};
