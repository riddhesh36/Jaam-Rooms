/**
 * Music API Utilities
 * Uses iTunes Search API (public) to fetch album artwork
 */

interface ItunesSearchResult {
    resultCount: number;
    results: Array<{
        artworkUrl100: string; // 100x100
        artworkUrl600: string; // 600x600 (we modify the url to get this)
        trackName: string;
        artistName: string;
        collectionName: string;
    }>;
}

export const fetchAlbumArt = async (trackName: string, artist: string): Promise<string | null> => {
    try {
        const query = encodeURIComponent(`${trackName} ${artist}`);
        const response = await fetch(`https://itunes.apple.com/search?term=${query}&media=music&entity=song&limit=1`);

        if (!response.ok) return null;

        const data: ItunesSearchResult = await response.json();

        if (data.resultCount > 0 && data.results[0]) {
            // The API returns 100x100 by default in artworkUrl100
            // We can try to get a higher resolution by replacing 100x100 with 600x600
            const artUrl = data.results[0].artworkUrl100;
            return artUrl.replace('100x100bb', '600x600bb');
        }

        return null;
    } catch (error) {
        console.warn('Error fetching album art:', error);
        return null;
    }
};
