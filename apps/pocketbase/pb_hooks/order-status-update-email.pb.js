/// <reference path="../pb_data/types.d.ts" />
onRecordAfterUpdateSuccess((e) => {
  const original = e.record.original();
  const oldStatus = original.get("order_status");
  const newStatus = e.record.get("order_status");
  
  // Only send email if status actually changed
  if (oldStatus === newStatus) {
    e.next();
    return;
  }
  
  const orderNumber = e.record.get("order_number");
  const trackingNumber = e.record.get("tracking_number");
  
  // Get user email
  const userId = e.record.get("user_id");
  let userEmail = "";
  try {
    const user = $app.findRecordById("users", userId);
    userEmail = user.get("email");
  } catch (err) {
    console.log("Could not find user email for order status update");
    e.next();
    return;
  }
  
  if (!userEmail) {
    e.next();
    return;
  }
  
  let statusMessage = "";
  switch(newStatus) {
    case "processing":
      statusMessage = "Your order is being processed and will be shipped soon.";
      break;
    case "shipped":
      statusMessage = "Your order has been shipped!";
      break;
    case "delivered":
      statusMessage = "Your order has been delivered. Thank you for your purchase!";
      break;
    case "cancelled":
      statusMessage = "Your order has been cancelled.";
      break;
    default:
      statusMessage = "Your order status has been updated to: " + newStatus;
  }
  
  let trackingHtml = "";
  if (trackingNumber) {
    trackingHtml = "<p><strong>Tracking Number:</strong> " + trackingNumber + "</p>";
  }
  
  const message = new MailerMessage({
    from: {
      address: $app.settings().meta.senderAddress,
      name: $app.settings().meta.senderName
    },
    to: [{ address: userEmail }],
    subject: "Order #" + orderNumber + " - Status Update",
    html: "<h2>Order Status Update</h2>" +
          "<p><strong>Order Number:</strong> " + orderNumber + "</p>" +
          "<p><strong>New Status:</strong> " + newStatus.charAt(0).toUpperCase() + newStatus.slice(1) + "</p>" +
          "<p>" + statusMessage + "</p>" +
          trackingHtml +
          "<p>If you have any questions, please contact our support team.</p>"
  });
  
  $app.newMailClient().send(message);
  e.next();
}, "orders");