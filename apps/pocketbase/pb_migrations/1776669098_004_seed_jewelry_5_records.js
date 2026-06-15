/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("jewelry");

  const record0 = new Record(collection);
    record0.set("name", "Diamond Ring");
    record0.set("description", "Exquisite diamond ring with premium cut");
    record0.set("price", 45000);
    record0.set("category", "rings");
    record0.set("gemstone_type", "Diamond");
    record0.set("stock_quantity", 15);
    record0.set("rating", 4.8);
    record0.set("reviews_count", 24);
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
    record1.set("description", "18K gold necklace with elegant design");
    record1.set("price", 35000);
    record1.set("category", "necklaces");
    record1.set("gemstone_type", "Gold");
    record1.set("stock_quantity", 20);
    record1.set("rating", 4.7);
    record1.set("reviews_count", 18);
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
    record2.set("description", "Lustrous pearl earrings for special occasions");
    record2.set("price", 18000);
    record2.set("category", "earrings");
    record2.set("gemstone_type", "Pearl");
    record2.set("stock_quantity", 30);
    record2.set("rating", 4.6);
    record2.set("reviews_count", 12);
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
    record3.set("description", "Beautiful emerald bracelet with gold setting");
    record3.set("price", 28000);
    record3.set("category", "bracelets");
    record3.set("gemstone_type", "Emerald");
    record3.set("stock_quantity", 10);
    record3.set("rating", 4.9);
    record3.set("reviews_count", 15);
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
    record4.set("description", "Royal blue sapphire pendant with diamond accents");
    record4.set("price", 32000);
    record4.set("category", "necklaces");
    record4.set("gemstone_type", "Sapphire");
    record4.set("stock_quantity", 12);
    record4.set("rating", 4.8);
    record4.set("reviews_count", 20);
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