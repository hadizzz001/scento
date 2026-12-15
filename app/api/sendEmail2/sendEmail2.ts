"use server";
import { Resend } from "resend";
import { redirect } from 'next/navigation';
import { money, unitPrice } from '../../lib/money';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail2 = async (formData: FormData) => {
  const email = formData.get("email");
  const fname = formData.get("fname");
  const lname = formData.get("lname");
  const phone = formData.get("phone");
  const address = formData.get("address");
  const country = formData.get("country");
  const city = formData.get("city");
  const apt = formData.get("apt");
  const itemsJSON = formData.get("items"); // should be a JSON stringified array
  const subtotal = formData.get("subtotal");
  const delivery = formData.get("delivery");
  const total = formData.get("total");

  let items = [];

  try {
    items = JSON.parse(itemsJSON); // must be a valid array from the client
  } catch (error) {
    console.error("Invalid JSON for items:", error);
  }

  const message = `
*Customer Information:*
Email: ${email}
Name: ${fname} ${lname} 
Phone: ${phone}
Country: ${country}
City: ${city}
Apt-Floor: ${apt}
Address: ${address}

*Order Details:*
${items.map((item: any, index: number) => `
  Item ${index + 1}:
  - SDI code: ${item.sku || 'NOT FOUND - check product'}
  - Name: ${item.title}
  - Quantity: ${item.quantity}${Array.isArray(item.perTeStaff) && item.perTeStaff.length ? `
  - Per Te fragrances:
${item.perTeStaff.map((l: string, i: number) => `      ${i + 1}. ${l}`).join('\n')}` : ''}
  - Price: $${money(unitPrice(item))}
  - Color: ${item.selectedColor}
  - Size: ${item.selectedSize}
  - Image: ${item.img[0]}
`).join('\n')}

Subtotal: $${Number(subtotal).toFixed(2)}
Delivery fee: $${delivery}
*Total Amount:* $${total}
  `;

  await resend.emails.send({
    from: "info@scentodiitalia.com",
    to: "info@scentodiitalia.com", 
    subject: "New Order from Website",
    text: message,
  });

};
