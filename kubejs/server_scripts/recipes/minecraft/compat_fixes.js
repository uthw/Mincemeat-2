ServerEvents.recipes((event) => {
    event.remove({ id: "minecraft:stick" });
    event.shaped("4x minecraft:stick", ["   ", " A ", " A "], {
        A: Ingredient.of("#minecraft:planks").subtract("@blue_skies"),
    });

    event.shaped("16x minecraft:stick", ["   ", " A ", " A "], {
        A: Ingredient.of("#minecraft:logs").subtract("#forge:stripped_logs"),
    });

    event.remove({ id: "starcatcher:starcaught_fish_from_common" });
    event.shapeless("starcatcher:starcaught_fish", [
        Ingredient.of("starcatcher:starcaught_fishable").subtract(
            /starcatcher:(livid_bamboo|obsidian_crab|sculkfish|sunflower_carp)/,
        ),
    ]);

    event.remove({ id: "biomeswevegone:wreath" });
    event.shaped("biomeswevegone:wreath", [" A ", "A A", " A "], {
        A: Ingredient.of("#minecraft:leaves").subtract("@minecells"),
    });

    event.remove({ id: "spartanweaponry:wooden_club" });
    event.shaped("spartanweaponry:wooden_club", [" A ", "A  ", "   "], {
        A: Ingredient.of("#minecraft:logs")
            .subtract("#botania:dreamwood_logs")
            .subtract("#botania:livingwood_logs")
    });

    event.remove({ id: "enderio:wood_gear" });
    event.shaped("enderio:wood_gear", [" S ", "SPS", " S "], {
        S: "#forge:rods/wooden",
        P: "#minecraft:planks",
    });

    event.remove({ id: "enderio:wood_gear_corner" });
    event.shaped("enderio:wood_gear", ["S S", " P ", "S S"], {
        S: "#forge:rods/wooden",
        P: "#minecraft:planks",
    });

    event.remove({ id: "decorative_blocks:lattice" });
    event.shaped("decorative_blocks:lattice", [" S ", "SMS", " S "], {
        S: "minecraft:stick",
        M: "#forge:rods/wooden",
    });

    event.remove({ id: "minecraft:slime_block" });
    event.shaped("minecraft:slime_block", ["SSS", "SSS", "SSS"], {
        S: Ingredient.of("#forge:slimeballs").subtract("undergarden:goo_ball"),
    });

    event.remove({ id: "minecraft:snow" });
    event.shaped("4x minecraft:snow", ["##"], {
        "#": "minecraft:snow_block",
    });
});
