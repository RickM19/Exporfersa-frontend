export const getImageUrl = (path) => {
  if (!path) return null;

  const encodedPath = path.split("/").map(encodeURIComponent).join("/");

  return `${import.meta.env.VITE_API_URL}/images/${encodedPath}`;
};
