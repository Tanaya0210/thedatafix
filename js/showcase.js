
/* ========================================
   THE DATA FIX — DYNAMIC SHOWCASE
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {

    loadShowcase({
        file: "data/projects.json",
        containerId: "featured-projects",
        limit: 2,
        detailPage: "project.html",
        type: "project"
    });

    loadShowcase({
        file: "data/stories.json",
        containerId: "featured-stories",
        limit: 3,
        detailPage: "story.html",
        type: "story"
    });

});


/* Load Published & Featured Content */

async function loadShowcase(config) {

    const container = document.getElementById(
        config.containerId
    );

    if (!container) return;

    try {

        const response = await fetch(config.file, {
            cache: "no-cache"
        });

        if (!response.ok) {
            throw new Error("Unable to load content.");
        }

        const records = await response.json();

        if (!Array.isArray(records)) {
            throw new Error("Invalid content format.");
        }

        const featured = records
            .filter(item =>
                item &&
                item.published === true &&
                item.featured === true &&
                item.id &&
                item.title
            )
            .slice(0, config.limit);

        // Retain the existing placeholder
        // when no featured content is available.

        if (featured.length === 0) return;

        const cards = featured.map(item =>
            createShowcaseCard(item, config)
        );

        container.replaceChildren(...cards);

        if (window.lucide) {
            lucide.createIcons();
        }

    } catch (error) {

        console.error(
            "Showcase loading error:",
            error
        );

    }
}


/* Generate Individual Cards */

function createShowcaseCard(item, config) {

    const card = document.createElement("article");

    card.className =
        "showcase-card " + config.type + "-card";

    const link = document.createElement("a");

    link.className = "showcase-card-link";

    link.href =
        config.detailPage +
        "?id=" +
        encodeURIComponent(item.id);


    /* Thumbnail */

    const media = document.createElement("div");

    media.className = "showcase-media";

    if (item.thumbnail) {

        const image = document.createElement("img");

        image.src = item.thumbnail;
        image.alt = item.title;
        image.loading = "lazy";

        media.appendChild(image);

    } else {

        const icon = document.createElement("i");

        icon.setAttribute("data-lucide", "video");

        media.appendChild(icon);

    }


    /* Play Indicator */

    const play = document.createElement("span");

    play.className = "showcase-play";

    play.setAttribute("aria-hidden", "true");

    play.textContent = "▶";

    media.appendChild(play);


    /* Card Content */

    const content = document.createElement("div");

    content.className = "showcase-content";

    const category = document.createElement("span");

    category.className = "showcase-category";

    category.textContent =
        item.category ||
        (config.type === "story"
            ? "Client Success Story"
            : "Featured Project");

    const title = document.createElement("h3");

    title.textContent = item.title;

    const description = document.createElement("p");

    description.textContent = item.summary || "";

    const action = document.createElement("span");

    action.className = "showcase-action";

    action.textContent =
        config.type === "story"
            ? "View Story ↗"
            : "View Project ↗";

    content.appendChild(category);
    content.appendChild(title);

    if (item.summary) {
        content.appendChild(description);
    }

    content.appendChild(action);

    link.appendChild(media);
    link.appendChild(content);

    card.appendChild(link);

    return card;

}
