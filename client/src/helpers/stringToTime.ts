export function stringToTime(time: string) {
  let totalTime = 0;
  // let regexp = /^([01]\d|2[0-3]):([0-5]\d)$/;
  let regexp = /^([01]\d|2[0-4]):([0-5]\d)$/;
  const MIN_TO_MS = 60000;
  const HOUR_TO_MS = 3600000;
  if (regexp.test(time)) {
    const [hour, min] = time.split(":");

    totalTime += +hour * HOUR_TO_MS + +min * MIN_TO_MS;
  }

  return totalTime;
}
