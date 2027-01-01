ServerEvents.recipes((event) => {
    event
        .custom({
            type: "oritech:centrifuge",
            ingredients: [
                {
                    tag: "forge:clumps/nickel",
                },
            ],
            results: [
                {
                    count: 1,
                    item: "oritech:nickel_gem",
                },
                {
                    count: 2,
                    item: "oritech:small_gold_dust",
                },
            ],
            time: 100,
        })
        .id("oritech:centrifuge/clump/nickel");
});
