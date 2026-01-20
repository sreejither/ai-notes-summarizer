async function summarizeText() {
    const inputText = document.getElementById("inputText").value;
    const output = document.getElementById("output");

    output.innerText = "Summarizing...";

    const response = await fetch("/summarize", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: inputText })
    });

    const data = await response.json();
    output.innerText = data[0].summary_text;
}
