LootJS.modifiers((event) => {
    event
        .addEntityLootModifier("fdbosses:malkuth")
        .addWeightedLoot(
            [1, 1],
            Item.of(
                "apotheosis:gem",
                '{affix_data:{rarity:"apotheosis:epic"},gem:"fallen_gems_affixes:ragnarok"}',
            ),
        );
});
