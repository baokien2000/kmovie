export const episodePath = (slug: string) => {
    if (slug.startsWith("tap-") || slug === "full" || slug === "trailer" || slug === "kep") return slug;
    return `tap-${slug}`;
};

export const episodeMatches = (episode: { slug: string; name?: string }, episodeParam: string) => {
    const current = episodeParam.replace(/^tap-/, "");
    return (
        episode.slug === episodeParam ||
        episode.slug === current ||
        episode.slug === `tap-${current}` ||
        episode.name === current ||
        episode.name === episodeParam
    );
};
