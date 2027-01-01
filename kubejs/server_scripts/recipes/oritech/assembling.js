ServerEvents.recipes((event) => {
    let materials = [
        "iron",
        "gold",
        "copper",
        "netherite",
        "tin",
        "lead",
        "silver",
        "nickel",
        "steel",
        "rose_gold",
        "bronze",
        "electrum",
        "invar",
        "constantan",
        "signalum",
        "lumium",
        "enderium",
        "lapis",
        "diamond",
        "emerald",
        "quartz",
        "ruby",
        "sapphire",
    ];

    materials.forEach((material) => {
        event.custom({
            type: "oritech:assembler",
            ingredients: [
                {
                    tag: `forge:ingots/${material}`,
                },
                {
                    tag: `forge:ingots/${material}`,
                },
                {
                    tag: `forge:ingots/${material}`,
                },
                {
                    tag: `forge:ingots/${material}`,
                },
            ],
            results: [
                {
                    count: 1,
                    item: `thermal:${material}_gear`,
                },
            ],
            time: 60,
        });
    });

    event.custom({
        type: "oritech:assembler",
        ingredients: [
            {
                item: "oritech:processing_unit",
            },
            {
                item: "oritech:fluxite",
            },
            {
                item: "oritech:fluxite",
            },
            {
                tag: "forge:ingots/silver",
            },
        ],
        results: [
            {
                count: 1,
                item: "oritech:flux_gate",
            },
        ],
        time: 144,
    });
});
