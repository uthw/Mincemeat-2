// This script reimplements certain Starcatcher recipes through KubeJS to fix a crash that happens otherwise
const $Starcatcher = Java.loadClass("com.wdiscute.starcatcher.Starcatcher");
const $Modifier = Java.loadClass("com.wdiscute.starcatcher.modifiers.Modifier");
const $IncreaseChanceModifier = Java.loadClass(
    "com.wdiscute.starcatcher.modifiers.catchmodifiers.IncreaseChanceModifier",
);

ServerEvents.recipes((event) => {
    event.remove({ id: "starcatcher:rod_from_vanilla" });
    event.shapeless("starcatcher:starcatcher_rod", [
        "minecraft:fishing_rod",
        "#starcatcher:hooks",
        "#starcatcher:bobbers",
    ]);

    event.remove({ id: "starcatcher:starcatcher_rod" });
    event.shaped("starcatcher:starcatcher_rod", ["  A", " AB", "ACD"], {
        A: "minecraft:stick",
        B: "minecraft:string",
        C: "#starcatcher:hooks",
        D: "#starcatcher:bobbers",
    });

    let boatTypes = [
        "acacia",
        "birch",
        "cherry",
        "dark_oak",
        "jungle",
        "mangrove",
        "oak",
        "spruce",
    ];
    boatTypes.forEach((type) => {
        event.remove({ id: `starcatcher:${type}_tackle_box_boat` });
        event.shapeless(`starcatcher:${type}_tackle_box_boat`, [
            `minecraft:${type}_boat`,
            "#starcatcher:tackle_boxes",
        ]);
    });

    event.remove({ id: "starcatcher:bamboo_tackle_box_boat" });
    event.shapeless("starcatcher:bamboo_tackle_box_boat", [
        "minecraft:bamboo_raft",
        "#starcatcher:tackle_boxes",
    ]);

    event.remove({ id: "starcatcher:almighty_worm" });
    event.shapeless("starcatcher:almighty_worm", ["4x starcatcher:worm"]);

    event.remove({ id: "starcatcher:seeking_worm" });
    event.shapeless("starcatcher:seeking_worm", ["4x starcatcher:almighty_worm"]);

    event.remove({ id: "starcatcher:targeted_bait" });
    event.remove({ id: "starcatcher:bottled_letter" });
    
    event.remove({ id: "starcatcher:seagrass_from_dried_seaweed" });
    event.shapeless("minecraft:seagrass", [
        "starcatcher:dried_seaweed",
        Item.of("minecraft:potion", '{Potion:"minecraft:water"}'),
    ]);

});
