ServerEvents.recipes((event) => {
    event.smelting("oritech:raw_silicon", "#forge:dusts/quartz");
    event.smelting("oritech:raw_silicon", "#forge:gems/quartz");
    event.smelting(
        "mekanism:salt",
        Ingredient.of("galosphere:pink_salt")
            .or("galosphere:rose_pink_salt")
            .or("galosphere:pastel_pink_salt"),
    );
});
