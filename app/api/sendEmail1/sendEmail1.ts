"use server";
import { redirect } from 'next/navigation';
import { sendMail } from '../../lib/email';

export const sendEmail1 = async (formData: FormData) => {
    const name = formData.get("name"); 
    const message = formData.get("message");


     
        await sendMail({
    to: "info@scentodiitalia.com", 
            subject: "New message from your website customer",
            text: "Name: " + name + "\n" + "Message: " + message,
        })
    
    redirect('/thank');

}

