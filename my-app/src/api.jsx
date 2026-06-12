var jsonHeaders = new Headers;
jsonHeaders.append("Content-Type", "application/json");
var textHeaders = new Headers;
textHeaders.append("Content-Type", "text/plain");

export async function getAllVideoInfo() {
    try {
        const response = await fetch("http://localhost:8080/getAllVideoInfo", {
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
