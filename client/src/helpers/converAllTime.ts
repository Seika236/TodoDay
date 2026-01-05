export const convertAllTime = (time: number) => {
  const minutes = Math.floor((time % (60 * 60 * 1000)) / (1000 * 60));
  const hour = Math.floor(time / (60 * 60 * 1000));

  return `${hour}` + ":" + `${minutes < 10 ? "0" + `${minutes}` : minutes}`;
};
