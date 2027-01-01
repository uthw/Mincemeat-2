ServerEvents.tags("item", (event) => {
    const removeAll = [
        // Remove all items from the tag
        // "curios:artifact_head",
        // "curios:artifact_necklace",
        // "curios:artifact_body",
        // "curios:artifact_bracelet",
        // "curios:artifact_belt",
        // "iceandfire:tempt_hippocampus",
        "celestisynth:celestial_core_bases",
        "darkutils:plate_base"
    ];

    removeAll.forEach((removal) => {
        event.removeAll(removal);
    });

    const add = [
        // Get [0] tag collection and add [1] to it
        // ["farmersdelight:tools/knives", "#forge:tools/knives"],
        ["forge:death_worm_chitins", "iceandfire:deathworm_chitin_yellow"],
        ["forge:death_worm_chitins", "iceandfire:deathworm_chitin_white"],
        ["forge:death_worm_chitins", "iceandfire:deathworm_chitin_red"],
        ["forge:bowls", "ecologics:coconut_husk"],
        ["forge:bowls", "minecraft:bowl"],
        ["create:stone_types/limestone", "quark:limestone"],
        ["create:stone_types/limestone", "alexscaves:limestone"],
        // ["forge:bowls"]
        // ["iceandfire:tempt_hippocampus", "deep_aether:raw_aerglow_fish"],
        // ["iceandfire:tempt_hippocampus", "deep_aether:cooked_aerglow_fish"],
        // ["iceandfire:tempt_hippocampus", "alexscaves:tripodfish"],
        // ["iceandfire:tempt_hippocampus", "alexscaves:cooked_tripodfish"],
        ["curios:head", "l2artifacts:head"],
        ["curios:necklace", "l2artifacts:necklace"],
        ["curios:body", "l2artifacts:body"],
        ["curios:bracelet", "l2artifacts:bracelet"],
        ["curios:belt", "l2artifacts:belt"],
        ["forge:workbench", "biomeswevegone:maple_crafting_table"],
        ["forge:workbench", "biomeswevegone:baobab_crafting_table"],
        ["forge:workbench", "biomeswevegone:blue_enchanted_crafting_table"],
        ["forge:workbench", "biomeswevegone:cika_crafting_table"],
        ["forge:workbench", "biomeswevegone:cypress_crafting_table"],
        ["forge:workbench", "biomeswevegone:ebony_crafting_table"],
        ["forge:workbench", "biomeswevegone:fir_crafting_table"],
        ["forge:workbench", "biomeswevegone:florus_crafting_table"],
        ["forge:workbench", "biomeswevegone:green_enchanted_crafting_table"],
        ["forge:workbench", "biomeswevegone:holly_crafting_table"],
        ["forge:workbench", "biomeswevegone:ironwood_crafting_table"],
        ["forge:workbench", "biomeswevegone:jacaranda_crafting_table"],
        ["forge:workbench", "biomeswevegone:mahogany_crafting_table"],
        ["forge:workbench", "biomeswevegone:palm_crafting_table"],
        ["forge:workbench", "biomeswevegone:pine_crafting_table"],
        ["forge:workbench", "biomeswevegone:rainbow_eucalyptus_crafting_table"],
        ["forge:workbench", "biomeswevegone:redwood_crafting_table"],
        ["forge:workbench", "biomeswevegone:sakura_crafting_table"],
        ["forge:workbench", "biomeswevegone:skyris_crafting_table"],
        ["forge:workbench", "biomeswevegone:white_mangrove_crafting_table"],
        ["forge:workbench", "biomeswevegone:willow_crafting_table"],
        ["forge:workbench", "biomeswevegone:witch_hazel_crafting_table"],
        ["forge:workbench", "biomeswevegone:zelkova_crafting_table"],
        ["forge:workbench", "biomeswevegone:aspen_crafting_table"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_aspen_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_maple_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_baobab_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_blue_enchanted_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_cika_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_cypress_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_ebony_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_fir_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_florus_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_green_enchanted_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_holly_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_ironwood_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_jacaranda_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_mahogany_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_palm_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_pine_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_rainbow_eucalyptus_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_redwood_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_sakura_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_skyris_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_white_mangrove_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_willow_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_witch_hazel_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_zelkova_log"],
        ["create:modded_stripped_logs", "biomeswevegone:stripped_aspen_log"],
        ["create:modded_stripped_logs", "caverns_and_chasms:stripped_azalea_log"],
        ["forge:stripped_logs", "aether:stripped_skyroot_log"],
        ["forge:stripped_logs", "autumnity:stripped_maple_log"],
        ["forge:stripped_logs", "blue_skies:stripped_comet_log"],
        ["forge:stripped_logs", "botania:glimmering_stripped_dreamwood_log"],
        ["forge:stripped_logs", "botania:glimmering_stripped_livingwood_log"],
        ["forge:stripped_logs", "caverns_and_chasms:stripped_azalea_log"],
        ["forge:stripped_logs", "collectorsreap:stripped_lucuma_log"],
        ["forge:stripped_logs", "deep_aether:stripped_conberry_log"],
        ["forge:stripped_logs", "deep_aether:stripped_cruderoot_log"],
        ["forge:stripped_logs", "deep_aether:stripped_roseroot_log"],
        ["forge:stripped_logs", "deep_aether:stripped_sunroot_log"],
        ["forge:stripped_logs", "deep_aether:stripped_yagroot_log"],
        ["forge:stripped_logs", "eidolon:stripped_illwood_log"],
        ["forge:stripped_logs", "endergetic:stripped_poise_stem"],
        ["forge:stripped_logs", "environmental:stripped_pine_log"],
        ["forge:stripped_logs", "environmental:stripped_plum_log"],
        ["forge:stripped_logs", "forbidden_arcanus:stripped_aurum_log"],
        ["forge:stripped_logs", "hexcasting:stripped_edified_log"],
        ["forge:stripped_logs", "hexerei:stripped_mahogany_log"],
        ["forge:stripped_logs", "hexerei:stripped_willow_log"],
        ["forge:stripped_logs", "hexerei:stripped_witch_hazel_log"],
        ["forge:stripped_logs", "outer_end:azure_stripped_stem"],
        ["forge:stripped_logs", "thermal:stripped_rubberwood_log"],
        ["forge:stripped_logs", "undergarden:stripped_grongle_log"],
        ["forge:stripped_logs", "undergarden:stripped_smogstem_log"],
        ["forge:stripped_logs", "undergarden:stripped_wigglewood_log"],
        ["forge:stripped_logs", "upgrade_aquatic:stripped_driftwood_log"],
        ["forge:stripped_logs", "upgrade_aquatic:stripped_river_log"],
        ["celestisynth:celestial_core_bases", "aquamirae:ship_graveyard_echo"],
        ["celestisynth:celestial_core_bases", "mowziesmobs:naga_fang"],
        ["celestisynth:celestial_core_bases", "#iceandfire:dragon_bloods"],
        ["iceandfire:troll_leather", "iceandfire:troll_leather_forest"],
        ["iceandfire:troll_leather", "iceandfire:troll_leather_frost"],
        ["iceandfire:troll_leather", "iceandfire:troll_leather_mountain"],
        ["rarcompat:mimificable", "ramcompat:frost_robe"],
        ["rarcompat:mimificable", "ramcompat:stink_gland"],
        ["rarcompat:mimificable", "ramcompat:tendon_lump"],
        ["forge:workbench", "vct:hexerei_witch_hazel_crafting_table"],
        ["darkutils:plate_base", "darkutils:blank_plate"],
        ["darkutils:plate_base", "architects_palette:warpstone"],
        ["curios:ring", "curios:rings"],
        ["curios:brooch", "curios:bundle"],
        ["curios:charm", "curios:talisman"],
        ["forge:sand", "yungscavebiomes:ancient_sand"]
    ];

    add.forEach((addition) => {
        event.add(addition[0], addition[1]);
    });

    event.removeAllTagsFrom("immersiveengineering:raw_uranium");
    event.removeAllTagsFrom("mekanism:raw_uranium");
    
    event.removeAllTagsFrom("artifacts:umbrella")
    event.removeAllTagsFrom("relics:infinity_ham");

    // This creates a tag with all fishes other than Starcatcher fishes
    let baseFishes = event
        .get("minecraft:fishes")
        .getObjectIds()
        .map((id) => String(id));

    let starcatcherFishes = event
        .get("starcatcher:starcaught_fishable")
        .getObjectIds()
        .map((id) => String(id));

    // ES5 moment
    let finalFishes = baseFishes.filter((fish) => !starcatcherFishes.some((f) => f === fish));

    event.add("mincemeat:loot_fishes", finalFishes);
});
