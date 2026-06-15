const API_URL = "https://localhost:7212/api";

async function apiGet(endpoint)
{
    const response =
        await fetch(`${API_URL}${endpoint}`);

    return await response.json();
}
async function apiAuth(endpoint, method = "GET", body = null)
{
    const token = localStorage.getItem("token");

    const options =
    {
        method: method,

        headers:
        {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    };

    if (body)
    {
        options.body = JSON.stringify(body);
    }

    const response =
        await fetch(`${API_URL}${endpoint}`, options);

    return response;
}