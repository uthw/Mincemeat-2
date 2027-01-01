ServerEvents.tags("item", (event) => {
    event.remove("forge:crops/onion", "biomeswevegone:oddion_bulb");
    event.remove("forge:vegetables/onion", "biomeswevegone:oddion_bulb");
    event.add("forge:crops/onion", "farmersdelight:onion");

    event.remove("forge:fruits/dragon_fruit", "collectorsreap:pink_dragon_fruit");
    event.remove("forge:fruits/dragonfruit", "collectorsreap:pink_dragon_fruit");
    event.add("forge:fruits/dragon_fruit", "atmospheric:dragon_fruit");
    event.add("forge:fruits/dragonfruit", "atmospheric:dragon_fruit");
});

ServerEvents.recipes((event) => {
    event.replaceInput({}, "biomeswevegone:oddion_bulb", "farmersdelight:onion");
    event.replaceInput({}, "collectorsreap:pink_dragon_fruit", "atmospheric:dragon_fruit");

    event.remove({ id: "collectorsreap:pink_dragon_fruit_crate" });
    event.remove({ id: "collectorsreap:pink_dragon_fruit_from_pink_dragon_fruit_crate" });

    event.remove({ id: "collectorsreap:cutting/dragon_bush" });
    event
        .custom({
            type: "farmersdelight:cutting",
            ingredients: [{ item: "collectorsreap:dragon_bush" }],
            result: [
                { item: "atmospheric:dragon_fruit" },
                { chance: 0.3, item: "minecraft:pink_dye" },
            ],
            tool: { tag: "forge:tools/knives" },
        })
        .id("collectorsreap:cutting/dragon_bush");

    event.remove({ id: "collectorsreap:cutting/pink_dragon_fruit" });
    event
        .custom({
            type: "farmersdelight:cutting",
            ingredients: [{ item: "atmospheric:dragon_fruit" }],
            result: [
                { item: "collectorsreap:dragon_fruit_seeds" },
                { item: "minecraft:pink_dye" },
            ],
            tool: { tag: "forge:tools/knives" },
        })
        .id("collectorsreap:cutting/pink_dragon_fruit");

    event.remove({ id: "collectorsreap:brewing/limbo_brew_from_coffee" });
    event
        .custom({
            type: "farmersrespite:brewing",
            base: { count: 1000, fluid: "farmersrespite:coffee" },
            cookingtime: 1200,
            experience: 0.35,
            ingredients: [
                { item: "atmospheric:dragon_fruit" },
                { item: "atmospheric:dragon_fruit" },
            ],
            result: { count: 1000, fluid: "collectorsreap:limbo_brew" },
        })
        .id("collectorsreap:brewing/limbo_brew_from_coffee");

    event.remove({ id: "botanypots:collectorsreap/crop/pink_dragon_fruit" });
    event
        .custom({
            type: "botanypots:crop",
            seed: { item: "collectorsreap:dragon_fruit_seeds" },
            categories: ["dirt", "farmland"],
            growthTicks: 1200,
            lightLevel: 14,
            display: {
                type: "botanypots:transitional",
                phases: [
                    {
                        block: "collectorsreap:pink_dragon_fruits",
                        properties: { age: 0, ropelogged: false },
                    },
                    {
                        block: "collectorsreap:pink_dragon_fruits",
                        properties: { age: 1, ropelogged: false },
                    },
                    {
                        block: "collectorsreap:pink_dragon_fruits",
                        properties: { age: 2, ropelogged: false },
                    },
                    {
                        block: "collectorsreap:pink_dragon_fruits",
                        properties: { age: 3, ropelogged: false },
                    },
                ],
            },
            drops: [
                { chance: 1.0, output: { item: "atmospheric:dragon_fruit" } },
                { chance: 0.5, output: { item: "atmospheric:dragon_fruit" } },
                { chance: 0.05, output: { item: "collectorsreap:dragon_fruit_seeds" } },
            ],
        })
        .id("botanypots:collectorsreap/crop/pink_dragon_fruit");
});

// Intercept right-click harvests that hardcode item drops in Java instead of using loot tables
BlockEvents.rightClicked("biomeswevegone:oddion_crop", (event) => {
    if (event.level.isClientSide()) return;
    let props = event.block.getProperties();
    let age = String(props.get("age"));
    let hatching = String(props.get("hatching")) === "true";
    let held = event.item;
    let canHarvest = held.hasTag("minecraft:hoes") || (held.isEmpty() && !hatching);

    if (age === "3" && canHarvest) {
        event.block.popItem(Item.of("farmersdelight:onion", 2));
        event.server.runCommandSilent(
            `playsound minecraft:block.sweet_berry_bush.pick_berries block @a ${event.block.x} ${event.block.y} ${event.block.z} 1.0 ${0.8 + Math.random() * 0.4}`
        );
        event.block.set("biomeswevegone:oddion_crop", {
            age: "1",
            timer: "0",
            hatching: "false",
        });
        event.cancel();
    }
});

BlockEvents.rightClicked("collectorsreap:pink_dragon_fruits", (event) => {
    if (event.level.isClientSide()) return;
    let props = event.block.getProperties();
    let age = String(props.get("age"));
    let ropelogged = String(props.get("ropelogged"));

    if (age === "3") {
        let count = 1 + Math.floor(Math.random() * 2);
        event.block.popItem(Item.of("atmospheric:dragon_fruit", count));
        event.server.runCommandSilent(
            `playsound collectorsreap:block.dragon_fruit_bush.pick_dragon_fruit block @a ${event.block.x} ${event.block.y} ${event.block.z} 1.0 ${0.8 + Math.random() * 0.4}`
        );
        event.block.set("collectorsreap:pink_dragon_fruits", {
            age: "0",
            ropelogged: ropelogged,
        });
        event.cancel();
    }
});
