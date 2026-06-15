/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("gemstones_products");

  const record0 = new Record(collection);
    record0.set("name", "Natural Ruby");
    record0.set("price_inr", 25000);
    record0.set("stock", 10);
    record0.set("rating", 4.7);
    record0.set("reviews_count", 0);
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
    record1.set("price_inr", 22000);
    record1.set("stock", 14);
    record1.set("rating", 4.8);
    record1.set("reviews_count", 0);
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
    record2.set("price_inr", 20000);
    record2.set("stock", 16);
    record2.set("rating", 4.6);
    record2.set("reviews_count", 0);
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
    record3.set("price_inr", 40000);
    record3.set("stock", 6);
    record3.set("rating", 4.9);
    record3.set("reviews_count", 0);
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
    record4.set("price_inr", 12000);
    record4.set("stock", 18);
    record4.set("rating", 4.5);
    record4.set("reviews_count", 0);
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