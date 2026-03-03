export const getTimePrettified = (time: string, t: any): string => {
  const now = Date.now();
  const diffInSeconds = Math.floor((now - new Date(time).getTime()) / 1000);

  if (diffInSeconds < 60) {
    return t("time.now");
  }

  const minutes = Math.floor(diffInSeconds / 60);
  if (minutes < 60) {
    return t("time.minutesAgo", { num: minutes });
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return t("time.hoursAgo", { num: hours });
  }

  const days = Math.floor(hours / 24);
  return t("time.daysAgo", { num: days });
};