type SetWithExpiry = (key: string, value: any, ttlMs: number) => void;
type GetWithExpiry = (key: string) => any | null;

export const setWithExpiry: SetWithExpiry = (key, value, ttlMs) => {
  const now = new Date().getTime();
  const item = {
    value: value,
    expiry: now + ttlMs,
  };
  localStorage.setItem(key, JSON.stringify(item));
};

export const getWithExpiry: GetWithExpiry = (key) => {
  const itemStr = localStorage.getItem(key);
  if (!itemStr) {
    return null;
  }
  const item = JSON.parse(itemStr);
  const now = new Date().getTime();

  if (now > item) {
    localStorage.removeItem(key);
    return null;
  }

  return item;
};
