const people = [];

const form = document.getElementById("expense-form");
const tbody = document.querySelector("#people tbody");
const summary = document.getElementById("summary");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  if (!name || isNaN(amount)) return;

  people.push({ name, paid: amount });
  form.reset();
  render();
});

function removePerson(index) {
  people.splice(index - 1, 1);
  render();
}

function render() {
  const total = people.reduce((sum, p) => sum + p.paid, 0);
  const share = people.length ? total / people.length : 0;

  tbody.innerHTML = "";
  people.forEach((person, index) => {
    const balance = person.paid - share;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${person.name}</td>
      <td>$${person.paid}</td>
      <td class="${balance < 0 ? "owes" : "gets"}">$${balance}</td>
      <td><button class="remove" onclick="removePerson(${index})">Remove</button></td>
    `;
    tbody.appendChild(row);
  });

  summary.textContent = people.length
    ? `Total: $${total} · Each person's share: $${share}`
    : "";
}
