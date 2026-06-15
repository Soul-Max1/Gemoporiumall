/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("gemstones");

  const record0 = new Record(collection);
    record0.set("name", "Natural Ruby");
    record0.set("description", "Premium natural ruby gemstone");
    record0.set("price", 25000);
    record0.set("category", "gemstones");
    record0.set("gemstone_type", "Ruby");
    record0.set("stock_quantity", 8);
    record0.set("rating", 4.9);
    record0.set("reviews_count", 10);
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record1 = new Record(collection);
    record1.set("name", "Blue Sapphire");
    record1.set("description", "Deep blue sapphire with excellent clarity");
    record1.set("price", 22000);
    record1.set("category", "gemstones");
    record1.set("gemstone_type", "Sapphire");
    record1.set("stock_quantity", 12);
    record1.set("rating", 4.8);
    record1.set("reviews_count", 14);
  try {
    app.save(record1);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record2 = new Record(collection);
    record2.set("name", "Emerald Stone");
    record2.set("description", "Vibrant emerald gemstone for jewelry");
    record2.set("price", 20000);
    record2.set("category", "gemstones");
    record2.set("gemstone_type", "Emerald");
    record2.set("stock_quantity", 15);
    record2.set("rating", 4.7);
    record2.set("reviews_count", 11);
  try {
    app.save(record2);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record3 = new Record(collection);
    record3.set("name", "Diamond 1 Carat");
    record3.set("description", "1 carat certified diamond with VS1 clarity");
    record3.set("price", 40000);
    record3.set("category", "gemstones");
    record3.set("gemstone_type", "Diamond");
    record3.set("stock_quantity", 5);
    record3.set("rating", 5.0);
    record3.set("reviews_count", 8);
  try {
    app.save(record3);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record4 = new Record(collection);
    record4.set("name", "Topaz Stone");
    record4.set("description", "Golden topaz gemstone with warm glow");
    record4.set("price", 12000);
    record4.set("category", "gemstones");
    record4.set("gemstone_type", "Topaz");
    record4.set("stock_quantity", 20);
    record4.set("rating", 4.6);
    record4.set("reviews_count", 9);
  try {
    app.save(record4);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})