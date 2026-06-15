/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("products");

  const record0 = new Record(collection);
    record0.set("name", "Teardrop Rhodium Plated 925 Sterling Silver Earrings");
    record0.set("price", 2899);
    record0.set("category", "Silver Jewelry");
    record0.set("description", "Beautiful teardrop shaped rhodium plated sterling silver earrings");
    record0.set("stock_quantity", 50);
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
    record1.set("name", "The Dancing Ocean Heart Rhodium Plated Necklace");
    record1.set("price", 3599);
    record1.set("category", "Gold Jewelry");
    record1.set("description", "Elegant heart pendant necklace with rhodium plating");
    record1.set("stock_quantity", 30);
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
    record2.set("name", "The Sea Flower Silver Rose Gold Plated Necklace");
    record2.set("price", 1999);
    record2.set("category", "Silver Jewelry");
    record2.set("description", "Delicate flower pendant necklace with rose gold plating");
    record2.set("stock_quantity", 40);
  try {
    app.save(record2);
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