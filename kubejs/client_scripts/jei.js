JEIEvents.information((event) => {
    let additions = [
        {
            item: "alexsmobs:ambergris",
            desc: "Obtained by returning beached cachalot whales into the water without harming them.",
        },
        {
            item: "jumbofurnace:jumbo_furnace",
            desc: "Can be obtained as an item by shift-right clicking a Jumbo Furnace with shears.",
        },
        {
            item: "eidolon:soul_shard",
            desc: "Dropped by undead mobs when a Crystallization Ritual is activated nearby.",
        },
        {
            item: "eidolon:unholy_symbol",
            desc: "Obtained after completing enough chants. See quests for more information.",
        },
        {
            item: "forbidden_arcanus:soulless_sand",
            desc: "Soul Sand turns into this item when a Soul Extractor is used on it.",
        },
        {
            item: "forbidden_arcanus:growing_edelwood",
            desc: "Use a Corrupt Soul on a planted oak sapling.",
        },
        {
            item: "forbidden_arcanus:soul",
            desc: "Obtained when a Soul Extractor is used on Soul Sand.",
        },
        {
            item: "create:scoria",
            desc: "Created when flowing lava collides with a chocolate source block.",
        },
        {
            item: "create:limestone",
            desc: "Created when flowing lava collides with a honey source block.",
        },
        {
            item: "neapolitan:mint_sprout",
            desc: "Found in savannas and similar biomes.",
        },
        {
            item: "neapolitan:adzuki_beans",
            desc: "Found in hilly biomes.",
        },
        {
            item: "irons_spellbooks:permafrost_shard",
            desc: "Found in impaled icebreaker shipwrecks.",
        },
        {
            item: "immersiveengineering:seed",
            desc: "Found by breaking giant tall grass in jungles, savannas, and marshes.",
        },
        {
            item: "occultism:datura_seeds",
            desc: "Found by breaking beachgrass.",
        },
        {
            item: "enigmaticlegacy:enigmatic_amulet",
            desc: "Found by killing certain bosses. Red: Concierge, Light Blue: Conjurer, Purple: Wroughtnaut, Pink: Bellringer, Green: Berserker, Black: Ignis, Blue: Captain Cornelia",
        },
        {
            item: "art_of_forging:vobrite_crystal",
            desc: "Dropped by murmurs.",
        },
        {
            item: "art_of_forging:shards_of_malice",
            desc: "Dropped by Ancient Knights - see supernatural magic quests for how to summon one.",
        },
        {
            item: "art_of_forging:fragment_of_eden",
            desc: "Dropped in large quantities by the Corrupted Champion.",
        },
        {
            item: "art_of_forging:ancient_axe",
            desc: "Dropped by Frostmaw.",
        },
        {
            item: "art_of_forging:ancient_blade",
            desc: "Dropped by Ghost of Captain Cornelia.",
        },
        {
            item: "art_of_forging:ancient_flail",
            desc: "Dropped by Night Lich.",
        },
        {
            item: "art_of_forging:soul_ember",
            desc: "Obtained by killing a blaze on soul soil.",
        },
        {
            item: "art_of_forging:nano_insectoid",
            desc: "Dropped from clawing forged storage containers in extractor ruins.",
        },
        {
            item: "art_of_forging:encoded_canister",
            desc: "Dropped from clawing forged storage containers in extractor ruins.",
        },
        {
            item: "art_of_forging:esoteric_codex",
            desc: "Dropped from clawing forged storage containers in extractor ruins.",
        },
        {
            item: "netherexp:stridite",
            desc: "Found in Brazier Chests or through soul sand valley archaeology.",
        },
        {
            item: "farmersdelight:rice",
            desc: "Grows in the wild in biomes similar to swamps and jungles (look in shallow water), or can be found in mineshafts and villages.",
        },
        {
            item: "supplementaries:flax_seeds",
            desc: "Grows in the wild in beaches.",
        },
        {
            item: "enigmaticlegacy:etherium_ore",
            desc: "Dropped by bosses in the End.",
        },
        {
            item: "create:asurine",
            desc: "Found with tuff and deepslate between Y -30 and 70.",
        },
        {
            item: "create:crimsite",
            desc: "Found with tuff and deepslate between Y -30 and 70.",
        },
        {
            item: "create:ochrum",
            desc: "Found with tuff and deepslate between Y -30 and 70.",
        },
        {
            item: "create:scoria",
            desc: "Generates naturally in the Nether.",
        },
        {
            item: "create:scorchia",
            desc: "Generates naturally in the Nether.",
        },
        {
            item: "rusticdelight:coffee_beans",
            desc: "Grows in the wild in jungles, rainforests, and the like.",
        },
        {
            item: "rusticdelight:wild_coffee",
            desc: "Grows in the wild in jungles, rainforests, and the like.",
        },
        {
            item: "#forge:vegetables/bell_pepper",
            desc: "Grows in the wild in jungles, rainforests, and the like.",
        },
        {
            item: "rusticdelight:wild_bell_peppers",
            desc: "Grows in the wild in jungles, rainforests, and the like.",
        },
        {
            item: "rusticdelight:wild_cotton",
            desc: "Grows in the wild in forests.",
        },
        {
            item: "rusticdelight:cotton_boll",
            desc: "Grows in the wild in forests.",
        },
        {
            item: "farmersrespite:wild_tea_bush",
            desc: "Grows in the wild in swamps and similar biomes.",
        },
        {
            item: "#farmersrespite:tea_leaves",
            desc: "Grow in the wild in swamps and similar biomes.",
        },
        {
            item: "malum:rotting_essence",
            desc: "Dropped by zombies killed by spirit-harvesting weapons."
        },
        {
            item: "malum:grim_talc",
            desc: "Dropped by skeletons killed by spirit-harvesting weapons."
        },
        {
            item: "malum:warp_flux",
            desc: "Dropped by endermen killed by spirit-harvesting weapons."
        },
        {
            item: "malum:astral_weave",
            desc: "Dropped by phantoms killed by spirit-harvesting weapons."
        },
        {
            item: "alexsmobs:lost_tentacle",
            desc: "May be obtained when a Cachalot Whale kills a Giant Squid."
        }
    ];

    additions.forEach((addition) => {
        event.addItem(addition.item, [addition.desc]);
    });
});
