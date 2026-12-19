LootJS.modifiers((event) => {
    event
        .addEntityLootModifier("alexsmobs:void_worm")
        .addWeightedLoot([9, 13], Item.of("enigmaticlegacy:etherium_ore"))
        .addWeightedLoot(
            [1, 1],
            Item.of(
                "apotheosis:gem",
                '{affix_data:{rarity:"apotheosis:epic"},gem:"fallen_gems_affixes:paradox"}',
            ),
        );
});
