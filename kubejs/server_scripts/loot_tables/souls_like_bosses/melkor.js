LootJS.modifiers((event) => {
    event
        .addEntityLootModifier("souls_like_bosses:melkor")
        .addWeightedLoot(
            [1, 1],
            [
                Item.of(
                    "apotheosis:gem",
                    '{affix_data:{rarity:"apotheosis:epic"},gem:"fallen_gems_affixes:hemophage_core"}',
                ),
            ],
        );
});
