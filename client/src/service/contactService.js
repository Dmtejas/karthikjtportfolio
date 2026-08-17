import { apiUrl } from "../config/apiUrl"

const contactService = async (formData) => {
    const apiResponse = await fetch(`${apiUrl}/mail`, {
        method: 'POST',
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(formData)
    })

    if(apiResponse.status != 200) {
        console.log(`Internal Server Error`)
        return false;
    }
    else {
        console.log(`Form sent successfully`)
        return true;
    }

}

export default contactService;