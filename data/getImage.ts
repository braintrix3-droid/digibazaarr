export const getImage = (fileName: string): string => {
  try {
    return new URL(`../assets/${fileName}`, import.meta.url).href;
  } catch (e) {
    console.error(`Image not found: ${fileName}`);
    return "";
  }
};
