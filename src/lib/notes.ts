
import { getCollection, type CollectionEntry } from "astro:content";

export type Note = CollectionEntry<"notes">;

export function isFolder(note: Note): boolean {
    return /(^|\/)index\.md$/.test(note.filePath ?? "");
}

function parentOf(id: string): string {
    const lastSlash = id.lastIndexOf("/");
    return lastSlash === -1 ? "" : id.slice(0, lastSlash);
}

export async function getNotes() {
    const all = await getCollection(
        "notes",
        ({ data }) => !data.draft
    );

    const notes = all
        .filter((note) => note.id !== "index")
        .sort((a, b) =>
            a.id.localeCompare(b.id, undefined, { numeric: true })
        );

    const byId = new Map(
        notes.map((note) => [note.id, note])
    );

    return { all: notes, byId };
}

export function childrenOf(all: Note[], folderId: string) {
    const children = all.filter(
        (note) => parentOf(note.id) === folderId
    );

    const folders = children
        .filter(isFolder)
        .map((entry) => {
            const count = all.filter(
                (note) =>
                    !isFolder(note) &&
                    note.id.startsWith(`${entry.id}/`)
            ).length;

            return { entry, count };
        });

    const notes = children.filter(
        (note) => !isFolder(note)
    );

    return { folders, notes };
}

export function crumbsFor(byId: Map<string, Note>, id: string) {
    const parts = id.split("/").slice(0, -1);

    const breadcrumbs = parts.map((part, index) => {
        const path = parts.slice(0, index + 1).join("/");
        const title = byId.get(path)?.data.title ?? part;

        return {
            title,
            href: `/notes/${path}`,
        };
    });

    return [
        { title: "Notes", href: "/notes" },
        ...breadcrumbs,
    ];
}
