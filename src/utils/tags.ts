import { getCollection } from 'astro:content';
import { PAGES } from '../config';

type TaggedCollection = 'publications' | 'talks' | 'projects' | 'posts' | 'teaching';

// Which PAGES entry switches each collection on or off.
const PAGE_KEY: Record<TaggedCollection, keyof typeof PAGES> = {
    publications: 'publications',
    talks: 'talks',
    projects: 'projects',
    posts: 'blog',
    teaching: 'teaching',
};

/** Entries from every collection whose section is turned on in PAGES. */
async function getActiveEntries() {
    const enabled = (Object.keys(PAGE_KEY) as TaggedCollection[])
        .filter((c) => PAGES[PAGE_KEY[c]]?.isActive !== false);

    const groups = await Promise.all(
        enabled.map(async (collection) =>
            (await getCollection(collection)).map((e) => ({ ...e, collection })),
        ),
    );
    return groups.flat();
}

export async function getAllTags() {
    const allEntries = await getActiveEntries();
    const tags: Record<string, number> = {};

    allEntries.forEach(entry => {
        const entryTags = (entry.data as any).tags || [];
        entryTags.forEach((tag: string) => {
            const normalizedTag = tag.trim().toLowerCase();
            if (normalizedTag) {
                tags[normalizedTag] = (tags[normalizedTag] || 0) + 1;
            }
        });
    });

    return Object.entries(tags)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function getContentByTag(tag: string) {
    const normalizedSearchTag = tag.toLowerCase();

    const filterFn = (entry: any) => {
        const entryTags = (entry.data as any).tags || [];
        return entryTags.some((t: string) => t.toLowerCase() === normalizedSearchTag);
    };

    return (await getActiveEntries()).filter(filterFn).sort((a, b) => {
        const dateA = new Date((a.data as any).date || 0);
        const dateB = new Date((b.data as any).date || 0);
        return dateB.getTime() - dateA.getTime();
    });
}
