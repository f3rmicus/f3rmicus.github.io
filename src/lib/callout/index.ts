import { defineMdastPlugin } from "satteri";
import * as lucide from "lucide-static";
import { CALLOUTS } from "./config";

const icons = lucide as unknown as Record<string, string>;

const resolveIcon = (names: readonly string[]) => {
  for (const name of names) {
    if (icons[name]) return icons[name];
  }

  return undefined;
};

const RESOLVED = Object.fromEntries(
  Object.entries(CALLOUTS).map(([type, { icon, color }]) => {
    const svg = resolveIcon(icon);

    if (!svg) {
      throw new Error(
        `callout: no Lucide icon found for "${type}" (tried ${icon.join(", ")})`,
      );
    }

    return [type, { svg, color }];
  }),
) as Record<string, { svg: string; color: string }>;

const chevron = resolveIcon(["ChevronDown"]);

if (!chevron) {
  throw new Error('callout: Lucide icon "ChevronDown" not found');
}

const styleIcon = (svg: string, className: string) =>
  svg
    .replace(/ class="[^"]*"/, "")
    .replace("<svg", `<svg class="${className}" aria-hidden="true"`);

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

const isDirectiveLabel = (node: any) =>
  node?.type === "paragraph" &&
  (node.data as { directiveLabel?: boolean } | undefined)?.directiveLabel === true;

export const calloutDirective = defineMdastPlugin({
  name: "callout-directive",

  containerDirective(node, ctx) {
    const config = RESOLVED[node.name];
    const icon = config ? styleIcon(config.svg, "callout-icon") : "";
    const attrs = node.attributes ?? {};
    const collapsible = "collapsible" in attrs;
    const chevronIcon = collapsible
      ? styleIcon(chevron, "callout-chevron")
      : "";

    const label = isDirectiveLabel(node.children?.[0])
      ? node.children[0]
      : null;

    if (label) {
      ctx.setProperty(label, "data", collapsible
        ? { hName: "summary" }
        : { hName: "div", hProperties: { dataCalloutTitle: "true" } },
      );

      ctx.prependChild(
        label,
        { type: "html", value: `${icon}<span class="callout-title-text">` },
      );

      ctx.appendChild(
        label,
        { type: "html", value: `</span>${chevronIcon}` },
      );
    } else {
      const title = capitalize(node.name);

      const head = collapsible
        ? `<summary>${icon}<span class="callout-title-text">${title}</span>${chevronIcon}</summary>`
        : `<div data-callout-title>${icon}<span class="callout-title-text">${title}</span></div>`;

      ctx.prependChild(node, { type: "html", value: head });
    }

    ctx.setProperty(node, "data", {
      hName: collapsible ? "details" : "div",
      hProperties: {
        dataCallout: node.name,
        ...(config && { style: `--accent: ${config.color}` }),
        ...(collapsible && { open: "open" in attrs }),
      },
    });
  },
});