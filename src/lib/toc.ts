function initScrollSpy() {
    const headings = [...document.querySelectorAll<HTMLElement>(".prose :is(h2, h3)[id]")];
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".toc-link")];
    let activeId = "";

    const update = () => {
        const line = window.innerHeight * 0.3;
        let current = headings[0];

        for (const heading of headings) {
            if (heading.getBoundingClientRect().top <= line)
                current = heading;
            else
                break;
        }

        if (!current) {
            links.forEach((link) => link.classList.remove("active"));
            return;
        }

        if (!current || current.id === activeId)
            return;

        activeId = current.id;
        links.forEach((link) =>
            link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`)
        );
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
}

function initPanel() {
    const toc = document.querySelector<HTMLElement>(".toc");
    const fab = document.querySelector<HTMLButtonElement>(".toc-fab");
    const backdrop = document.querySelector<HTMLElement>(".toc-backdrop");

    if (!toc || !fab || !backdrop)
        return;

    const setOpen = (open: boolean) => {
        toc.classList.toggle("open", open);
        backdrop.classList.toggle("open", open);
        fab.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
    };

    fab.addEventListener("click", () =>
        setOpen(fab.getAttribute("aria-expanded") !== "true")
    );

    backdrop.addEventListener("click", () => setOpen(false));
    toc.querySelectorAll("a").forEach((link) =>
        link.addEventListener("click", () => setOpen(false))
    );

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape")
            setOpen(false);
    });

    window.matchMedia("(min-width: 769px)").addEventListener("change", (e) => {
        if (e.matches)
            setOpen(false);
    });
}

export function initToc() {
    initScrollSpy();
    initPanel();
}