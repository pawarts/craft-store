import Register from "@/server-action/auth/register";
export const sendFormData = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const sendData = Object.fromEntries(formData);


    await Register(sendData);
};
