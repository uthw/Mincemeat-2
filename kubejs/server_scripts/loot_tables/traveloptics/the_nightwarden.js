LootJS.modifiers((event) => {
    event
        .addEntityLootModifier("traveloptics:the_nightwarden")
        .addWeightedLoot([10, 14], Item.of("enigmaticlegacy:etherium_ore"))
        .addWeightedLoot(
            [1, 1],
            Item.of(
                "apotheosis:gem",
                '{affix_data:{rarity:"apotheosis:epic"},gem:"fallen_gems_affixes:void_hunter"}',
            ),
        );
});
