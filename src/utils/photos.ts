import { getCollection, type CollectionEntry } from 'astro:content';

/** Photos newest first. Drafts are only included during development. */
export async function getPhotos(): Promise<CollectionEntry<'photos'>[]> {
    const photos = await getCollection(
        'photos',
        ({ data }) => !import.meta.env.PROD || data.status === 'published',
    );

    return photos.sort(
        (a, b) => b.data.publish_date.getTime() - a.data.publish_date.getTime(),
    );
}
