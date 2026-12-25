export function readingTime(body = ""): number {
    const text = body
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/`[^`]*`/g, " ")
        .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/[#>*_\-[\]()|]/g, " ");

    const words = text.split(/\s+/).filter(Boolean).length;

    return Math.max(1, Math.ceil(words / 200));
}