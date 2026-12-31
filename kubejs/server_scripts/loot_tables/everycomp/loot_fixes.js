// Overrides missing/broken block loot tables for EveryCompat blocks that do not match the behavior of their original mods.
ServerEvents.highPriorityData((event) => {
    let doorRe = /^everycomp:mcd\/[^/]+\/.+_bamboo_door$/;
    let lcJavaDropRe = /^everycomp:lc\/[^/]+\/(auction_stand|shelf|shelf_2x2)_.+$/;
    let trellisRe = /^everycomp:bd\/[^/]+\/.+_trellis$/;
    let createWindowRe = /^everycomp:c\/[^/]+\/.+_window$/;
    let copyNameRe = /^everycomp:(af\/[^/]+\/.+_drawer|fd\/[^/]+\/.+_cabinet|q\/[^/]+\/.+_(trapped_)?chest)$/;

    let trellisFlowers = [
        { state: "1", item: "minecraft:rose_bush" },
        { state: "2", item: "minecraft:sunflower" },
        { state: "3", item: "minecraft:peony" },
        { state: "4", item: "minecraft:lilac" },
        { state: "5", item: "minecraft:vine" },
        { state: "6", item: "minecraft:weeping_vines" },
        { state: "7", item: "minecraft:twisting_vines" },
        { state: "8", item: "minecraft:glow_lichen" },
    ];

    let counts = {
        doors: 0,
        lc: 0,
        trellises: 0,
        windows: 0,
        copyName: 0,
    };

    let addBlockLoot = (blockId, table) => {
        let path = blockId.substring("everycomp:".length);
        event.addJson(`everycomp:loot_tables/blocks/${path}.json`, table);
    };

    let blocks = Block.getTypeList();
    for (let i = 0; i < blocks.length; i++) {
        let id = blocks[i];
        if (!id.startsWith("everycomp:")) {
            continue;
        }

        // Macaw's Doors mesh doors (bamboo_door): only drop from the lower half
        if (doorRe.test(id)) {
            addBlockLoot(id, {
                type: "minecraft:block",
                pools: [
                    {
                        rolls: 1,
                        entries: [
                            {
                                type: "minecraft:item",
                                name: id,
                                conditions: [
                                    {
                                        condition: "minecraft:block_state_property",
                                        block: id,
                                        properties: {
                                            half: "lower",
                                        },
                                    },
                                ],
                            },
                        ],
                        conditions: [
                            {
                                condition: "minecraft:survives_explosion",
                            },
                        ],
                    },
                ],
            });
            counts.doors++;
            continue;
        }

        // Lightman's Currency auction stands, shelves, and 2x2 shelves already drop themselves in Java code
        if (lcJavaDropRe.test(id)) {
            addBlockLoot(id, {
                type: "minecraft:block",
                pools: [],
            });
            counts.lc++;
            continue;
        }

        // Beautify trellises: drop the trellis plus any attached flower/vine/lichen
        if (trellisRe.test(id)) {
            let flowerEntries = [];
            for (let j = 0; j < trellisFlowers.length; j++) {
                let entry = trellisFlowers[j];
                flowerEntries.push({
                    type: "minecraft:item",
                    name: entry.item,
                    conditions: [
                        {
                            condition: "minecraft:block_state_property",
                            block: id,
                            properties: {
                                flowers: entry.state,
                            },
                        },
                    ],
                });
            }
            addBlockLoot(id, {
                type: "minecraft:block",
                pools: [
                    {
                        rolls: 1,
                        entries: [
                            {
                                type: "minecraft:item",
                                name: id,
                            },
                        ],
                    },
                    {
                        rolls: 1,
                        entries: flowerEntries,
                    },
                ],
            });
            counts.trellises++;
            continue;
        }

        // Create windows: require Silk Touch to drop
        if (createWindowRe.test(id)) {
            addBlockLoot(id, {
                type: "minecraft:block",
                pools: [
                    {
                        rolls: 1,
                        bonus_rolls: 0.0,
                        entries: [
                            {
                                type: "minecraft:item",
                                name: id,
                            },
                        ],
                        conditions: [
                            {
                                condition: "minecraft:match_tool",
                                predicate: {
                                    enchantments: [
                                        {
                                            enchantment: "minecraft:silk_touch",
                                            levels: {
                                                min: 1,
                                            },
                                        },
                                    ],
                                },
                            },
                        ],
                    },
                ],
            });
            counts.windows++;
            continue;
        }

        // Another Furniture drawers, Farmer's Delight cabinets, and Quark chests: preserve custom name
        if (copyNameRe.test(id)) {
            addBlockLoot(id, {
                type: "minecraft:block",
                pools: [
                    {
                        rolls: 1,
                        bonus_rolls: 0.0,
                        entries: [
                            {
                                type: "minecraft:item",
                                name: id,
                                functions: [
                                    {
                                        function: "minecraft:copy_name",
                                        source: "block_entity",
                                    },
                                ],
                            },
                        ],
                        conditions: [
                            {
                                condition: "minecraft:survives_explosion",
                            },
                        ],
                    },
                ],
            });
            counts.copyName++;
        }
    }
});
