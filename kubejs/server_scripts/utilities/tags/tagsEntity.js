const bossesAndMinions = [
    "blue_skies:artificial_golem",
    "iceandfire:fire_dragon",
    "iceandfire:fire_dragon",
    "iceandfire:ice_dragon",
    "iceandfire:lightning_dragon",
    "iceandfire:hydra",
    "alexsmobs:void_worm",
    "undergarden:forgotten_guardian",
    "cataclysm:ignis",
    "cataclysm:ender_golem",
    "cataclysm:ender_guardian",
    "cataclysm:netherite_monstrosity",

    "blue_skies:summoner",
    "blue_skies:alchemist",
    "blue_skies:starlit_crusher",
    "blue_skies:arachnarch",
    "botania:pink_wither",
    "botania:doppleganger",
    "meetyourfight:bellringer",
    "meetyourfight:dame_fortuna",
    "meetyourfight:swampjaw",
    "meetyourfight:bellringer",
    "meetyourfight:rosalyne",
    "meetyourfight:rose_spirit",
    "mowziesmobs:ferrous_wroughtnaut",
    "mowziesmobs:umvuthi",
    "mowziesmobs:frostmaw",
    "ars_nouveau:wilden_boss",
    "aquamirae:maze_mother",
    "aquamirae:captain_cornelia",

    "lost_aether_content:aerwhale_king",
    "aether:valkyrie_queen",
    "aether:sun_spirit",
    "aether:slider",
    "deep_aether:eye_of_the_storm",

    "minecells:concierge",
    "minecells:conjunctivius",
    "minecells:sewers_tentacle",

    "mowziesmobs:umvuthana_crane",
    "mowziesmobs:umvuthana_raptor",

    "bosses_of_mass_destruction:lich",
    "bosses_of_mass_destruction:obsidilith",
    "bosses_of_mass_destruction:void_blossom",
    "bosses_of_mass_destruction:gauntlet",

    "alexscaves:forsaken",
    "alexscaves:tremorzilla",
    "alexscaves:tremorsaurus",
    "alexscaves:hullbreaker",

    "graveyard:lich",
    "graveyard:ghoul",

    "cataclysm:the_prowler",
    "cataclysm:the_harbinger",
    "cataclysm:ancient_remnant",
    "cataclysm:the_leviathan",
    "cataclysm:kobolediator",
    "cataclysm:wadjet",
    "cataclysm:maledictus",
    "cataclysm:aptrgangr",

    "irons_spellbooks:dead_king",
    "irons_spellbooks:dead_king_corpse",
    "irons_spellbooks:citadel_keeper",
    "irons_spellbooks:fire_boss",

    "conjurer_illager:conjurer",

    "galosphere:berserker",
    "galosphere:preserved",

    "cataclysm:scylla",
    "cataclysm:clawdian",

    "traveloptics:the_nightwarden",

    "dungeonnowloading:fairkeeper_ouros",
    "dungeonnowloading:fairkeeper_boros",

    "fdbosses:chesed",
    "fdbosses:malkuth",
    "fdbosses:geburah",

    "block_factorys_bosses:infernal_dragon",
    "block_factorys_bosses:kraken",
    "block_factorys_bosses:sandworm",
    "block_factorys_bosses:underworld_knight",
    "block_factorys_bosses:yeti",

    "souls_like_bosses:nightlord",
    "souls_like_bosses:melkor",
    "souls_like_bosses:abyss_watcher",
    "souls_like_bosses:soul_of_cinder",
    "souls_like_bosses:lothric",

    "traveloptics:zaevorath",
];

ServerEvents.tags("entity_type", (event) => {
    // Cachalot whale has more prey
    event.add("alexsmobs:cachalot_whale_targets", "cataclysm:deepling");
    event.add("alexsmobs:cachalot_whale_targets", "cataclysm:deepling_brute");
    event.add("alexsmobs:cachalot_whale_targets", "cataclysm:deepling_angler");
    event.add("alexsmobs:cachalot_whale_targets", "cataclysm:deepling_priest");
    event.add("alexsmobs:cachalot_whale_targets", "cataclysm:deepling_warlock");
    event.add("alexsmobs:cachalot_whale_targets", "cataclysm:lionfish");
    // event.add("alexsmobs:cachalot_whale_targets", "biomeswevegone:man_o_war");
    event.add("alexsmobs:cachalot_whale_targets", "creeperoverhaul:ocean_creeper");

    event.add("alexsmobs:orca_targets", "cataclysm:deepling");
    // event.add("alexsmobs:orca_targets", "cataclysm:deepling_brute");
    event.add("alexsmobs:orca_targets", "cataclysm:deepling_angler");
    event.add("alexsmobs:orca_targets", "cataclysm:deepling_priest");
    event.add("alexsmobs:orca_targets", "cataclysm:deepling_warlock");
    event.add("alexsmobs:orca_targets", "cataclysm:lionfish");
    event.add("alexsmobs:orca_targets", "creeperoverhaul:ocean_creeper");

    event.add("champions:is_ender", "endermanoverhaul:badlands_enderman");
    event.add("champions:is_ender", "endermanoverhaul:cave_enderman");
    event.add("champions:is_ender", "endermanoverhaul:coral_enderman");
    event.add("champions:is_ender", "endermanoverhaul:crimson_forest_enderman");
    event.add("champions:is_ender", "endermanoverhaul:desert_enderman");
    event.add("champions:is_ender", "endermanoverhaul:end_enderman");
    event.add("champions:is_ender", "endermanoverhaul:end_islands_enderman");
    event.add("champions:is_ender", "endermanoverhaul:dark_oak_enderman");
    event.add("champions:is_ender", "endermanoverhaul:flower_fields_enderman");
    event.add("champions:is_ender", "endermanoverhaul:ice_spikes_enderman");
    event.add("champions:is_ender", "endermanoverhaul:mushroom_fields_enderman");
    event.add("champions:is_ender", "endermanoverhaul:nether_wastes_enderman");
    event.add("champions:is_ender", "endermanoverhaul:savanna_enderman");
    event.add("champions:is_ender", "endermanoverhaul:snowy_enderman");
    event.add("champions:is_ender", "endermanoverhaul:soulsand_valley_enderman");
    event.add("champions:is_ender", "endermanoverhaul:swamp_enderman");
    event.add("champions:is_ender", "endermanoverhaul:warped_forest_enderman");
    event.add("champions:is_ender", "endermanoverhaul:windswept_hills_enderman");
    event.add("champions:is_ender", "cataclysm:ender_golem");
    event.add("champions:is_ender", "cataclysm:endermaptera");
    event.add("champions:is_ender", "cataclysm:ender_guardian");

    bossesAndMinions.forEach((boss) => {
        event.add("mincemeat:heal_on_player_death", boss);
    });

    event.add("respawninganimals:persistent_animals", "quark:toretoise");

    event.add("forge:endermen", "traveloptics:the_nightwarden"); // don't know if it'll work but i'm trying to make endermen not aggro onto the nightwarden

    // Cross-mod Overworld mob interactions

    const passiveLandPrey = [
        "environmental:deer",
        "environmental:reindeer",
        "environmental:tapir",
        "environmental:duck",
        "environmental:slabfish",
        "ecologics:squirrel",
        "ecologics:penguin",
    ];

    const neutralMediumPrey = ["autumnity:turkey", "neapolitan:chimpanzee"];

    const smallLandPrey = [
        "environmental:duck",
        "ecologics:squirrel",
        "caverns_and_chasms:rat",
        "alexscaves:trilocaris",
    ];

    const smallAndMediumFish = [
        "environmental:koi",
        "atmospheric:tetra",
        "caverns_and_chasms:cavefish",
        "upgrade_aquatic:pike",
        "upgrade_aquatic:perch",
        "collectorsreap:platinum_bass",
        "aquaculture:atlantic_cod",
        "aquaculture:atlantic_herring",
        "aquaculture:blackfish",
        "aquaculture:bluegill",
        "aquaculture:boulti",
        "aquaculture:brown_trout",
        "aquaculture:carp",
        "aquaculture:catfish",
        "aquaculture:minnow",
        "aquaculture:perch",
        "aquaculture:pink_salmon",
        "aquaculture:piranha",
        "aquaculture:pollock",
        "aquaculture:rainbow_trout",
        "aquaculture:red_grouper",
        "aquaculture:smallmouth_bass",
        "aquaculture:synodontis",
        "alexscaves:lanternfish",
        "alexscaves:sweetish_fish",
        "alexscaves:radgill",
    ];

    const allOverworldFishAndAquaticPrey = smallAndMediumFish.concat([
        "upgrade_aquatic:lionfish",
        "upgrade_aquatic:nautilus",
        "collectorsreap:tiger_prawn",
        "aquaculture:arapaima",
        "aquaculture:atlantic_halibut",
        "aquaculture:bayad",
        "aquaculture:capitaine",
        "aquaculture:gar",
        "aquaculture:jellyfish",
        "aquaculture:muskellunge",
        "aquaculture:pacific_halibut",
        "aquaculture:tambaqui",
        "aquaculture:tuna",
        "aquaculture:brown_shrooma",
        "aquaculture:red_shrooma",
        "aquamirae:anglerfish",
        "alexscaves:tripodfish",
        "alexscaves:sea_pig",
        "alexscaves:gossamer_worm",
    ]);

    const aquacultureTurtles = [
        "aquaculture:arrau_turtle",
        "aquaculture:box_turtle",
        "aquaculture:starshell_turtle",
    ];

    const overworldInsects = [
        "atmospheric:cochineal",
        "alexscaves:gammaroach",
        "alexscaves:gloomoth",
        "autumnity:snail",
        "opposing_force:slug",
    ];

    // Alex's Mobs: land prey & predator fear
    // Feeds tiger_targets, anaconda_targets, crocodile_targets, komodo_dragon_targets, froststalker_targets
    passiveLandPrey.forEach((m) => event.add("alexsmobs:passive_land_animals", m));

    neutralMediumPrey.forEach((m) => {
        event.add("alexsmobs:tiger_targets", m);
        event.add("alexsmobs:anaconda_targets", m);
        event.add("alexsmobs:crocodile_targets", m);
        event.add("alexsmobs:komodo_dragon_targets", m);
    });

    ["environmental:deer", "environmental:reindeer", "ecologics:penguin"].forEach((m) =>
        event.add("alexsmobs:snow_leopard_targets", m),
    );

    [
        "environmental:duck",
        "environmental:koi",
        "atmospheric:tetra",
        "ecologics:squirrel",
        "caverns_and_chasms:rat",
        "caverns_and_chasms:cavefish",
        "aquaculture:catfish",
        "aquaculture:brown_trout",
        "aquaculture:carp",
        "upgrade_aquatic:perch",
        "upgrade_aquatic:pike",
    ].forEach((m) => {
        event.add("alexsmobs:bald_eagle_targets", m);
        event.add("alexsmobs:caiman_targets", m);
    });

    [
        "alexsmobs:tiger",
        "alexsmobs:snow_leopard",
        "alexsmobs:crocodile",
        "alexsmobs:anaconda",
        "alexsmobs:komodo_dragon",
        "alexscaves:tremorsaurus",
        "alexscaves:vallumraptor",
    ].forEach((m) => event.add("alexsmobs:skunk_fears", m));

    // Environmental: deer flee Overworld predators
    [
        "alexsmobs:tiger",
        "alexsmobs:snow_leopard",
        "alexsmobs:grizzly_bear",
        "alexsmobs:maned_wolf",
        "alexsmobs:anaconda",
        "alexsmobs:crocodile",
        "alexsmobs:komodo_dragon",
        "alexsmobs:bald_eagle",
        "alexscaves:tremorsaurus",
        "alexscaves:vallumraptor",
        "iceandfire:fire_dragon",
        "iceandfire:ice_dragon",
        "iceandfire:lightning_dragon",
        "ars_nouveau:wilden_hunter",
    ].forEach((m) => event.add("environmental:scares_deer", m));

    // Alex's Mobs Interaction: prey tiers, insects & fish
    smallLandPrey.forEach((m) => event.add("alexsmobsinteraction:weak_prey", m));

    [
        "environmental:deer",
        "environmental:reindeer",
        "environmental:tapir",
        "ecologics:penguin",
        "buzzier_bees:moobloom",
    ]
        .concat(neutralMediumPrey)
        .forEach((m) => event.add("alexsmobsinteraction:significant_prey", m));

    overworldInsects.forEach((m) => event.add("alexsmobsinteraction:insects", m));
    allOverworldFishAndAquaticPrey.forEach((m) => event.add("alexsmobsinteraction:kill_fishes", m));

    // Bugs, frogs, chameleons & vespers
    [
        "alexsmobs:cockroach",
        "atmospheric:cochineal",
        "alexscaves:gammaroach",
        "alexscaves:gloomoth",
    ].forEach((m) => event.add("minecraft:frog_food", m));

    [
        "alexsmobs:fly",
        "alexsmobs:cockroach",
        "atmospheric:cochineal",
        "alexscaves:gloomoth",
    ].forEach((m) => event.add("cold_sweat:chameleon_eats", m));

    [
        "alexsmobs:fly",
        "atmospheric:cochineal",
        "alexscaves:gammaroach",
        "alexscaves:gloomoth",
        "neapolitan:plantain_spider",
        "opposing_force:hanging_spider",
    ].forEach((m) => event.add("alexscavesexemplified:vesper_hunt", m));

    // Ocean predators, penguins, axolotls & acid fish
    [
        "ecologics:penguin",
        "upgrade_aquatic:lionfish",
        "aquamirae:anglerfish",
        "aquamirae:spinefish",
        "aquamirae:maw",
        "alexscaves:hullbreaker",
        "alexscaves:deep_one",
        "iceandfire:siren",
        "iceandfire:hippocampus",
    ]
        .concat(aquacultureTurtles)
        .forEach((m) => {
            event.add("alexsmobs:orca_targets", m);
            event.add("alexsmobs:cachalot_whale_targets", m);
        });

    [
        "aquamirae:maw",
        "aquamirae:anglerfish",
        "alexscaves:hullbreaker",
        "iceandfire:sea_serpent",
    ].forEach((m) => event.add("alexsmobs:mimic_octopus_fears", m));

    [
        "environmental:koi",
        "atmospheric:tetra",
        "upgrade_aquatic:perch",
        "upgrade_aquatic:pike",
        "caverns_and_chasms:cavefish",
        "collectorsreap:platinum_bass",
        "aquaculture:atlantic_herring",
        "aquaculture:minnow",
        "aquaculture:bluegill",
        "aquaculture:perch",
        "aquaculture:pink_salmon",
        "aquaculture:rainbow_trout",
    ].forEach((m) => event.add("ecologics:penguin_hunt_targets", m));

    [
        "environmental:koi",
        "atmospheric:tetra",
        "caverns_and_chasms:cavefish",
        "collectorsreap:platinum_bass",
        "aquaculture:minnow",
        "aquaculture:bluegill",
        "aquaculture:perch",
        "aquaculture:pink_salmon",
        "alexscaves:lanternfish",
        "alexscaves:sweetish_fish",
        "alexscaves:radgill",
    ].forEach((m) => event.add("minecraft:axolotl_hunt_targets", m));

    allOverworldFishAndAquaticPrey.concat(aquacultureTurtles).forEach((m) => {
        event.add("cataclysm:leviathan_target", m);
        event.add("cataclysm:baby_leviathan_target", m);
        event.add("iceandfire:ice_dragon_targets", m);
    });

    allOverworldFishAndAquaticPrey.forEach((m) =>
        event.add("alexscavesexemplified:acid_to_fish", m),
    );

    // Dragons & dinosaurs
    passiveLandPrey.forEach((m) => {
        event.add("alexscaves:vallumraptor_targets", m);
        event.add("iceandfire:dragon_targets", m);
        event.add("iceandfire:fear_dragons", m);
    });
    neutralMediumPrey.forEach((m) => event.add("iceandfire:dragon_targets", m));
    event.add("iceandfire:chickens", "environmental:duck");

    // Fix Cataclysm typo: data/iceandfire/tags/entity_types/blinded.json.json
    ["cataclysm:the_harbinger", "cataclysm:the_leviathan", "cataclysm:ancient_remnant"].forEach(
        (m) => event.add("iceandfire:blinded", m),
    );

    // Overworld undead, villagers/guards & golems
    [
        "graveyard:revenant",
        "graveyard:ghoul",
        "graveyard:wraith",
        "windswept:chilled",
        "iceandfire:ghost",
        "iceandfire:dread_scuttler",
        "irons_spellbooks:catacombs_zombie",
        "irons_spellbooks:necromancer",
        "cataclysm:draugr",
        "cataclysm:drowned_host",
        "galosphere:preserved",
        "eidolon:wraith",
        "eidolon:zombie_brute",
    ].forEach((m) => event.add("alexsmobs:sunbird_scorch_targets", m));

    [
        "windswept:chilled",
        "graveyard:ghoul",
        "graveyard:revenant",
        "irons_spellbooks:catacombs_zombie",
        "cataclysm:draugr",
        "cataclysm:drowned_host",
        "eidolon:wraith",
        "eidolon:zombie_brute",
    ].forEach((m) => event.add("alexsmobs:fly_hurt_targets", m));

    event.add("alexsmobs:villagers", "guardvillagers:guard");
    event.add("iceandfire:villagers", "guardvillagers:guard");
    event.add("forge:villagers", "guardvillagers:guard");

    [
        "minecraft:wandering_trader",
        "caverns_and_chasms:copper_golem",
        "caverns_and_chasms:oxidized_copper_golem",
        "environmental:pinecone_golem",
        "biomeswevegone:pumpkin_warden",
    ].forEach((m) => event.add("irons_spellbooks:village_allies", m));

    [
        "guardvillagers:guard",
        "caverns_and_chasms:copper_golem",
        "caverns_and_chasms:oxidized_copper_golem",
        "environmental:pinecone_golem",
    ].forEach((m) => {
        event.add("alexscavesexemplified:licowitch_hate", m);
        event.add("opposing_force:hanging_spider_targets", m);
    });
    event.add("opposing_force:hanging_spider_targets", "ars_nouveau:amethyst_golem");

    [
        "savage_and_ravage:executioner",
        "savage_and_ravage:griefer",
        "savage_and_ravage:iceologer",
        "savage_and_ravage:trickster",
        "graveyard:corrupted_pillager",
        "graveyard:corrupted_vindicator",
        "graveyard:ghoul",
        "graveyard:revenant",
        "windswept:chilled",
        "cataclysm:draugr",
        "irons_spellbooks:catacombs_zombie",
        "eidolon:wraith",
        "eidolon:zombie_brute",
    ].forEach((m) => event.add("biomeswevegone:attacks_pumpkin_warden", m));

    [
        "minecraft:husk",
        "windswept:chilled",
        "graveyard:ghoul",
        "graveyard:revenant",
        "irons_spellbooks:catacombs_zombie",
        "eidolon:wraith",
        "eidolon:zombie_brute",
    ].forEach((m) => event.add("buzzier_bees:moobloom_hostiles", m));

    // Misc Overworld interactions
    ["irons_spellbooks:spectral_steed", "ars_nouveau:summon_horse"].forEach((m) =>
        event.add("environmental:zebroids_dont_kick", m),
    );

    [
        "alexscaves:nuclear_bomb",
        "opposing_force:fire_bomb",
        "opposing_force:kinetic_bomb",
        "opposing_force:lightning_bomb",
        "opposing_force:whizz_bomb",
    ].forEach((m) => event.add("neapolitan:scares_chimpanzees", m));

    [
        "alexsmobs:hummingbird",
        "alexsmobs:crow",
        "alexsmobs:blue_jay",
        "alexsmobs:toucan",
        "alexsmobs:seagull",
        "alexsmobs:bald_eagle",
        "alexsmobs:potoo",
        "alexsmobs:fly",
        "alexsmobs:sugar_glider",
        "hexerei:crow",
        "hexerei:owl",
        "iceandfire:pixie",
        "environmental:duck",
        "ars_nouveau:starbuncle",
        "ars_nouveau:whirlisprig",
    ].forEach((m) => event.add("caverns_and_chasms:rats_cannot_attach_extra_types", m));

    // Domestication Innovation: infamy target attraction (Overworld hostiles)
    [
        "#creeperoverhaul:creepers",
        "graveyard:acolyte",
        "graveyard:corrupted_pillager",
        "graveyard:corrupted_vindicator",
        "graveyard:ghoul",
        "graveyard:nightmare",
        "graveyard:reaper",
        "graveyard:revenant",
        "graveyard:skeleton_creeper",
        "graveyard:wraith",
        "windswept:chilled",
        "galosphere:berserker",
        "galosphere:preserved",
        "aquamirae:anglerfish",
        "aquamirae:eel",
        "aquamirae:maw",
        "aquamirae:tortured_soul",
        "savage_and_ravage:creepie",
        "irons_spellbooks:catacombs_zombie",
        "irons_spellbooks:necromancer",
        "irons_spellbooks:cryomancer",
        "irons_spellbooks:pyromancer",
        "irons_spellbooks:archevoker",
        "irons_spellbooks:ice_spider",
        "cataclysm:draugr",
        "cataclysm:elite_draugr",
        "cataclysm:royal_draugr",
        "cataclysm:drowned_host",
        "cataclysm:deepling",
        "cataclysm:deepling_angler",
        "cataclysm:deepling_brute",
        "cataclysm:deepling_priest",
        "cataclysm:deepling_warlock",
        "cataclysm:lionfish",
        "cataclysm:koboleton",
        "alexscaves:deep_one",
        "alexscaves:deep_one_knight",
        "alexscaves:deep_one_mage",
        "alexscaves:corrodent",
        "alexscaves:underzealot",
        "alexscaves:vesper",
        "alexscaves:watcher",
        "alexscaves:vallumraptor",
        "alexscaves:brainiac",
        "alexscaves:nucleeper",
        "alexscaves:boundroid",
        "alexscaves:magnetron",
        "alexscaves:teletor",
        "alexscaves:notor",
        "alexscaves:gumbeeper",
        "alexscaves:caniac",
        "alexscaves:licowitch",
        "iceandfire:dread_beast",
        "iceandfire:dread_ghoul",
        "iceandfire:dread_knight",
        "iceandfire:dread_lich",
        "iceandfire:dread_scuttler",
        "iceandfire:dread_thrall",
        "iceandfire:ghost",
        "iceandfire:troll",
        "iceandfire:stymphalian_bird",
        "mowziesmobs:foliaath",
        "mowziesmobs:naga",
        "mowziesmobs:umvuthana",
        "mowziesmobs:umvuthana_raptor",
        "mowziesmobs:umvuthana_crane",
        "opposing_force:dicer",
        "opposing_force:frowzy",
        "opposing_force:guzzler",
        "opposing_force:hanging_spider",
        "opposing_force:rambler",
        "opposing_force:terror",
        "opposing_force:trembler",
        "opposing_force:umber_spider",
        "opposing_force:volt",
        "opposing_force:whizz",
        "endermanoverhaul:badlands_enderman",
        "endermanoverhaul:cave_enderman",
        "endermanoverhaul:dark_oak_enderman",
        "endermanoverhaul:desert_enderman",
        "endermanoverhaul:flower_fields_enderman",
        "endermanoverhaul:ice_spikes_enderman",
        "endermanoverhaul:mushroom_fields_enderman",
        "endermanoverhaul:savanna_enderman",
        "endermanoverhaul:snowy_enderman",
        "endermanoverhaul:swamp_enderman",
        "endermanoverhaul:windswept_hills_enderman",
        "eidolon:wraith",
        "eidolon:zombie_brute",
    ].forEach((m) => event.add("domesticationinnovation:infamy_target_attracted", m));
});
