ServerEvents.recipes((event) => {
    event.custom({
        type: "oritech:atomic_forge",
        ingredients: [
            {
                tag: "forge:ingots/adamant",
            },
            {
                item: "oritech:reinforced_carbon_sheet",
            },
            {
                item: "oritech:reinforced_carbon_sheet",
            },
        ],
        results: [
            {
                count: 1,
                item: "oritech:duratium_ingot",
            },
        ],
        time: 200,
    });
})