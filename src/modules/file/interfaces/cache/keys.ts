export const getFileCacheKey = (fileID: number): string => {
  return `get.${fileID}.file`;
};
