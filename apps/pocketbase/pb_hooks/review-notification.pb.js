/// <reference path="../pb_data/types.d.ts" />
onRecordAfterCreateSuccess((e) => {
  const productId = e.record.get("product_id");
  const userId = e.record.get("user_id");
  const rating = e.record.get("rating");
  const reviewText = e.record.get("review_text") || "(No text provided)";
  
  // Get product name
  let productName = "Unknown Product";
  try {
    const product = $app.findRecordById("products", productId);
    productName = product.get("name");
  } catch (err) {
    console.log("Could not find product for review notification");
    e.next();
    return;
  }
  
  // Get reviewer name
  let reviewerName = "Anonymous";
  let reviewerEmail = "";
  try {
    const user = $app.findRecordById("users", userId);
    reviewerName = user.get("name") || user.get("email");
    reviewerEmail = user.get("email");
  } catch (err) {
    console.log("Could not find user for review notification");
  }
  
  // Send notification to admin
  const adminEmail = $app.settings().meta.senderAddress;
  
  const message = new MailerMessage({
    from: {
      address: $app.settings().meta.senderAddress,
      name: $app.settings().meta.senderName
    },
    to: [{ address: adminEmail }],
    subject: "New Review for " + productName,
    html: "<h2>New Product Review</h2>" +
          "<p><strong>Product:</strong> " + productName + "</p>" +
          "<p><strong>Reviewer:</strong> " + reviewerName + " (" + reviewerEmail + ")</p>" +
          "<p><strong>Rating:</strong> " + rating + " / 5 stars</p>" +
          "<p><strong>Review:</strong></p>" +
          "<p>" + reviewText + "</p>" +
          "<p>Please review this submission in your admin panel.</p>"
  });
  
  $app.newMailClient().send(message);
  e.next();
}, "reviews");