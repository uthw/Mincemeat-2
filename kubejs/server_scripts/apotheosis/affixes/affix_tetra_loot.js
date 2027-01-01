// Adds randomly generated, non-gated Tetra modular items into the same chest loot tables as Apotheosis affix loot items.

const $UUID = Java.loadClass("java.util.UUID");
const $ResourceLocation = Java.loadClass("net.minecraft.resources.ResourceLocation");
const $ItemStack = Java.loadClass("net.minecraft.world.item.ItemStack");
const $ForgeRegistries = Java.loadClass("net.minecraftforge.registries.ForgeRegistries");

const $LootController = Java.loadClass("dev.shadowsoffire.apotheosis.adventure.loot.LootController");
const $LootCategory = Java.loadClass("dev.shadowsoffire.apotheosis.adventure.loot.LootCategory");
const $RarityRegistry = Java.loadClass("dev.shadowsoffire.apotheosis.adventure.loot.RarityRegistry");
const $LootEntry = Java.loadClass("com.almostreliable.lootjs.core.LootEntry");

const $ItemUpgradeRegistry = Java.loadClass("se.mickelus.tetra.module.ItemUpgradeRegistry");
const $ItemModuleMajor = Java.loadClass("se.mickelus.tetra.module.ItemModuleMajor");

const TETRA_LOOT_RULES = [
    { regex: /^minecraft:chests.*/, chance: 0.03 },
    { regex: /.*chests.*/, chance: 0.03 },
];

const TETRA_DIMENSION_RARITIES = {
    "minecraft:overworld": ["apotheosis:common"],
    "minecraft:the_nether": ["apotheosis:uncommon"],
    "minecraft:the_end": ["apotheosis:rare"],
    "aether:the_aether": ["apotheosis:common", "apotheosis:uncommon"],
    "blue_skies:everdawn": ["apotheosis:common"],
    "blue_skies:everbright": ["apotheosis:common"],
    "minecells:prison": ["apotheosis:uncommon"],
    "minecells:promenade": ["apotheosis:uncommon"],
    "minecells:ramparts": ["apotheosis:uncommon"],
    "minecells:black_bridge": ["apotheosis:uncommon"],
    "undergarden:undergarden": ["apotheosis:uncommon"],
};

// Material pools grouped by dimension tier (no gated/boss/endgame materials).
// All keys are verified against loaded Tetra + addon material definitions;
// runtime variant validation skips any material not valid for a given module.
const TETRA_MATERIALS = {
    overworld: {
        wood: [
            { key: "oak", w: 20 },
            { key: "spruce", w: 18 },
            { key: "birch", w: 16 },
            { key: "dark_oak", w: 14 },
            { key: "jungle", w: 10 },
            { key: "acacia", w: 10 },
            { key: "cherry", w: 8 },
            { key: "livingwood", w: 6 },
        ],
        stone: [
            { key: "flint", w: 18 },
            { key: "andesite", w: 14 },
            { key: "diorite", w: 12 },
            { key: "granite", w: 12 },
            { key: "blackstone", w: 6 },
        ],
        metal: [
            { key: "copper", w: 22 },
            { key: "iron", w: 30 },
            { key: "gold", w: 10 },
            { key: "tin", w: 10 },
            { key: "lead", w: 10 },
            { key: "silver", w: 12 },
            { key: "bronze", w: 12 },
            { key: "create_andesite_alloy", w: 14 },
            { key: "zinc", w: 8 },
        ],
        gem: [
            { key: "amethyst", w: 12 },
            { key: "emerald", w: 5 },
        ],
        bone: [{ key: "bone", w: 16 }],
        rod: [
            { key: "stick", w: 30 },
            { key: "bamboo", w: 10 },
        ],
        fibre: [
            { key: "string", w: 30 },
            { key: "vine", w: 10 },
        ],
        skin: [
            { key: "leather", w: 24 },
            { key: "hide", w: 12 },
        ],
        hammerSafe: [
            { key: "oak", w: 16 },
            { key: "spruce", w: 14 },
            { key: "birch", w: 12 },
            { key: "andesite", w: 14 },
            { key: "diorite", w: 12 },
            { key: "granite", w: 12 },
            { key: "copper", w: 16 },
            { key: "iron", w: 24 },
            { key: "blackstone", w: 6 },
        ],
    },
    nether: {
        wood: [
            { key: "crimson", w: 20 },
            { key: "warped", w: 20 },
            { key: "dark_oak", w: 8 },
            { key: "oak", w: 6 },
        ],
        stone: [
            { key: "blackstone", w: 24 },
            { key: "obsidian", w: 10 },
            { key: "flint", w: 8 },
        ],
        metal: [
            { key: "iron", w: 24 },
            { key: "gold", w: 20 },
            { key: "bronze", w: 12 },
            { key: "steel", w: 10 },
            { key: "electrum", w: 10 },
            { key: "nickel", w: 8 },
            { key: "manasteel", w: 6 },
        ],
        gem: [
            { key: "diamond", w: 14 },
            { key: "amethyst", w: 8 },
            { key: "emerald", w: 6 },
        ],
        bone: [{ key: "bone", w: 16 }],
        rod: [
            { key: "stick", w: 20 },
            { key: "blaze_rod", w: 12 },
        ],
        fibre: [
            { key: "string", w: 18 },
            { key: "weeping_vine", w: 14 },
            { key: "twisting_vine", w: 14 },
        ],
        skin: [
            { key: "leather", w: 20 },
            { key: "hide", w: 10 },
        ],
        hammerSafe: [
            { key: "blackstone", w: 20 },
            { key: "obsidian", w: 12 },
            { key: "iron", w: 24 },
            { key: "dark_oak", w: 6 },
        ],
    },
    end: {
        wood: [
            { key: "warped", w: 12 },
            { key: "crimson", w: 10 },
            { key: "dark_oak", w: 8 },
        ],
        stone: [
            { key: "obsidian", w: 20 },
            { key: "blackstone", w: 12 },
        ],
        metal: [
            { key: "iron", w: 16 },
            { key: "steel", w: 16 },
            { key: "manasteel", w: 12 },
            { key: "osmium", w: 10 },
            { key: "netherite", w: 6 },
        ],
        gem: [
            { key: "diamond", w: 28 },
            { key: "emerald", w: 10 },
            { key: "amethyst", w: 8 },
        ],
        bone: [{ key: "bone", w: 12 }],
        rod: [
            { key: "stick", w: 14 },
            { key: "end_rod", w: 18 },
            { key: "blaze_rod", w: 10 },
        ],
        fibre: [
            { key: "string", w: 12 },
            { key: "phantom_membrane", w: 18 },
        ],
        skin: [{ key: "leather", w: 16 }],
        hammerSafe: [
            { key: "obsidian", w: 24 },
            { key: "iron", w: 18 },
            { key: "netherite", w: 8 },
            { key: "blackstone", w: 10 },
        ],
    },
    aether: {
        wood: [
            { key: "aether_skyroot", w: 24 },
            { key: "oak", w: 8 },
        ],
        stone: [{ key: "aether_holystone", w: 24 }],
        metal: [
            { key: "iron", w: 18 },
            { key: "gold", w: 12 },
            { key: "aether_redux_veridium", w: 14 },
            { key: "silver", w: 10 },
        ],
        gem: [
            { key: "aether_zanite", w: 22 },
            { key: "deep_aether_skyjade", w: 12 },
            { key: "aether_gravitite", w: 5 },
        ],
        bone: [{ key: "bone", w: 12 }],
        rod: [{ key: "stick", w: 28 }],
        fibre: [{ key: "string", w: 24 }],
        skin: [{ key: "leather", w: 20 }],
        hammerSafe: [
            { key: "aether_skyroot", w: 14 },
            { key: "iron", w: 22 },
            { key: "oak", w: 8 },
        ],
    },
    blue_skies: {
        wood: [
            { key: "blue_skies_bluebright", w: 16 },
            { key: "blue_skies_frostbright", w: 16 },
            { key: "blue_skies_starlit_wood", w: 14 },
            { key: "blue_skies_maple", w: 14 },
        ],
        stone: [
            { key: "blue_skies_lunar_stone", w: 18 },
            { key: "blue_skies_turquoise_stone", w: 18 },
        ],
        metal: [
            { key: "iron", w: 20 },
            { key: "blue_skies_horizonite", w: 12 },
            { key: "copper", w: 12 },
        ],
        gem: [
            { key: "blue_skies_pyrope", w: 18 },
            { key: "blue_skies_aquite", w: 16 },
            { key: "blue_skies_charoite", w: 5 },
        ],
        bone: [{ key: "bone", w: 14 }],
        rod: [{ key: "stick", w: 26 }],
        fibre: [
            { key: "string", w: 18 },
            { key: "blue_skies_bluebright_vine", w: 10 },
            { key: "blue_skies_frostbright_vine", w: 10 },
            { key: "blue_skies_starlit_vine", w: 10 },
            { key: "blue_skies_maple_vine", w: 10 },
        ],
        skin: [{ key: "leather", w: 20 }],
        hammerSafe: [
            { key: "iron", w: 22 },
            { key: "oak", w: 12 },
            { key: "andesite", w: 10 },
        ],
    },
    undergarden: {
        wood: [
            { key: "undergarden_smogstem", w: 18 },
            { key: "undergarden_wigglewood", w: 18 },
            { key: "undergarden_grongle", w: 14 },
        ],
        stone: [
            { key: "flint", w: 14 },
            { key: "blackstone", w: 14 },
        ],
        metal: [
            { key: "iron", w: 20 },
            { key: "undergarden_cloggrum", w: 24 },
            { key: "undergarden_froststeel", w: 8 },
            { key: "bronze", w: 10 },
        ],
        gem: [
            { key: "diamond", w: 8 },
            { key: "amethyst", w: 10 },
        ],
        bone: [{ key: "bone", w: 16 }],
        rod: [{ key: "stick", w: 26 }],
        fibre: [{ key: "string", w: 22 }],
        skin: [{ key: "leather", w: 20 }],
        hammerSafe: [
            { key: "iron", w: 24 },
            { key: "blackstone", w: 14 },
            { key: "andesite", w: 10 },
        ],
    },
};

function getMaterialPoolKey(dimId) {
    if (dimId === "minecraft:the_nether") return "nether";
    if (dimId === "minecraft:the_end") return "end";
    if (dimId === "aether:the_aether") return "aether";
    if (dimId === "blue_skies:everdawn" || dimId === "blue_skies:everbright") return "blue_skies";
    if (dimId === "undergarden:undergarden") return "undergarden";
    if (dimId.indexOf("minecells:") === 0) return "nether";
    return "overworld";
}

function randFloat(random) {
    return random.nextFloat();
}

function randInt(random, min, max) {
    if (max <= min) return min;
    return min + random.nextInt(max - min + 1);
}

function pickWeighted(list, random) {
    let total = 0;
    let i = 0;
    for (i = 0; i < list.length; i++) {
        total += list[i].w !== undefined ? list[i].w : 1;
    }
    if (total <= 0) return null;
    let roll = randFloat(random) * total;
    for (i = 0; i < list.length; i++) {
        roll -= list[i].w !== undefined ? list[i].w : 1;
        if (roll <= 0) return list[i];
    }
    return list[list.length - 1];
}

function updateTetraId(stack) {
    stack.getOrCreateTag().putString("id", $UUID.randomUUID().toString());
}

function getModule(moduleKey) {
    try {
        return $ItemUpgradeRegistry.instance.getModule(moduleKey);
    } catch (e) {
        return null;
    }
}

function hasVariant(module, variantKey) {
    if (!module) return false;
    try {
        let variants = module.getVariantData();
        if (!variants) return false;
        for (let i = 0; i < variants.length; i++) {
            if (variants[i] && String(variants[i].key) === variantKey) {
                return true;
            }
        }
    } catch (e) {
        return false;
    }
    return false;
}

function putModule(stack, slot, moduleKey, variantKey) {
    let tag = stack.getOrCreateTag();
    tag.putString(slot, moduleKey);
    tag.putString(moduleKey + "_material", variantKey);
}

function removeModule(stack, slot, moduleKey) {
    let tag = stack.getOrCreateTag();
    tag.remove(slot);
    tag.remove(moduleKey + "_material");
}

function getIntegrityRemaining(stack) {
    try {
        let item = stack.getItem();
        let props = item.getPropertiesCached(stack);
        if (!props) return 0;
        return props.integrity - props.integrityUsage;
    } catch (e) {
        return -1;
    }
}

function pickMaterialVariant(module, variantPrefix, pool, catWeights, random) {
    if (!module) return null;
    if (variantPrefix.indexOf("/") !== variantPrefix.length - 1) {
        // Fixed variant (e.g. "trident/trident")
        return hasVariant(module, variantPrefix) ? variantPrefix : null;
    }

    let weightedCats = [];
    for (let i = 0; i < catWeights.length; i++) {
        let cw = catWeights[i];
        let matList = pool[cw.cat];
        if (matList && matList.length > 0) {
            weightedCats.push({ cat: cw.cat, w: cw.w, list: matList });
        }
    }

    // Try up to 16 weighted draws to find an existing variant on the loaded module
    for (let attempt = 0; attempt < 16; attempt++) {
        let chosenCat = pickWeighted(weightedCats, random);
        if (!chosenCat) return null;
        let chosenMat = pickWeighted(chosenCat.list, random);
        if (!chosenMat) continue;
        let candidate = variantPrefix + chosenMat.key;
        if (hasVariant(module, candidate)) {
            return candidate;
        }
    }

    // Deterministic fallback scan across the category list
    for (let c = 0; c < weightedCats.length; c++) {
        let mats = weightedCats[c].list;
        for (let m = 0; m < mats.length; m++) {
            let fallback = variantPrefix + mats[m].key;
            if (hasVariant(module, fallback)) {
                return fallback;
            }
        }
    }
    return null;
}

function applySlot(stack, slot, moduleKey, variantPrefix, pool, catWeights, random) {
    let mod = getModule(moduleKey);
    if (!mod) return false;
    let variant = pickMaterialVariant(mod, variantPrefix, pool, catWeights, random);
    if (!variant) return false;
    putModule(stack, slot, moduleKey, variant);
    return true;
}

function tryApplyOptionalMinor(stack, slot, choices, pool, random, chance) {
    if (randFloat(random) >= chance) return false;
    let choice = pickWeighted(choices, random);
    if (!choice) return false;
    let mod = getModule(choice.mod);
    if (!mod) return false;
    let variant = pickMaterialVariant(mod, choice.prefix, pool, choice.cats, random);
    if (!variant) return false;

    putModule(stack, slot, choice.mod, variant);
    updateTetraId(stack);
    if (getIntegrityRemaining(stack) < 0) {
        removeModule(stack, slot, choice.mod);
        updateTetraId(stack);
        return false;
    }
    return true;
}

// Safely apply a Tetra improvement to a major module slot.
// Checks module acceptance AND ensures item integrity stays >= 0.
function tryAddImprovement(stack, slot, impKey, level) {
    let tag = stack.getOrCreateTag();
    if (!tag.contains(slot)) return false;
    let moduleKey = String(tag.getString(slot));
    let mod = getModule(moduleKey);
    if (!mod || !(mod instanceof $ItemModuleMajor)) return false;
    if (!mod.acceptsImprovementLevel(impKey, level)) return false;

    let nbtKey = slot + ":" + impKey;
    let hadPrev = tag.contains(nbtKey);
    let prevVal = hadPrev ? tag.getInt(nbtKey) : 0;

    mod.addImprovement(stack, impKey, level);
    updateTetraId(stack);

    if (getIntegrityRemaining(stack) < 0) {
        if (hadPrev) {
            tag.putInt(nbtKey, prevVal);
        } else {
            tag.remove(nbtKey);
        }
        updateTetraId(stack);
        return false;
    }
    return true;
}

// Standard weighted material mixes for weapon/tool heads & handles.
const CATS_MELEE_HEAD = [
    { cat: "metal", w: 55 },
    { cat: "stone", w: 20 },
    { cat: "gem", w: 12 },
    { cat: "wood", w: 8 },
    { cat: "bone", w: 5 },
];
const CATS_TOOL_HEAD = [
    { cat: "metal", w: 58 },
    { cat: "stone", w: 24 },
    { cat: "gem", w: 10 },
    { cat: "wood", w: 8 },
];
const CATS_HANDLE = [
    { cat: "wood", w: 52 },
    { cat: "rod", w: 22 },
    { cat: "bone", w: 12 },
    { cat: "metal", w: 14 },
];
const CATS_STAVE = [
    { cat: "wood", w: 72 },
    { cat: "rod", w: 14 },
    { cat: "metal", w: 14 },
];
const CATS_STRING = [
    { cat: "fibre", w: 72 },
    { cat: "skin", w: 28 },
];
const CATS_BINDING = [
    { cat: "fibre", w: 58 },
    { cat: "skin", w: 42 },
];
const CATS_GUARD = [
    { cat: "metal", w: 52 },
    { cat: "wood", w: 26 },
    { cat: "bone", w: 14 },
    { cat: "stone", w: 8 },
];
const CATS_METAL_ONLY = [{ cat: "metal", w: 100 }];
const CATS_HAMMER_SAFE = [{ cat: "hammerSafe", w: 100 }];
const CATS_STILETTO = [
    { cat: "metal", w: 62 },
    { cat: "gem", w: 14 },
    { cat: "bone", w: 12 },
    { cat: "wood", w: 12 },
];
const CATS_KNIFE = [
    { cat: "metal", w: 55 },
    { cat: "stone", w: 20 },
    { cat: "gem", w: 12 },
    { cat: "bone", w: 13 },
];
const CATS_LANCE = [
    { cat: "metal", w: 64 },
    { cat: "gem", w: 14 },
    { cat: "wood", w: 14 },
    { cat: "bone", w: 8 },
];
const CATS_TRIDENT = [
    { cat: "metal", w: 62 },
    { cat: "gem", w: 20 },
    { cat: "bone", w: 18 },
];
const CATS_CANE = [
    { cat: "wood", w: 58 },
    { cat: "bone", w: 24 },
    { cat: "gem", w: 18 },
];

// Non-gated module pools per enabled modular item type.
const SWORD_BLADES = [
    { mod: "sword/basic_blade", prefix: "basic_blade/", cats: CATS_MELEE_HEAD, w: 24 },
    { mod: "sword/short_blade", prefix: "short_blade/", cats: CATS_MELEE_HEAD, w: 16 },
    { mod: "sword/heavy_blade", prefix: "heavy_blade/", cats: CATS_TOOL_HEAD, w: 14 },
    { mod: "sword/machete", prefix: "machete/", cats: CATS_MELEE_HEAD, w: 14 },
    { mod: "sword/stiletto_blade", prefix: "stiletto_blade/", cats: CATS_STILETTO, w: 10 },
    { mod: "sword/bastard_blade", prefix: "bastard_blade/", cats: CATS_MELEE_HEAD, w: 10 },
    { mod: "sword/executioner_blade", prefix: "executioner_blade/", cats: CATS_MELEE_HEAD, w: 8 },
    { mod: "sword/rapier_blade", prefix: "rapier_blade/", cats: CATS_MELEE_HEAD, w: 10 },
    { mod: "sword/saber_blade", prefix: "saber_blade/", cats: CATS_MELEE_HEAD, w: 10 },
    { mod: "sword/knife", prefix: "knife/", cats: CATS_KNIFE, w: 8 },
];

const SWORD_GUARDS = [
    { mod: "sword/makeshift_guard", prefix: "makeshift_guard/", cats: CATS_GUARD, w: 22 },
    { mod: "sword/wide_guard", prefix: "wide_guard/", cats: CATS_GUARD, w: 18 },
    { mod: "sword/forefinger_ring", prefix: "forefinger_ring/", cats: CATS_GUARD, w: 16 },
    { mod: "sword/straight_guard", prefix: "straight_guard/", cats: CATS_GUARD, w: 16 },
];

const SWORD_POMMELS = [
    { mod: "sword/counterweight", prefix: "counterweight/", cats: CATS_GUARD, w: 24 },
    { mod: "sword/grip_loop", prefix: "grip_loop/", cats: CATS_GUARD, w: 16 },
    { mod: "sword/decorative_pommel", prefix: "decorative_pommel/", cats: CATS_GUARD, w: 18 },
];

// Double-headed archetypes chosen so Apotheosis LootCategory is unambiguous:
// - pickaxe archetypes -> PICKAXE (breaker affixes)
// - axe / tomahawk archetypes -> HEAVY_WEAPON (heavy_weapon affixes via shieldbreaker)
// - adze archetypes -> SHOVEL (breaker affixes via shovel_dig)
// - reaping_scythe archetype -> SWORD (sword affixes via attack_damage)
const DOUBLE_ARCHETYPES = [
    {
        left: "double/basic_pickaxe_left",
        leftPrefix: "basic_pickaxe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/basic_pickaxe_right",
        rightPrefix: "basic_pickaxe/",
        rightCats: CATS_TOOL_HEAD,
        w: 24,
    },
    {
        left: "double/basic_pickaxe_left",
        leftPrefix: "basic_pickaxe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/butt_right",
        rightPrefix: "butt/",
        rightCats: CATS_TOOL_HEAD,
        w: 14,
    },
    {
        left: "double/basic_pickaxe_left",
        leftPrefix: "basic_pickaxe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/claw_right",
        rightPrefix: "claw/",
        rightCats: CATS_TOOL_HEAD,
        w: 12,
    },
    {
        left: "double/basic_pickaxe_left",
        leftPrefix: "basic_pickaxe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/basic_hammer_right",
        rightPrefix: "basic_hammer/",
        rightCats: CATS_HAMMER_SAFE,
        w: 12,
    },

    {
        left: "double/basic_axe_left",
        leftPrefix: "basic_axe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/basic_axe_right",
        rightPrefix: "basic_axe/",
        rightCats: CATS_TOOL_HEAD,
        w: 16,
    },
    {
        left: "double/basic_axe_left",
        leftPrefix: "basic_axe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/butt_right",
        rightPrefix: "butt/",
        rightCats: CATS_TOOL_HEAD,
        w: 18,
    },
    {
        left: "double/basic_axe_left",
        leftPrefix: "basic_axe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/claw_right",
        rightPrefix: "claw/",
        rightCats: CATS_TOOL_HEAD,
        w: 10,
    },
    {
        left: "double/basic_axe_left",
        leftPrefix: "basic_axe/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/basic_hammer_right",
        rightPrefix: "basic_hammer/",
        rightCats: CATS_HAMMER_SAFE,
        w: 10,
    },

    {
        left: "double/tomahawk_left",
        leftPrefix: "tomahawk/",
        leftCats: CATS_MELEE_HEAD,
        right: "double/butt_right",
        rightPrefix: "butt/",
        rightCats: CATS_TOOL_HEAD,
        w: 12,
    },
    {
        left: "double/tomahawk_left",
        leftPrefix: "tomahawk/",
        leftCats: CATS_MELEE_HEAD,
        right: "double/claw_right",
        rightPrefix: "claw/",
        rightCats: CATS_TOOL_HEAD,
        w: 8,
    },

    {
        left: "double/adze_left",
        leftPrefix: "adze/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/adze_right",
        rightPrefix: "adze/",
        rightCats: CATS_TOOL_HEAD,
        w: 12,
    },
    {
        left: "double/adze_left",
        leftPrefix: "adze/",
        leftCats: CATS_TOOL_HEAD,
        right: "double/butt_right",
        rightPrefix: "butt/",
        rightCats: CATS_TOOL_HEAD,
        w: 12,
    },

    {
        left: "double/reaping_scythe_left",
        leftPrefix: "reaping_scythe/",
        leftCats: CATS_MELEE_HEAD,
        right: "double/butt_right",
        rightPrefix: "butt/",
        rightCats: CATS_TOOL_HEAD,
        w: 10,
    },
];

const SINGLE_HEADS = [
    { mod: "single/basic_shovel", prefix: "basic_shovel/", cats: CATS_TOOL_HEAD, w: 28 },
    { mod: "single/spearhead", prefix: "spearhead/", cats: CATS_MELEE_HEAD, w: 24 },
    {
        mod: "single/quarter_staff_head",
        prefix: "quarter_staff_head/",
        cats: CATS_MELEE_HEAD,
        w: 14,
    },
    { mod: "single/cane_head", prefix: "cane_head/", cats: CATS_CANE, w: 10 },
    { mod: "single/trident", prefix: "trident/trident", cats: CATS_METAL_ONLY, w: 8 },
];

const SINGLE_HANDLES = [
    { mod: "single/basic_handle", prefix: "basic_handle/", cats: CATS_HANDLE, w: 50 },
    { mod: "single/light_handle", prefix: "light_handle/", cats: CATS_HANDLE, w: 25 },
    { mod: "single/long_handle", prefix: "long_handle/", cats: CATS_HANDLE, w: 25 },
];

const POLEARM_HEADS = [
    { mod: "polearm/spearhead", prefix: "spearhead/", cats: CATS_MELEE_HEAD, w: 26 },
    { mod: "polearm/glaive_head", prefix: "glaive_head/", cats: CATS_MELEE_HEAD, w: 20 },
    { mod: "polearm/lance_head", prefix: "lance_head/", cats: CATS_LANCE, w: 14 },
    { mod: "polearm/pike_head", prefix: "pike_head/", cats: CATS_MELEE_HEAD, w: 18 },
    { mod: "polearm/scythe_head", prefix: "scythe_head/", cats: CATS_MELEE_HEAD, w: 14 },
    { mod: "polearm/trident", prefix: "trident/", cats: CATS_TRIDENT, w: 10 },
];

const POLEARM_HANDLES = [
    { mod: "polearm/basic_handle", prefix: "basic_handle/", cats: CATS_HANDLE, w: 50 },
    { mod: "polearm/light_handle", prefix: "light_handle/", cats: CATS_HANDLE, w: 25 },
    { mod: "polearm/long_handle", prefix: "long_handle/", cats: CATS_HANDLE, w: 25 },
];

const BOW_STAVES = [
    { mod: "bow/straight_stave", prefix: "straight_stave/", cats: CATS_STAVE, w: 40 },
    { mod: "bow/long_stave", prefix: "long_stave/", cats: CATS_STAVE, w: 32 },
    { mod: "bow/recurve_stave", prefix: "recurve_stave/", cats: CATS_STAVE, w: 28 },
];

const CROSSBOW_STAVES = [
    { mod: "crossbow/basic_stave", prefix: "basic_stave/", cats: CATS_STAVE, w: 44 },
    { mod: "crossbow/heavy_stave", prefix: "heavy_stave/", cats: CATS_STAVE, w: 28 },
    { mod: "crossbow/light_stave", prefix: "light_stave/", cats: CATS_STAVE, w: 28 },
];

const CROSSBOW_STOCKS = [
    { mod: "crossbow/basic_stock", prefix: "basic_stock/", cats: CATS_STAVE, w: 62 },
    { mod: "crossbow/light_stock", prefix: "light_stock/", cats: CATS_STAVE, w: 38 },
];

// Enabled modular item distribution (modular_shield explicitly omitted).
const MODULAR_ITEM_WEIGHTS = [
    { id: "tetra:modular_sword", kind: "sword", w: 26 },
    { id: "tetra:modular_double", kind: "double", w: 24 },
    { id: "tetra:modular_single", kind: "single", w: 15 },
    { id: "tetra:modular_polearm", kind: "polearm", w: 15 },
    { id: "tetra:modular_bow", kind: "bow", w: 11 },
    { id: "tetra:modular_crossbow", kind: "crossbow", w: 9 },
];

function createEmptyItemStack(itemId) {
    let item = $ForgeRegistries.ITEMS.getValue(new $ResourceLocation(itemId));
    if (!item || String(item) === "minecraft:air") return null;
    return new $ItemStack(item, 1);
}

function buildModularStack(kind, itemId, pool, random) {
    let stack = createEmptyItemStack(itemId);
    if (!stack) return null;

    let ok = false;
    if (kind === "sword") {
        let blade = pickWeighted(SWORD_BLADES, random);
        ok =
            applySlot(stack, "sword/blade", blade.mod, blade.prefix, pool, blade.cats, random) &&
            applySlot(stack, "sword/hilt", "sword/basic_hilt", "basic_hilt/", pool, CATS_HANDLE, random);
        if (!ok) return null;
        updateTetraId(stack);
        tryApplyOptionalMinor(stack, "sword/guard", SWORD_GUARDS, pool, random, 0.35);
        tryApplyOptionalMinor(stack, "sword/pommel", SWORD_POMMELS, pool, random, 0.28);
    } else if (kind === "double") {
        let arch = pickWeighted(DOUBLE_ARCHETYPES, random);
        ok =
            applySlot(stack, "double/head_left", arch.left, arch.leftPrefix, pool, arch.leftCats, random) &&
            applySlot(stack, "double/head_right", arch.right, arch.rightPrefix, pool, arch.rightCats, random) &&
            applySlot(stack, "double/handle", "double/basic_handle", "basic_handle/", pool, CATS_HANDLE, random);
        if (!ok) return null;
        updateTetraId(stack);
        tryApplyOptionalMinor(
            stack,
            "double/binding",
            [{ mod: "double/binding", prefix: "double_binding/", cats: CATS_BINDING, w: 1 }],
            pool,
            random,
            0.3
        );
    } else if (kind === "single") {
        let head = pickWeighted(SINGLE_HEADS, random);
        let sHandle = pickWeighted(SINGLE_HANDLES, random);
        ok =
            applySlot(stack, "single/head", head.mod, head.prefix, pool, head.cats, random) &&
            applySlot(stack, "single/handle", sHandle.mod, sHandle.prefix, pool, sHandle.cats, random);
        if (!ok) return null;
        updateTetraId(stack);
        tryApplyOptionalMinor(
            stack,
            "single/binding",
            [{ mod: "single/binding", prefix: "single_binding/", cats: CATS_BINDING, w: 1 }],
            pool,
            random,
            0.3
        );
    } else if (kind === "polearm") {
        let pHead = pickWeighted(POLEARM_HEADS, random);
        let pHandle = pickWeighted(POLEARM_HANDLES, random);
        ok =
            applySlot(stack, "polearm/head", pHead.mod, pHead.prefix, pool, pHead.cats, random) &&
            applySlot(stack, "polearm/handle", pHandle.mod, pHandle.prefix, pool, pHandle.cats, random);
        if (!ok) return null;
        updateTetraId(stack);
        tryApplyOptionalMinor(
            stack,
            "polearm/binding",
            [{ mod: "polearm/binding", prefix: "polearm_binding/", cats: CATS_BINDING, w: 1 }],
            pool,
            random,
            0.3
        );
    } else if (kind === "bow") {
        let stave = pickWeighted(BOW_STAVES, random);
        ok =
            applySlot(stack, "bow/stave", stave.mod, stave.prefix, pool, stave.cats, random) &&
            applySlot(stack, "bow/string", "bow/basic_string", "basic_string/", pool, CATS_STRING, random);
        if (!ok) return null;
        updateTetraId(stack);
        tryApplyOptionalMinor(
            stack,
            "bow/riser",
            [{ mod: "bow/extended_rest", prefix: "extended_rest/", cats: CATS_GUARD, w: 1 }],
            pool,
            random,
            0.22
        );
    } else if (kind === "crossbow") {
        let cStave = pickWeighted(CROSSBOW_STAVES, random);
        let cStock = pickWeighted(CROSSBOW_STOCKS, random);
        ok =
            applySlot(stack, "crossbow/stave", cStave.mod, cStave.prefix, pool, cStave.cats, random) &&
            applySlot(stack, "crossbow/stock", cStock.mod, cStock.prefix, pool, cStock.cats, random) &&
            applySlot(stack, "crossbow/string", "crossbow/basic_string", "basic_string/", pool, CATS_STRING, random);
        if (!ok) return null;
        updateTetraId(stack);
        tryApplyOptionalMinor(
            stack,
            "crossbow/attachment_0",
            [{ mod: "crossbow/stirrup", prefix: "stirrup/", cats: CATS_METAL_ONLY, w: 1 }],
            pool,
            random,
            0.25
        );
    } else {
        return null;
    }

    stack.getOrCreateTag().putInt("Damage", 0);
    updateTetraId(stack);
    return stack;
}

// Non-gated, non-enchantment Tetra extra effects scaled conservatively by rarity.
function applyTetraExtras(stack, kind, rarityId, random) {
    let tier = 0; // common
    if (rarityId === "apotheosis:uncommon") tier = 1;
    if (rarityId === "apotheosis:rare") tier = 2;

    let maxHoneLevel = tier === 0 ? 1 : tier === 1 ? 2 : 3;
    let honeChance = tier === 0 ? 0.3 : tier === 1 ? 0.45 : 0.6;
    let settleChance = tier === 0 ? 0.2 : tier === 1 ? 0.32 : 0.45;
    let featureChance = tier === 0 ? 0.2 : tier === 1 ? 0.32 : 0.42;
    let qualityChance = tier === 0 ? 0.1 : tier === 1 ? 0.18 : 0.26;
    let honeCountApplied = 0;

    let honeCandidates = [];
    let settleSlots = [];
    let featureCandidates = [];
    let qualitySlots = [];

    if (kind === "sword") {
        honeCandidates = [
            { slot: "sword/blade", key: "blade_hone/damage" },
            { slot: "sword/blade", key: "blade_hone/speed" },
            { slot: "sword/hilt", key: "hilt_hone/damage" },
            { slot: "sword/hilt", key: "hilt_hone/speed" },
        ];
        settleSlots = ["sword/blade", "sword/hilt"];
        qualitySlots = ["sword/blade", "sword/hilt"];
        featureCandidates = [
            { slot: "sword/blade", key: "blade/serrated", maxLvl: maxHoneLevel },
            { slot: "sword/blade", key: "blade/tempered", maxLvl: maxHoneLevel },
            { slot: "sword/blade", key: "blade/hooked", maxLvl: maxHoneLevel },
            { slot: "sword/blade", key: "hollow", maxLvl: 0 },
            { slot: "sword/hilt", key: "basic_hilt/soot", maxLvl: 0 },
        ];
    } else if (kind === "double") {
        honeCandidates = [
            { slot: "double/head_left", key: "head_hone/pickaxe_efficiency" },
            { slot: "double/head_left", key: "head_hone/axe_efficiency" },
            { slot: "double/head_left", key: "head_hone/shovel_efficiency" },
            { slot: "double/head_left", key: "head_hone/damage" },
            { slot: "double/head_left", key: "head_hone/durability" },
            { slot: "double/head_left", key: "head_hone/speed" },
            { slot: "double/handle", key: "handle_hone/speed" },
        ];
        settleSlots = ["double/head_left", "double/head_right", "double/handle"];
        qualitySlots = ["double/head_left", "double/head_right"];
        featureCandidates = [
            { slot: "double/head_left", key: "basic_axe/severing", maxLvl: 1 },
            { slot: "double/head_left", key: "hollow", maxLvl: 0 },
            { slot: "double/handle", key: "basic_handle/soot", maxLvl: 0 },
        ];
    } else if (kind === "single") {
        honeCandidates = [
            { slot: "single/head", key: "head_hone/shovel_efficiency" },
            { slot: "single/head", key: "spearhead_hone/damage" },
            { slot: "single/head", key: "head_hone/durability" },
            { slot: "single/head", key: "head_hone/speed" },
            { slot: "single/handle", key: "handle_hone/speed" },
        ];
        settleSlots = ["single/head", "single/handle"];
        qualitySlots = ["single/head"];
        featureCandidates = [
            { slot: "single/head", key: "spearhead/serrated", maxLvl: maxHoneLevel },
            { slot: "single/head", key: "spearhead/tempered", maxLvl: maxHoneLevel },
            { slot: "single/head", key: "hollow", maxLvl: 0 },
            { slot: "single/handle", key: "basic_handle/soot", maxLvl: 0 },
        ];
    } else if (kind === "polearm") {
        honeCandidates = [
            { slot: "polearm/head", key: "head_hone/damage" },
            { slot: "polearm/head", key: "head_hone/durability" },
            { slot: "polearm/head", key: "head_hone/speed" },
            { slot: "polearm/handle", key: "handle_hone/speed" },
        ];
        settleSlots = ["polearm/head", "polearm/handle"];
        qualitySlots = ["polearm/head"];
        featureCandidates = [
            { slot: "polearm/head", key: "spearhead/serrated", maxLvl: maxHoneLevel },
            { slot: "polearm/head", key: "spearhead/tempered", maxLvl: maxHoneLevel },
            { slot: "polearm/head", key: "hollow", maxLvl: 0 },
            { slot: "polearm/handle", key: "basic_handle/soot", maxLvl: 0 },
        ];
    } else if (kind === "bow") {
        honeCandidates = [
            { slot: "bow/stave", key: "stave_hone/speed" },
            { slot: "bow/string", key: "bowstring_hone/damage" },
        ];
        settleSlots = ["bow/stave", "bow/string"];
        qualitySlots = ["bow/stave", "bow/string"];
        featureCandidates = [{ slot: "bow/stave", key: "hollow", maxLvl: 0 }];
    } else if (kind === "crossbow") {
        honeCandidates = [];
        settleSlots = ["crossbow/stave", "crossbow/stock"];
        qualitySlots = ["crossbow/stave", "crossbow/stock"];
        featureCandidates = [{ slot: "crossbow/stave", key: "hollow", maxLvl: 0 }];
    }

    // 1. Settled improvement (gives bonus integrity, so apply first).
    if (settleSlots.length > 0 && randFloat(random) < settleChance) {
        let sSlot = settleSlots[random.nextInt(settleSlots.length)];
        let sLvl = tier >= 2 && randFloat(random) < 0.3 ? 2 : 1;
        tryAddImprovement(stack, sSlot, "settled", sLvl);
    }

    // 2. Honing improvement(s) (non-gated, slot-checked, integrity-safe).
    if (honeCandidates.length > 0 && randFloat(random) < honeChance) {
        let numHones = tier >= 2 && randFloat(random) < 0.35 ? 2 : 1;
        for (let h = 0; h < numHones; h++) {
            let validHones = [];
            for (let i = 0; i < honeCandidates.length; i++) {
                let hc = honeCandidates[i];
                let modKey = String(stack.getOrCreateTag().getString(hc.slot));
                let mod = getModule(modKey);
                if (mod && mod instanceof $ItemModuleMajor && mod.acceptsImprovementLevel(hc.key, 1)) {
                    validHones.push(hc);
                }
            }
            if (validHones.length === 0) break;
            let chosenHone = validHones[random.nextInt(validHones.length)];
            let lvl = randInt(random, 1, maxHoneLevel);
            let applied = false;
            while (lvl >= 1 && !applied) {
                applied = tryAddImprovement(stack, chosenHone.slot, chosenHone.key, lvl);
                lvl--;
            }
            if (applied) {
                honeCountApplied += lvl + 1;
            }
        }
    }

    // 3. Workable or extra weapon/tool feature (serrated, tempered, hooked, severing, hollow, soot).
    if (featureCandidates.length > 0 && randFloat(random) < featureChance) {
        let validFeatures = [];
        for (let f = 0; f < featureCandidates.length; f++) {
            let fc = featureCandidates[f];
            let fModKey = String(stack.getOrCreateTag().getString(fc.slot));
            let fMod = getModule(fModKey);
            let checkLvl = fc.maxLvl > 0 ? 1 : 0;
            if (fMod && fMod instanceof $ItemModuleMajor && fMod.acceptsImprovementLevel(fc.key, checkLvl)) {
                validFeatures.push(fc);
            }
        }
        if (validFeatures.length > 0) {
            let chosenFeat = validFeatures[random.nextInt(validFeatures.length)];
            let fLvl = chosenFeat.maxLvl > 0 ? randInt(random, 1, chosenFeat.maxLvl) : 0;
            let featApplied = false;
            while (fLvl >= (chosenFeat.maxLvl > 0 ? 1 : 0) && !featApplied) {
                featApplied = tryAddImprovement(stack, chosenFeat.slot, chosenFeat.key, fLvl);
                if (chosenFeat.maxLvl === 0) break;
                fLvl--;
            }
        }
    }

    // 4. Occasional "workable" bonus (shared major module improvement).
    if (settleSlots.length > 0 && randFloat(random) < 0.14) {
        let wSlot = settleSlots[random.nextInt(settleSlots.length)];
        let wLvl = tier >= 2 && randFloat(random) < 0.25 ? 2 : 1;
        tryAddImprovement(stack, wSlot, "workable", wLvl);
    }

    // 5. Occasional "quality" bonus (conservative chance & level).
    if (qualitySlots.length > 0 && randFloat(random) < qualityChance) {
        let qSlot = qualitySlots[random.nextInt(qualitySlots.length)];
        let qLvl = tier >= 2 && randFloat(random) < 0.2 ? 2 : 1;
        tryAddImprovement(stack, qSlot, "quality", qLvl);
    }

    // 6. Honing progress / ready-to-hone state.
    let item = stack.getItem();
    let tag = stack.getOrCreateTag();
    if (honeCountApplied > 0) {
        tag.putInt("honing_count", honeCountApplied);
    }
    try {
        if (item.canGainHoneProgress(stack)) {
            let limit = item.getHoningLimit(stack);
            if (limit > 0) {
                let roll = randFloat(random);
                if (roll < 0.1) {
                    tag.putInt("honing_progress", 0);
                    tag.putBoolean("honing_available", true);
                } else if (roll < 0.42) {
                    let frac = 0.2 + randFloat(random) * 0.6;
                    let remaining = Math.max(1, Math.floor(limit * (1 - frac)));
                    tag.putInt("honing_progress", remaining);
                }
            }
        }
    } catch (e) {
        // Ignore if an addon modular item does not expose honing limits
    }

    updateTetraId(stack);
}

function stripEnchantments(stack) {
    let tag = stack.getOrCreateTag();
    tag.remove("Enchantments");
    tag.remove("StoredEnchantments");
}

function generateAffixTetraLoot(dimId, random) {
    let rarityIds = TETRA_DIMENSION_RARITIES[dimId];
    if (!rarityIds || rarityIds.length === 0) {
        rarityIds = ["apotheosis:common"];
    }
    let rarityId = rarityIds[random.nextInt(rarityIds.length)];
    let rarity = $RarityRegistry.INSTANCE.getValue(new $ResourceLocation(rarityId));
    if (!rarity) {
        rarityId = "apotheosis:common";
        rarity = $RarityRegistry.INSTANCE.getValue(new $ResourceLocation(rarityId));
    }
    if (!rarity) return null;

    let poolKey = getMaterialPoolKey(dimId);
    let pool = TETRA_MATERIALS[poolKey] || TETRA_MATERIALS.overworld;

    for (let attempt = 0; attempt < 5; attempt++) {
        let chosenType = pickWeighted(MODULAR_ITEM_WEIGHTS, random);
        if (!chosenType) return null;

        let stack = buildModularStack(chosenType.kind, chosenType.id, pool, random);
        if (!stack || stack.isEmpty()) continue;

        applyTetraExtras(stack, chosenType.kind, rarityId, random);

        // Verify Apotheosis classifies this assembled modular item into a valid category
        // BEFORE applying affixes so affixes always match its loot category.
        let category = $LootCategory.forItem(stack);
        if (!category || category.isNone()) continue;

        stack = $LootController.createLootItem(stack, category, rarity, random);
        if (!stack || stack.isEmpty()) continue;

        // Guarantee no enchantments and mark as Apotheosis chest loot.
        stripEnchantments(stack);
        stack.getOrCreateTag().putBoolean("apoth_rchest", true);
        return stack;
    }

    return null;
}

LootJS.modifiers((event) => {
    event
        .addLootTableModifier(/^minecraft:chests.*|.*chests.*|^twilightforest:structures.*/)
        .apply((ctxt) => {
            let player = ctxt.player;
            if (!player) return;

            let tableId = String(ctxt.getLootTableId());
            let chance = 0;
            let matched = false;

            for (let i = 0; i < TETRA_LOOT_RULES.length; i++) {
                if (TETRA_LOOT_RULES[i].regex.test(tableId)) {
                    chance = TETRA_LOOT_RULES[i].chance;
                    matched = true;
                    break;
                }
            }
            if (!matched) return;

            let random = ctxt.getRandom();
            if (randFloat(random) > chance) return;

            let level = ctxt.getLevel();
            let dimId = level ? String(level.dimension) : "minecraft:overworld";

            let lootStack = generateAffixTetraLoot(dimId, random);
            if (lootStack && !lootStack.isEmpty()) {
                ctxt.addLoot(LootEntry.of(lootStack));
            }
        });
});
