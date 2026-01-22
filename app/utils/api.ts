export const API_BASE_URL = "http://192.168.1.43:8000/api";

export const manageUserAuth = async (reqBody: object, slug: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/${slug}`, {
        method: "POST",
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(reqBody),
    })
    return await response.json();
}

export const uploadPrescription = async (formData: FormData, token: string) => {
    const response = await fetch(`${API_BASE_URL}/user/upload-prescription`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
        },
        body: formData,
    });
    return await response.json();
}

export const uploadPrescriptionLink = async (reqBody: object, token: string) => {
    const response = await fetch(`${API_BASE_URL}/user/upload-prescription`, {
        method: "POST",
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(reqBody),
    })
    return await response.json();
}

export const manageAllGetRequest = async (token: string, slug: string) => {
    const response = await fetch(`${API_BASE_URL}/user/${slug}`, {
        method: "GET",
        headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
    })
    return await response.json();
}