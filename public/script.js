document.getElementById("from").addEventListener("submit", async (e) => {
    e.preventDefault();

    

    const data = {
        nome: document.getElementById("nome").valeu,
        cpf: document.getElementById("cpf").valeu,
    };

    const res = await fetch("/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const json = await res.json();
    alert(JSON.stringify(json));
});