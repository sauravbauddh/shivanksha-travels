import 'server-only';

// Google reviews through the Places API (New), fetched on the server about once an hour.
// Needs GOOGLE_PLACES_API_KEY (restricted to Places API) and GOOGLE_PLACE_ID in Vercel.
// Returns null when not configured, so the reviews section falls back to Sanity reviews.
// Google's rules: show reviews unedited, with the author, rating, relative time and attribution.

export interface GoogleReview {
  author: string;
  authorUrl?: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  language?: string;
  relativeTime: string;
  googleUrl?: string;
}

export interface GoogleReviews {
  rating: number;
  total: number;
  mapsUrl: string;
  writeReviewUrl: string;
  reviews: GoogleReview[];
}

export async function getGoogleReviews(lang: 'hi' | 'en'): Promise<GoogleReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;
  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${lang}`,
      {
        headers: {
          'X-Goog-Api-Key': key,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
        },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) {
      console.error('Google reviews request failed:', res.status);
      return null;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const data: any = await res.json();
    return {
      rating: data.rating ?? 0,
      total: data.userRatingCount ?? 0,
      mapsUrl: data.googleMapsUri ?? `https://www.google.com/maps/place/?q=place_id:${placeId}`,
      writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      reviews: (data.reviews ?? []).map((r: any) => ({
        author: r.authorAttribution?.displayName ?? 'Google user',
        authorUrl: r.authorAttribution?.uri,
        authorPhoto: r.authorAttribution?.photoUri,
        rating: r.rating ?? 5,
        // Original text as written; Google may also send a translation, which we do not show.
        text: r.originalText?.text ?? r.text?.text ?? '',
        language: r.originalText?.languageCode ?? r.text?.languageCode,
        relativeTime: r.relativePublishTimeDescription ?? '',
        googleUrl: r.googleMapsUri,
      })),
    };
  } catch (err) {
    console.error('Google reviews error:', (err as Error).message);
    return null;
  }
}
