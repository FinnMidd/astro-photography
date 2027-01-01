import { inferRemoteSize } from 'astro:assets';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Photo = CollectionEntry<'photos'>;

/** Photos in homepage order. Drafts are only included during development. */
export async function getPhotos(): Promise<Photo[]> {
    const photos = await getCollection(
        'photos',
        ({ data }) => !import.meta.env.PROD || data.status === 'published',
    );

    return photos.sort((a, b) => a.data.order - b.data.order);
}

const sizes = new Map<string, ReturnType<typeof inferRemoteSize>>();

/** Pixel size of a photo, and whether it is taller than it is wide. */
export async function getSize({ data: { src } }: Photo) {
    if (!sizes.has(src)) sizes.set(src, inferRemoteSize(src));
    const { width, height } = await sizes.get(src)!;
    return { width, height, tall: height > width };
}

/** Sets the custom properties that colour a page or section. */
export const colorStyle = ({ data: { colors } }: Photo): string =>
    `--ground: ${colors.ground}; --ink: ${colors.ink}`;
