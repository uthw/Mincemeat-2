ServerEvents.recipes((event) => {
    let recipes = [
        {
            output: "architects_palette:exposed_copper_nub",
            input: "minecraft:exposed_copper",
        },
        {
            output: "architects_palette:weathered_copper_nub",
            input: "minecraft:weathered_copper",
        },
        {
            output: "architects_palette:oxidized_copper_nub",
            input: "minecraft:oxidized_copper",
        },
        {
            output: "architects_palette:osseous_skull",
            input: "netherexp:stacked_bones",
        },
        {
            output: "2x quark:polished_calcite_vertical_slab",
            input: "caverns_and_chasms:polished_calcite",
        },
        {
            output: "2x quark:polished_dripstone_vertical_slab",
            input: "caverns_and_chasms:polished_dripstone",
        },
        {
            output: "2x quark:polished_tuff_vertical_slab",
            input: "caverns_and_chasms:polished_tuff",
        },
    ];

    recipes.forEach((recipe) => {
        event.stonecutting(recipe.output, recipe.input);
    });
});
