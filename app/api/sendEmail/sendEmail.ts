"use server";
import { redirect } from 'next/navigation';
import { sendMail } from '../../lib/email';

export const sendEmail = async (formData: FormData) => {
    const firstname = formData.get("firstname");
    const lastname = formData.get("lastname");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");


    if (firstname != null) {
        await sendMail({
            to: "info@scentodiitalia.com",
            subject: "New message from your website customer",
            text: "Name: " + firstname + " " + lastname + "\nEmail:" + email + "\nPhone:" + phone + "\n" + message,
        })
        redirect('/thank');
    } else {
        await sendMail({
            to: email + "",
            subject: "Offer code from SCENTO D’ITALIA",
            text: "Thanks you for subscribing with SCENTO D’ITALIA your code is: Abcd12345",
        })
    }


}

