var jsonHeaders = new Headers;
jsonHeaders.append("Content-Type", "application/json");

export async function getAllVideos() {
    try {
        const response = await fetch("http://localhost:8080/getAllVideos", {
            method:"GET",
            headers:jsonHeaders
        });
        if (!response.ok) {
            throw new Error("Response status: " + response.status);
        }
        console.log(response);
        return response.json();
    } catch (error) {
        console.log(error);
    }
}