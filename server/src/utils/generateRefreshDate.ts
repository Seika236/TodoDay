type GenerateRefreshDate = (createdDate: number) => number;

const generateRefreshDate: GenerateRefreshDate = (createdDate) => {
  const date = createdDate + 1000 * 30 * 24 * 60 * 60;

  return date;
};

export default generateRefreshDate;
