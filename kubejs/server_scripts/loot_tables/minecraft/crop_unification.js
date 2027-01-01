LootJS.modifiers((event) => {
    event
        .addLootTableModifier(/.*/)
        .replaceLoot("biomeswevegone:oddion_bulb", "farmersdelight:onion", true)
        .replaceLoot("collectorsreap:pink_dragon_fruit", "atmospheric:dragon_fruit", true);
});
