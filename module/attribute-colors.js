// Colors words that match the name of an Attribute of the character who holds the
// enriched document.

function actorFor(uuid) {
    if (!uuid) return null;
    let doc;
    try {
        doc = fromUuidSync(uuid);
    } catch {
        return null;
    }
    // Walk up the parents until we find an Actor
    for (let current = doc; current; current = current.parent) {
        if (current instanceof Actor) return current;
    }
    return null;
}

// Attributes of the character holding the document with this uuid
export function attributesFor(uuid) {
    const actor = actorFor(uuid);
    if (!actor) return [];
    return actor.items
        .filter(i => i.type === "attribute" && i.name?.trim() && i.system?.color)
        .map(i => ({ name: i.name.trim(), color: i.system.color, id: i.id }));
}

// Cache key part: changes whenever the holder's Attribute names or colors change
export function attributesCacheKey(uuid) {
    return attributesFor(uuid).map(a => `${a.name}=${a.color}`).join(",");
}

// The cache key makes the next enrich() use the new colors, but open sheets only
// call it when they render, so re-render the actor's open sheets on a change.
function onAttributeChange(item) {
    if (item.type !== "attribute" || !(item.parent instanceof Actor)) return;
    const actor = item.parent;
    for (const doc of [actor, ...actor.items]) {
        for (const app of Object.values(doc.apps ?? {})) {
            if (app.rendered) app.render(false);
        }
    }
}

export function registerAttributeHooks() {
    Hooks.on("createItem", onAttributeChange);
    Hooks.on("updateItem", onAttributeChange);
    Hooks.on("deleteItem", onAttributeChange);
}
