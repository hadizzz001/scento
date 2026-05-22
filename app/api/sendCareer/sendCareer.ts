"use server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendCareer = async (formData: FormData) => {
  const fullname = formData.get("fullname")?.toString() || "";
  const email = formData.get("email")?.toString() || "";
  const phone = formData.get("phone")?.toString() || "";
  const address = formData.get("address")?.toString() || "";
  const message = formData.get("message")?.toString() || "";
  const cvUrls = formData.get("cvUrls")?.toString() || "";

  const urls = cvUrls ? cvUrls.split(",") : [];
  const cvLinks = urls.map((u, i) => `CV ${i + 1}: ${u}`).join("\n");

  const html = `
    <h2>New Career Application</h2>
    <p><strong>Name:</strong> ${fullname}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Address:</strong> ${address || "-"}</p>
    <p><strong>Message:</strong> ${message || "-"}</p>
    <h3>CV / Documents:</h3>
    <ul>
      ${urls.map((u) => `<li><a href="${u}" target="_blank">${u}</a></li>`).join("")}
    </ul>
  `;

  await resend.emails.send({
    from: "info@scentodiitalia.com", 
    to: "info@scentodiitalia.com",
    subject: "New Career Application - SCENTO D'ITALIA",
    text:
      "New Career Application\n" +
      "Name: " + fullname + "\n" +
      "Email: " + email + "\n" +
      "Phone: " + phone + "\n" +
      "Address: " + address + "\n" +
      "Message: " + message + "\n\n" +
      cvLinks,
    html,
  });
};
