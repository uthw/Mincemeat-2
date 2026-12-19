ServerEvents.recipes((event) => {
    let recipes = [
        {
            input: { tag: "minecraft:wool" },
            output: { item: "forbidden_arcanus:cloth" },
        },
        {
            input: { item: "minecraft:prismarine_shard" },
            output: { item: "upgrade_aquatic:prismarine_rod", count: 2 },
        },
    ];

    recipes.forEach((recipe) => {
        event.custom({
            type: "createaddition:rolling",
            input: recipe.input,
            result: recipe.output,
        });
    });
});
