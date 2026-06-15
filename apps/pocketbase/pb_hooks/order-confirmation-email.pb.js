/// <reference path="../pb_data/types.d.ts" />
onRecordAfterCreateSuccess((e) => {
  // Get order details
  const orderId = e.record.id;
  const userId = e.record.get("user_id");
  const createdAt = e.record.get("created");
  const items = e.record.get("items") || [];
  const shippingAddress = e.record.get("shipping_address") || {};
  const paymentMethod = e.record.get("payment_method") || "Not specified";
  const totalAmount = e.record.get("total_amount_inr") || 0;
  
  // Fetch user to get email
  let userEmail = "";
  try {
    const user = $app.findRecordById("users", userId);
    userEmail = user.get("email");
  } catch (err) {
    console.log("Could not find user email for order " + orderId);
    e.next();
    return;
  }
  
  // Calculate estimated delivery date (5-7 business days from now)
  const deliveryDate = new Date();
  let businessDays = 0;
  let currentDate = new Date(deliveryDate);
  while (businessDays < 6) {
    currentDate.setDate(currentDate.getDate() + 1);
    const dayOfWeek = currentDate.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      businessDays++;
    }
  }
  const estimatedDelivery = currentDate.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  
  // Format items list
  let itemsHtml = "<table style='width: 100%; border-collapse: collapse; margin: 15px 0;'>";
  itemsHtml += "<tr style='background-color: #f5f5f5; border-bottom: 1px solid #ddd;'>";
  itemsHtml += "<th style='padding: 10px; text-align: left;'>Product Name</th>";
  itemsHtml += "<th style='padding: 10px; text-align: center;'>Quantity</th>";
  itemsHtml += "<th style='padding: 10px; text-align: right;'>Price (₹)</th>";
  itemsHtml += "<th style='padding: 10px; text-align: right;'>Subtotal (₹)</th>";
  itemsHtml += "</tr>";
  
  let itemsTotal = 0;
  if (Array.isArray(items)) {
    items.forEach((item) => {
      const itemName = item.name || "Product";
      const itemPrice = parseFloat(item.price) || 0;
      const itemQty = parseInt(item.quantity) || 1;
      const itemSubtotal = itemPrice * itemQty;
      itemsTotal += itemSubtotal;
      itemsHtml += "<tr style='border-bottom: 1px solid #eee;'>";
      itemsHtml += "<td style='padding: 10px;'>" + itemName + "</td>";
      itemsHtml += "<td style='padding: 10px; text-align: center;'>" + itemQty + "</td>";
      itemsHtml += "<td style='padding: 10px; text-align: right;'>₹" + itemPrice.toFixed(2) + "</td>";
      itemsHtml += "<td style='padding: 10px; text-align: right;'>₹" + itemSubtotal.toFixed(2) + "</td>";
      itemsHtml += "</tr>";
    });
  }
  itemsHtml += "</table>";
  
  // Format shipping address
  const street = shippingAddress.street || "";
  const city = shippingAddress.city || "";
  const state = shippingAddress.state || "";
  const postalCode = shippingAddress.postal_code || "";
  const phone = shippingAddress.phone || "Not provided";
  const addressLine = street + ", " + city + ", " + state + " " + postalCode;
  
  // Format order date
  const orderDate = new Date(createdAt).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
  
  // Create email message
  const message = new MailerMessage({
    from: {
      address: $app.settings().meta.senderAddress,
      name: $app.settings().meta.senderName
    },
    to: [{ address: userEmail }],
    subject: "Order Confirmation #" + orderId,
    html: "<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;'>" +
          "<h2 style='color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;'>Order Confirmation</h2>" +
          "<p style='color: #666;'>Thank you for your order! Here are your order details:</p>" +
          "<div style='background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;'>" +
          "<p><strong>Order ID:</strong> " + orderId + "</p>" +
          "<p><strong>Order Date:</strong> " + orderDate + "</p>" +
          "</div>" +
          "<h3 style='color: #333; margin-top: 20px;'>Items Ordered:</h3>" +
          itemsHtml +
          "<div style='background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;'>" +
          "<h3 style='color: #333; margin-top: 0;'>Shipping Address:</h3>" +
          "<p style='margin: 5px 0;'>" + addressLine + "</p>" +
          "<p style='margin: 5px 0;'><strong>Phone:</strong> " + phone + "</p>" +
          "</div>" +
          "<div style='background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 15px 0;'>" +
          "<h3 style='color: #333; margin-top: 0;'>Order Summary:</h3>" +
          "<p style='margin: 5px 0;'><strong>Payment Method:</strong> " + paymentMethod + "</p>" +
          "<p style='margin: 5px 0; font-size: 18px; color: #007bff;'><strong>Total Amount:</strong> ₹" + totalAmount.toFixed(2) + "</p>" +
          "</div>" +
          "<div style='background-color: #e8f5e9; padding: 15px; border-radius: 5px; margin: 15px 0; border-left: 4px solid #4caf50;'>" +
          "<p style='margin: 0; color: #2e7d32;'><strong>Estimated Delivery:</strong> " + estimatedDelivery + " (5-7 business days)</p>" +
          "</div>" +
          "<p style='color: #666; margin-top: 20px;'>We will notify you once your order is shipped. If you have any questions, please contact our support team.</p>" +
          "<p style='color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #eee; padding-top: 15px;'>This is an automated email. Please do not reply to this email.</p>" +
          "</div>"
  });
  
  // Send email
  try {
    $app.newMailClient().send(message);
  } catch (err) {
    console.log("Failed to send order confirmation email: " + err.message);
  }
  
  e.next();
}, "orders");