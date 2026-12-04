window.JEENY_DATA_READY = (async function () {
    try {
        const base = (
            window.JEENY_CONFIG?.apiBaseUrl || ""
        ).replace(/\/$/, "");

        const response = await fetch(
            base + "/jeeny-api/attractions?limit=200"
        );

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();

        if (!Array.isArray(data.items) ||
            !data.items.length ||
            data.items.length !== data.count) {
            throw new Error("Incomplete catalog");
        }

        window.JEENY_LIVE_CATALOG = data.items;
        window.JEENY_DATA_SOURCE = "database";

        console.log("Live attractions:", data.items.length);

    } catch (error) {
        window.JEENY_DATA_SOURCE = "demo";
        console.warn("Live data unavailable", error);
    }
})();
