let tickets =
JSON.parse(localStorage.getItem("tickets")) || [];

displayTickets();

document.getElementById("ticketForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const employeeName =
        document.getElementById("employeeName").value.trim();

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value.trim();

    const priority =
        document.getElementById("priority").value;

    if (
        employeeName === "" ||
        category === "Select Category" ||
        description === "" ||
        priority === "Select Priority"
    ) {
        alert("Please fill all fields.");
        return;
    }

    const ticket = {
        id: "TKT" + Date.now(),
        employeeName: employeeName,
        category: category,
        description: description,
        priority: priority,
        status: "Open"
    };

    tickets.push(ticket);

    saveTickets();
    displayTickets();

    document.getElementById("ticketForm").reset();

});

function displayTickets() {

    const tableBody =
        document.getElementById("ticketTableBody");

    tableBody.innerHTML = "";

    tickets.forEach((ticket, index) => {

        let priorityClass = "";

        if (ticket.priority === "High") {
            priorityClass = "priority-high";
        } else if (ticket.priority === "Medium") {
            priorityClass = "priority-medium";
        } else {
            priorityClass = "priority-low";
        }

        tableBody.innerHTML += `

        <tr>

            <td>${ticket.id}</td>

            <td>${ticket.employeeName}</td>

            <td>${ticket.category}</td>

            <td>${ticket.description}</td>

            <td class="${priorityClass}">
                ${ticket.priority}
            </td>

            <td>
                <select onchange="updateStatus(${index}, this.value)">

                    <option value="Open"
                    ${ticket.status === "Open" ? "selected" : ""}>
                    Open
                    </option>

                    <option value="In Progress"
                    ${ticket.status === "In Progress" ? "selected" : ""}>
                    In Progress
                    </option>

                    <option value="Resolved"
                    ${ticket.status === "Resolved" ? "selected" : ""}>
                    Resolved
                    </option>

                </select>
            </td>

        </tr>

        `;
    });
}

function updateStatus(index, status) {

    tickets[index].status = status;

    saveTickets();

    displayTickets();
}

function saveTickets() {

    localStorage.setItem(
        "tickets",
        JSON.stringify(tickets)
    );
}