import { defineMdastPlugin } from "satteri";

// regex for external link
const isExternal = (url = "") => /^(https?:)?\/\//i.test(url);

export const externalLinks = defineMdastPlugin({
    name: "external-links",
    link(node, ctx) {
        if (!isExternal(node.url)) return;

        ctx.setProperty(node, "data", {
            hProperties: { target: "_blank", rel: "noopener noreferrer" },
        });
    },
});