import { Resend } from 'resend';

// Every email of the website is sent from this address.
const SENDER = 'noreply@scentomail.noreplynoreply.online';

// Sends one email. The Resend key (RESEND_API_KEY) is only on Netlify, never in this
// project: Resend blocks a key that reaches GitHub. If an email can't be sent, the
// customer's page still works and the reason is in the Netlify function log.
export async function sendMail(message) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({ ...message, from: SENDER });
    if (error) throw error;
  } catch (error) {
    console.error('Email not sent:', error.message);
  }
}
