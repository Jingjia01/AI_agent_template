import { API_URL } from "./config"

export async function streamGPT(prompt, onMessage) {
    const response = await fetch(`${API_URL}/stream`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({prompt}),
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");

    let buffer = ""

    while (true) {
        const { value, done } = await reader.read()
        if (done) break;

        buffer += decoder.decode(value, {stream:true});

        const parts = buffer.split("\n\n");
        buffer = parts.pop();

        for (const part of parts) {
            if(part.startsWith("data: ")) {
                const dataStr = part.replace(/^data: /, "").trim();
                
                if (dataStr === "[DONE]") return;

                try {
                    const data = JSON.parse(dataStr);
                    onMessage(data.content);
                } catch(err){
                    console.error("Failed to parse", err);
                }
            }
        }
    }
}