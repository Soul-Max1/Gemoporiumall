/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("jewellery_products");

  const record0 = new Record(collection);
    record0.set("name", "Diamond Ring");
    record0.set("price_inr", 45000);
    record0.set("stock", 10);
    record0.set("rating", 4.8);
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
    record1.set("name", "Gold Necklace");
    record1.set("price_inr", 35000);
    record1.set("stock", 15);
    record1.set("rating", 4.7);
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
    record2.set("name", "Pearl Earrings");
    record2.set("price_inr", 18000);
    record2.set("stock", 20);
    record2.set("rating", 4.9);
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
    record3.set("name", "Emerald Bracelet");
    record3.set("price_inr", 28000);
    record3.set("stock", 8);
    record3.set("rating", 4.6);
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
    record4.set("name", "Sapphire Pendant");
    record4.set("price_inr", 32000);
    record4.set("stock", 12);
    record4.set("rating", 4.8);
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