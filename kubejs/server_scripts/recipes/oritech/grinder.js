ServerEvents.recipes((event) => {
    event
        .custom({
            type: "oritech:grinder",
            ingredients: [
                {
                    tag: "forge:ores/nickel",
                },
            ],
            results: [
                {
                    count: 2,
                    item: "oritech:raw_nickel",
                },
                {
                    count: 1,
                    item: "oritech:small_gold_clump",
                },
            ],
            time: 40,
        })
        .id("oritech:grinder/ore/nickel");

    event
        .custom({
            type: "oritech:grinder",
            ingredients: [
                {
                    tag: "forge:raw_materials/nickel",
                },
            ],
            results: [
                {
                    count: 1,
                    item: "oritech:nickel_clump",
                },
                {
                    count: 3,
                    item: "oritech:small_nickel_clump",
                },
                {
                    count: 2,
                    item: "oritech:small_gold_clump",
                },
            ],
            time: 40,
        })
        .id("oritech:grinder/raw/nickel");
});
