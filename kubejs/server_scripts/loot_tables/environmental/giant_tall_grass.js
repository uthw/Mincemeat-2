LootJS.modifiers((event) => {
    event
        .addBlockLootModifier("environmental:giant_tall_grass")
        .randomChance(0.2)
        .addWeightedLoot([1, 1], Item.of("immersiveengineering:seed").withChance(100));
});
