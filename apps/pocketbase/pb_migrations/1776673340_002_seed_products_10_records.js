/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("products");

  const record0 = new Record(collection);
    record0.set("name", "Diamond Ring");
    record0.set("price", 45000);
    record0.set("description", "Elegant solitaire diamond ring");
    record0.set("category", "Jewelry");
    record0.set("stock_quantity", 10);
    record0.set("rating", 0);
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
    record1.set("price", 35000);
    record1.set("description", "22K gold chain necklace");
    record1.set("category", "Jewelry");
    record1.set("stock_quantity", 15);
    record1.set("rating", 0);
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
    record2.set("price", 18000);
    record2.set("description", "Lustrous pearl drop earrings");
    record2.set("category", "Jewelry");
    record2.set("stock_quantity", 20);
    record2.set("rating", 0);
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
    record3.set("price", 28000);
    record3.set("description", "Precious emerald bracelet");
    record3.set("category", "Jewelry");
    record3.set("stock_quantity", 8);
    record3.set("rating", 0);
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
    record4.set("price", 32000);
    record4.set("description", "Blue sapphire pendant");
    record4.set("category", "Jewelry");
    record4.set("stock_quantity", 12);
    record4.set("rating", 0);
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

  const record5 = new Record(collection);
    record5.set("name", "Natural Ruby");
    record5.set("price", 25000);
    record5.set("description", "Premium natural ruby stone");
    record5.set("category", "Gemstones");
    record5.set("stock_quantity", 10);
    record5.set("rating", 0);
    record5.set("reviews_count", 0);
  try {
    app.save(record5);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record6 = new Record(collection);
    record6.set("name", "Blue Sapphire");
    record6.set("price", 22000);
    record6.set("description", "Certified blue sapphire");
    record6.set("category", "Gemstones");
    record6.set("stock_quantity", 14);
    record6.set("rating", 0);
    record6.set("reviews_count", 0);
  try {
    app.save(record6);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record7 = new Record(collection);
    record7.set("name", "Emerald Stone");
    record7.set("price", 20000);
    record7.set("description", "Natural emerald gemstone");
    record7.set("category", "Gemstones");
    record7.set("stock_quantity", 16);
    record7.set("rating", 0);
    record7.set("reviews_count", 0);
  try {
    app.save(record7);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record8 = new Record(collection);
    record8.set("name", "Diamond (1 Carat)");
    record8.set("price", 40000);
    record8.set("description", "1 carat certified diamond");
    record8.set("category", "Gemstones");
    record8.set("stock_quantity", 6);
    record8.set("rating", 0);
    record8.set("reviews_count", 0);
  try {
    app.save(record8);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }

  const record9 = new Record(collection);
    record9.set("name", "Topaz Stone");
    record9.set("price", 12000);
    record9.set("description", "Golden topaz gemstone");
    record9.set("category", "Gemstones");
    record9.set("stock_quantity", 18);
    record9.set("rating", 0);
    record9.set("reviews_count", 0);
  try {
    app.save(record9);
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