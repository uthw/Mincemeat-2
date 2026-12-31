ServerEvents.recipes((event) => {
    let shutterMaterials = [
        "acacia",
        "andesite",
        "birch",
        "cherry",
        "crimson",
        "dark_oak",
        "diorite",
        "granite",
        "jungle",
        "mangrove",
        "oak",
        "spruce",
        "warped"
    ];

    shutterMaterials.forEach((mat) => {
        event.replaceInput(
            { id: `mcwwindows:${mat}_louvered_shutter` },
            `minecraft:${mat}_slab`,
            `quark:${mat}_vertical_slab`
        );
    });

    // EveryCompat uses moonlight:block_type_swap custom ingredients for generated recipes,
    // which KubeJS replaceInput skips because custom Forge ingredients cannot be matched.
    // Replace those recipes directly for all registered EveryCompat louvered shutters.
    let shutterRe = /^everycomp:mcw\/([^/]+)\/(.+)_louvered_shutter$/;
    let replacements = [];
    let missing = [];

    event.forEachRecipe({ type: "minecraft:crafting_shaped", id: shutterRe }, (recipe) => {
        let id = `${recipe.getId()}`;
        let match = shutterRe.exec(id);
        if (!match) return;

        let mod = match[1];
        let wood = match[2];
        // Prefer _planks_vertical_slab (e.g. Botania livingwood/dreamwood) and native mod slabs
        let candidates = [
            `${mod}:${wood}_planks_vertical_slab`,
            `${mod}:${wood}_vertical_slab`,
            `v_slab_compat:${mod}/${wood}_planks_vertical_slab`,
            `v_slab_compat:${mod}/${wood}_vertical_slab`
        ];

        let verticalSlab = null;
        for (let i = 0; i < candidates.length; i++) {
            if (Item.exists(candidates[i])) {
                verticalSlab = candidates[i];
                break;
            }
        }

        if (verticalSlab) {
            replacements.push([id, verticalSlab]);
        } else {
            missing.push(id);
        }
    });

    replacements.forEach(([id, verticalSlab]) => {
        event.remove({ id: id });
        event.shaped(Item.of(id, 3), ["B", "B", "B"], { B: verticalSlab })
            .group("shutters")
            .id(id);
    });

    if (missing.length > 0) {
        console.info(
            `[Louvered Shutters] Replaced ${replacements.length} EveryCompat recipes; no vertical slab found for: ${missing.join(", ")}`
        );
    } else {
        console.info(
            `[Louvered Shutters] Replaced ${replacements.length} EveryCompat louvered shutter recipes`
        );
    }
});
