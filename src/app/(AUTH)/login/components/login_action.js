import LoginServerAction from "@/server-action/auth/login";
import { redirect } from "next/navigation";

export const sendFormData = async (event) => {
    event.preventDefault();
    
    const formData = new FormData(event.currentTarget);
    
    const sendData = Object.fromEntries(formData);
    
    const response = await LoginServerAction(sendData);

    if(response.status) {
        redirect("/")
    }
    
    return response;
};
