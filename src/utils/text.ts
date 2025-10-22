export const truncate = (text: string, max: number = 100): string => {
  return text.length > max ? text.slice(0, max) + "..." : text;
};
