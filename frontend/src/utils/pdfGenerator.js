import { jsPDF } from 'jspdf';

export const generateTicketPDF = (booking) => {
  const doc = new jsPDF();

  // Header
  doc.setFillColor(59, 130, 246);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text('TOUR BOOKING TICKET', 105, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.text('Your Adventure Awaits!', 105, 30, { align: 'center' });

  // Reset text color
  doc.setTextColor(0, 0, 0);

  // Booking ID
  doc.setFontSize(16);
  doc.setFont(undefined, 'bold');
  doc.text(`Booking ID: ${booking.bookingId}`, 20, 55);

  // Tour Details
  doc.setFontSize(12);
  doc.setFont(undefined, 'normal');
  doc.text('Tour Details:', 20, 70);
  doc.setFont(undefined, 'bold');
  doc.text(booking.tour.title, 20, 80);
  doc.setFont(undefined, 'normal');

  // Booking Information
  doc.text(`Travelers: ${booking.travelers}`, 20, 95);
  doc.text(
    `Date: ${new Date(booking.bookingDate).toLocaleDateString()}`,
    20,
    105
  );
  doc.text(`Duration: ${booking.tour.duration} days`, 20, 115);

  // Customer Info
  doc.text('Customer Information:', 20, 135);
  doc.text(`Name: ${booking.customerInfo.name}`, 20, 145);
  doc.text(`Email: ${booking.customerInfo.email}`, 20, 155);
  doc.text(`Phone: ${booking.customerInfo.phone}`, 20, 165);

  // Price Details
  doc.text('Payment Details:', 20, 185);
  doc.text(`Total Price: $${booking.totalPrice}`, 20, 195);
  if (booking.discount > 0) {
    doc.text(`Discount: -$${booking.discount}`, 20, 205);
    doc.setFont(undefined, 'bold');
    doc.text(`Final Price: $${booking.finalPrice}`, 20, 215);
  } else {
    doc.setFont(undefined, 'bold');
    doc.text(`Final Price: $${booking.finalPrice}`, 20, 205);
  }

  // Status
  doc.setFont(undefined, 'normal');
  doc.text(
    `Status: ${booking.status.toUpperCase()}`,
    20,
    booking.discount > 0 ? 230 : 220
  );

  // Footer
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(
    'Thank you for booking with us! Have a wonderful journey.',
    105,
    270,
    { align: 'center' }
  );
  doc.text('For support, contact: support@tourbooking.com', 105, 280, {
    align: 'center',
  });

  // Save the PDF
  doc.save(`ticket-${booking.bookingId}.pdf`);
};
