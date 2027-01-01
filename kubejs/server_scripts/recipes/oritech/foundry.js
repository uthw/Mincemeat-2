ServerEvents.recipes(event => {
    event.custom({
        type: "oritech:foundry",
        ingredients: [
            {
                tag: "forge:ingots/adamant",
            },
            {
                tag: "forge:ingots/netherite",
            },
        ],
        results: [
            {
                count: 1,
                item: "oritech:duratium_ingot",
            },
        ],
        time: 80,
    });
})