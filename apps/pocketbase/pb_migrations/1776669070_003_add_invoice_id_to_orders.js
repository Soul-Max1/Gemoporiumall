/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const invoicesCollection = app.findCollectionByNameOrId("invoices");
  const collection = app.findCollectionByNameOrId("orders");

  const existing = collection.fields.getByName("invoice_id");
  if (existing) {
    if (existing.type === "relation") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("invoice_id"); // exists with wrong type, remove first
  }

  collection.fields.add(new RelationField({
    name: "invoice_id",
    collectionId: invoicesCollection.id
  }));

  return app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId("orders");
    collection.fields.removeByName("invoice_id");
    return app.save(collection);
  } catch (e) {
    if (e.message.includes("no rows in result set")) {
      console.log("Collection not found, skipping revert");
      return;
    }
    throw e;
  }
})