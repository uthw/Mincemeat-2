ServerEvents.recipes((event) => {
    let shutterMaterials = [
        "acacia",
        "andesite",
        "birch",
        "cherry",
        "crimson",
        "dark_oak",
        "diorite",
        "granite",
        "jungle",
        "mangrove",
        "oak",
        "spruce",
        "warped"
    ];

    shutterMaterials.forEach((mat) => {
        event.replaceInput(
            { id: `mcwwindows:${mat}_louvered_shutter` },
            `minecraft:${mat}_slab`,
            `quark:${mat}_vertical_slab`
        );
    });

    let everycompShutters = [
        ["everycomp:mcw/alexscaves/pewen_louvered_shutter", "alexscaves:pewen_slab", "v_slab_compat:alexscaves/pewen_vertical_slab"],
        ["everycomp:mcw/alexscaves/thornwood_louvered_shutter", "alexscaves:thornwood_slab", "v_slab_compat:alexscaves/thornwood_vertical_slab"],
        ["everycomp:mcw/architects_palette/twisted_louvered_shutter", "architects_palette:twisted_slab", "architects_palette:twisted_vertical_slab"],
        ["everycomp:mcw/ars_nouveau/archwood_louvered_shutter", "ars_nouveau:archwood_slab", "v_slab_compat:ars_nouveau/archwood_vertical_slab"],
        ["everycomp:mcw/atmospheric/aspen_louvered_shutter", "atmospheric:aspen_slab", "v_slab_compat:atmospheric/aspen_vertical_slab"],
        ["everycomp:mcw/atmospheric/grimwood_louvered_shutter", "atmospheric:grimwood_slab", "v_slab_compat:atmospheric/grimwood_vertical_slab"],
        ["everycomp:mcw/atmospheric/kousa_louvered_shutter", "atmospheric:kousa_slab", "v_slab_compat:atmospheric/kousa_vertical_slab"],
        ["everycomp:mcw/atmospheric/laurel_louvered_shutter", "atmospheric:laurel_slab", "v_slab_compat:atmospheric/laurel_vertical_slab"],
        ["everycomp:mcw/atmospheric/morado_louvered_shutter", "atmospheric:morado_slab", "v_slab_compat:atmospheric/morado_vertical_slab"],
        ["everycomp:mcw/atmospheric/rosewood_louvered_shutter", "atmospheric:rosewood_slab", "v_slab_compat:atmospheric/rosewood_vertical_slab"],
        ["everycomp:mcw/atmospheric/yucca_louvered_shutter", "atmospheric:yucca_slab", "v_slab_compat:atmospheric/yucca_vertical_slab"],
        ["everycomp:mcw/autumnity/maple_louvered_shutter", "autumnity:maple_slab", "v_slab_compat:autumnity/maple_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/baobab_louvered_shutter", "biomeswevegone:baobab_slab", "v_slab_compat:biomeswevegone/baobab_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/blue_enchanted_louvered_shutter", "biomeswevegone:blue_enchanted_slab", "v_slab_compat:biomeswevegone/blue_enchanted_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/cika_louvered_shutter", "biomeswevegone:cika_slab", "v_slab_compat:biomeswevegone/cika_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/cypress_louvered_shutter", "biomeswevegone:cypress_slab", "v_slab_compat:biomeswevegone/cypress_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/ebony_louvered_shutter", "biomeswevegone:ebony_slab", "v_slab_compat:biomeswevegone/ebony_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/fir_louvered_shutter", "biomeswevegone:fir_slab", "v_slab_compat:biomeswevegone/fir_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/florus_louvered_shutter", "biomeswevegone:florus_slab", "v_slab_compat:biomeswevegone/florus_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/green_enchanted_louvered_shutter", "biomeswevegone:green_enchanted_slab", "v_slab_compat:biomeswevegone/green_enchanted_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/ironwood_louvered_shutter", "biomeswevegone:ironwood_slab", "v_slab_compat:biomeswevegone/ironwood_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/jacaranda_louvered_shutter", "biomeswevegone:jacaranda_slab", "v_slab_compat:biomeswevegone/jacaranda_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/palm_louvered_shutter", "biomeswevegone:palm_slab", "v_slab_compat:biomeswevegone/palm_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/pine_louvered_shutter", "biomeswevegone:pine_slab", "v_slab_compat:biomeswevegone/pine_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/rainbow_eucalyptus_louvered_shutter", "biomeswevegone:rainbow_eucalyptus_slab", "v_slab_compat:biomeswevegone/rainbow_eucalyptus_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/redwood_louvered_shutter", "biomeswevegone:redwood_slab", "v_slab_compat:biomeswevegone/redwood_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/skyris_louvered_shutter", "biomeswevegone:skyris_slab", "v_slab_compat:biomeswevegone/skyris_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/white_mangrove_louvered_shutter", "biomeswevegone:white_mangrove_slab", "v_slab_compat:biomeswevegone/white_mangrove_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/willow_louvered_shutter", "biomeswevegone:willow_slab", "v_slab_compat:biomeswevegone/willow_vertical_slab"],
        ["everycomp:mcw/biomeswevegone/zelkova_louvered_shutter", "biomeswevegone:zelkova_slab", "v_slab_compat:biomeswevegone/zelkova_vertical_slab"],
        ["everycomp:mcw/caverns_and_chasms/azalea_louvered_shutter", "caverns_and_chasms:azalea_slab", "v_slab_compat:caverns_and_chasms/azalea_vertical_slab"],
        ["everycomp:mcw/ecologics/azalea_louvered_shutter", "ecologics:azalea_slab", "v_slab_compat:ecologics/azalea_vertical_slab"],
        ["everycomp:mcw/ecologics/coconut_louvered_shutter", "ecologics:coconut_slab", "v_slab_compat:ecologics/coconut_vertical_slab"],
        ["everycomp:mcw/ecologics/flowering_azalea_louvered_shutter", "ecologics:flowering_azalea_slab", "v_slab_compat:ecologics/flowering_azalea_vertical_slab"],
        ["everycomp:mcw/ecologics/walnut_louvered_shutter", "ecologics:walnut_slab", "v_slab_compat:ecologics/walnut_vertical_slab"],
        ["everycomp:mcw/environmental/plum_louvered_shutter", "environmental:plum_slab", "v_slab_compat:environmental/plum_vertical_slab"],
        ["everycomp:mcw/environmental/wisteria_louvered_shutter", "environmental:wisteria_slab", "v_slab_compat:environmental/wisteria_vertical_slab"],
        ["everycomp:mcw/forbidden_arcanus/aurum_louvered_shutter", "forbidden_arcanus:aurum_slab", "v_slab_compat:forbidden_arcanus/aurum_vertical_slab"],
        ["everycomp:mcw/forbidden_arcanus/edelwood_louvered_shutter", "forbidden_arcanus:edelwood_slab", "v_slab_compat:forbidden_arcanus/edelwood_vertical_slab"],
        ["everycomp:mcw/forbidden_arcanus/fungyss_louvered_shutter", "forbidden_arcanus:fungyss_slab", "v_slab_compat:forbidden_arcanus/fungyss_vertical_slab"],
        ["everycomp:mcw/hexerei/mahogany_louvered_shutter", "hexerei:mahogany_slab", "v_slab_compat:hexerei/mahogany_vertical_slab"],
        ["everycomp:mcw/hexerei/willow_louvered_shutter", "hexerei:willow_slab", "v_slab_compat:hexerei/willow_vertical_slab"],
        ["everycomp:mcw/hexerei/witch_hazel_louvered_shutter", "hexerei:witch_hazel_slab", "v_slab_compat:hexerei/witch_hazel_vertical_slab"],
        ["everycomp:mcw/infernalexp/luminous_louvered_shutter", "infernalexp:luminous_planks_slab", "v_slab_compat:infernalexp/luminous_planks_vertical_slab"],
        ["everycomp:mcw/integrateddynamics/menril_louvered_shutter", "integrateddynamics:menril_slab", "v_slab_compat:integrateddynamics/menril_vertical_slab"],
        ["everycomp:mcw/malum/runewood_louvered_shutter", "malum:runewood_planks_slab", "v_slab_compat:malum/runewood_planks_vertical_slab"],
        ["everycomp:mcw/malum/soulwood_louvered_shutter", "malum:soulwood_planks_slab", "v_slab_compat:malum/soulwood_planks_vertical_slab"],
        ["everycomp:mcw/mynethersdelight/powdery_louvered_shutter", "mynethersdelight:powdery_slab", "v_slab_compat:mynethersdelight/powdery_vertical_slab"],
        ["everycomp:mcw/outer_end/azure_louvered_shutter", "outer_end:azure_slab", "v_slab_compat:outer_end/azure_vertical_slab"],
        ["everycomp:mcw/quark/ancient_louvered_shutter", "quark:ancient_planks_slab", "quark:ancient_planks_vertical_slab"],
        ["everycomp:mcw/quark/azalea_louvered_shutter", "quark:azalea_planks_slab", "quark:azalea_planks_vertical_slab"],
        ["everycomp:mcw/quark/blossom_louvered_shutter", "quark:blossom_planks_slab", "quark:blossom_planks_vertical_slab"],
        ["everycomp:mcw/thermal/rubberwood_louvered_shutter", "thermal:rubberwood_slab", "v_slab_compat:thermal/rubberwood_vertical_slab"],
        ["everycomp:mcw/upgrade_aquatic/driftwood_louvered_shutter", "upgrade_aquatic:driftwood_slab", "v_slab_compat:upgrade_aquatic/driftwood_vertical_slab"],
        ["everycomp:mcw/upgrade_aquatic/river_louvered_shutter", "upgrade_aquatic:river_slab", "v_slab_compat:upgrade_aquatic/river_vertical_slab"],
        ["everycomp:mcw/windswept/chestnut_louvered_shutter", "windswept:chestnut_slab", "v_slab_compat:windswept/chestnut_vertical_slab"],
        ["everycomp:mcw/windswept/holly_louvered_shutter", "windswept:holly_slab", "v_slab_compat:windswept/holly_vertical_slab"],
        ["everycomp:mcw/windswept/pine_louvered_shutter", "windswept:pine_slab", "v_slab_compat:windswept/pine_vertical_slab"]
    ];

    everycompShutters.forEach(([shutter, slab, verticalSlab]) => {
        event.replaceInput({ output: shutter }, slab, verticalSlab);
    });
});
