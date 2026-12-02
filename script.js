let tickets = [];

document.getElementById("ticketForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const employeeName =
        document.getElementById("employeeName").value;

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value;

    const priority =
        document.getElementById("priority").value;

    const ticket = {

        id: "TKT" + Date.now(),

        employeeName: employeeName,

        category: category,

        description: description,

        priority: priority,

        status: "Open"

    };

    tickets.push(ticket);

    displayTickets();

    document.getElementById("ticketForm").reset();

});

function displayTickets() {

    const tableBody =
        document.getElementById("ticketTableBody");

    tableBody.innerHTML = "";

    tickets.forEach(ticket => {

        tableBody.innerHTML += `

        <tr>
            <td>${ticket.id}</td>
            <td>${ticket.employeeName}</td>
            <td>${ticket.category}</td>
            <td>${ticket.description}</td>
            <td>${ticket.priority}</td>
            <td>${ticket.status}</td>
        </tr>

        `;

    });

}