// Turn cofh_core:honey and brewinandchewin:honey into create:honey

ServerEvents.tags("fluid", (event) => {
    // Allow any pre-existing brewinandchewin honey in old worlds to work in #forge:honey recipes
    event.add("forge:honey", [
        "brewinandchewin:honey",
        "brewinandchewin:flowing_honey",
    ]);
});

ServerEvents.recipes((event) => {
    // Remove duplicate Brewin' And Chewin Create compat recipes and all recipes
    // hardcoded to brewinandchewin:honey or cofh_core:honey
    let toRemove = [
        "brewinandchewin:emptying/create/honey_bottle",
        "brewinandchewin:filling/create/honey_bottle",
        "brewinandchewin:fermenting/mead_from_honey",
        "brewinandchewin:fermenting/pickled_pickles",
        "brewinandchewin:pouring/honey_bottle",
        "thermal:machines/centrifuge/centrifuge_honey_bottle",
        "thermal:machines/centrifuge/centrifuge_honeycomb",
        "thermal:machines/crucible/crucible_honey_block_to_honey",
        "thermal:machines/chiller/chiller_honey_to_honey_block",
    ];
    toRemove.forEach((id) => event.remove({ id: id }));

    // Brewin' And Chewin (fermenting & keg_pouring only accept exact fluid IDs, not tags)
    event
        .custom({
            type: "brewinandchewin:fermenting",
            basefluid: {
                count: 1000,
                fluid: "create:honey",
            },
            experience: 1.0,
            fermentingtime: 9600,
            ingredients: [
                { item: "minecraft:wheat" },
                { item: "minecraft:wheat_seeds" },
                { item: "minecraft:sweet_berries" },
            ],
            recipe_book_tab: "drinks",
            result: {
                count: 1000,
                fluid: "brewinandchewin:mead",
            },
            temperature: 3,
        })
        .id("brewinandchewin:fermenting/mead_from_honey");

    event
        .custom({
            type: "brewinandchewin:fermenting",
            basefluid: {
                count: 250,
                fluid: "create:honey",
            },
            experience: 1.0,
            fermentingtime: 9600,
            ingredients: [
                { item: "minecraft:sea_pickle" },
                { item: "minecraft:sea_pickle" },
                { item: "minecraft:glow_berries" },
            ],
            recipe_book_tab: "meals",
            result: {
                count: 2,
                item: "brewinandchewin:pickled_pickles",
            },
            temperature: 2,
        })
        .id("brewinandchewin:fermenting/pickled_pickles");

    event
        .custom({
            type: "brewinandchewin:keg_pouring",
            amount: 250,
            filling: true,
            fluid: "create:honey",
            output: {
                item: "minecraft:honey_bottle",
            },
            strict: false,
        })
        .id("brewinandchewin:pouring/honey_bottle");

    // Thermal Expansion (redirect outputs to create:honey, chiller accepts any #forge:honey)
    event
        .custom({
            type: "thermal:centrifuge",
            ingredient: {
                item: "minecraft:honey_bottle",
            },
            result: [
                { item: "minecraft:glass_bottle" },
                { fluid: "create:honey", amount: 250 },
            ],
            energy: 400,
        })
        .id("thermal:machines/centrifuge/centrifuge_honey_bottle");

    event
        .custom({
            type: "thermal:centrifuge",
            ingredient: {
                item: "minecraft:honeycomb",
            },
            result: [{ fluid: "create:honey", amount: 100 }],
            experience: 0.15,
        })
        .id("thermal:machines/centrifuge/centrifuge_honeycomb");

    event
        .custom({
            type: "thermal:crucible",
            ingredient: {
                item: "minecraft:honey_block",
            },
            result: [{ fluid: "create:honey", amount: 1000 }],
            energy: 2000,
        })
        .id("thermal:machines/crucible/crucible_honey_block_to_honey");

    event
        .custom({
            type: "thermal:chiller",
            ingredient: {
                fluid_tag: "forge:honey",
                amount: 1000,
            },
            result: [{ item: "minecraft:honey_block" }],
            energy: 2000,
        })
        .id("thermal:machines/chiller/chiller_honey_to_honey_block");
});
