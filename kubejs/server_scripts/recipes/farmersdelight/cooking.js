ServerEvents.recipes((event) => {
    event.custom({
        type: "farmersdelight:cooking",
        cookingtime: 40,
        experience: 1.0,
        ingredients: [
            {
                item: "minecraft:wheat",
            },
        ],
        result: {
            item: "farmersdelight:wheat_dough",
        },
    });

    event.custom({
        type: "farmersdelight:cooking",
        cookingtime: 100,
        experience: 3.0,
        ingredients: [
            {
                item: "minecraft:cocoa_beans",
            },
            {
                item: "minecraft:cocoa_beans",
            },
            {
                item: "minecraft:sugar",
            },
            {
                tag: "forge:milk", // for now I am keeping this in but it may be removed if that makes it hard to automate
            },
        ],
        result: {
            item: "neapolitan:chocolate_bar",
            count: 4,
        },
    });

    let tiers = ["copper", "iron", "gold", "emerald", "diamond", "netherite"];

    tiers.forEach((tier) => {
        event.custom({
            type: "farmersdelight:cooking",
            cookingtime: 40,
            experience: 3.0,
            ingredients: [
                {
                    item: `lightmanscurrency:coin_${tier}`,
                },
                {
                    item: `lightmanscurrency:coin_${tier}`,
                },
                {
                    item: `lightmanscurrency:coin_${tier}`,
                },
                {
                    item: `lightmanscurrency:coin_${tier}`,
                },
                {
                    item: "neapolitan:chocolate_bar",
                },
            ],
            result: {
                item: `lightmanscurrency:coin_chocolate_${tier}`,
                count: 4,
            },
        });
    });
});
