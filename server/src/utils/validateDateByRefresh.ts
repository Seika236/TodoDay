const validateDateByRefresh = (expires_at: number) => {
  const currentData = Date.now() - expires_at;
  if (currentData > 0) {
    return false;
  }
  return true;
};

export default validateDateByRefresh;
