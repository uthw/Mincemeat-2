LootJS.modifiers((event) => {
    event
        .addBlockLootModifier(/alexscaves:sulfur.*/)
        .replaceLoot("alexscaves:sulfur_dust", "eidolon:sulfur");
});
