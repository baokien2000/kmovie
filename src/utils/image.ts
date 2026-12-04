export const movieImageSrc = (imagePath: string | undefined, url: string | undefined) => {
    if (!url) return "";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `${imagePath || ""}${url}`;
};
