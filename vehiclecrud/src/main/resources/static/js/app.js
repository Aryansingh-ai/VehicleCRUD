const apiUrl = "http://localhost:8081/vehicles";

function loadVehicles() {
    fetch(apiUrl)
        .then(res => res.json())
        .then(data => {
            const table = document.getElementById("vehicleTable");
            table.innerHTML = "";

            data.forEach(v => {
                table.innerHTML += `
                    <tr>
                        <td>${v.id}</td>
                        <td>${v.vehicleNumber}</td>
                        <td>${v.ownerName}</td>
                        <td>
                            <button class="edit" onclick="editVehicle(${v.id}, '${v.vehicleNumber}', '${v.ownerName}')">Edit</button>
                            <button class="delete" onclick="deleteVehicle(${v.id})">Delete</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function saveVehicle() {
    const id = document.getElementById("vehicleId").value;
    const vehicleNumber = document.getElementById("vehicleNumber").value;
    const ownerName = document.getElementById("ownerName").value;

    const method = id ? "PUT" : "POST";
    const url = id ? `${apiUrl}/${id}` : apiUrl;

    fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vehicleNumber, ownerName })
    }).then(() => {
        resetForm();
        loadVehicles();
    });
}

function editVehicle(id, vehicleNumber, ownerName) {
    document.getElementById("vehicleId").value = id;
    document.getElementById("vehicleNumber").value = vehicleNumber;
    document.getElementById("ownerName").value = ownerName;
}

function deleteVehicle(id) {
    fetch(`${apiUrl}/${id}`, { method: "DELETE" })
        .then(() => loadVehicles());
}

function resetForm() {
    document.getElementById("vehicleId").value = "";
    document.getElementById("vehicleNumber").value = "";
    document.getElementById("ownerName").value = "";
}

loadVehicles();
