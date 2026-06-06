var jsonHeaders = new Headers;
jsonHeaders.append("Content-Type", "application/json");

export async function getOneVideo() {
    try {
        const response = await fetch("http://localhost:8080/getOneVideo/999995", {
            method:"POST",
            headers:jsonHeaders,
            body: 999995
        });
        if (!response.ok) {
            throw new Error("Response status: " + response.status);
        }
        console.log(response);
        return response.blob();
    } catch (error) {
        console.log(error);
    }
}