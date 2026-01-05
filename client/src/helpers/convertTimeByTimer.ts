export const convertTime = (time: number) => {
  const minutes = Math.floor((time % (60 * 60 * 1000)) / (1000 * 60));
  const hour = Math.floor(time / (60 * 60 * 1000));

  return (
    `${hour < 10 ? "0" + `${hour}` : hour}` +
    ":" +
    `${minutes < 10 ? "0" + `${minutes}` : minutes}`
  );
};
