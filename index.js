const fs = require("fs");
const FILE = "expenses.json";
function load() { return fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE)) : []; }
const [, , cmd, amount, ...desc] = process.argv;
const expenses = load();
if (cmd === "add") {
  expenses.push({ amount: parseFloat(amount), desc: desc.join(" "), date: new Date().toISOString() });
  fs.writeFileSync(FILE, JSON.stringify(expenses, null, 2));
  console.log("✅ Logged");
} else if (cmd === "total") {
  console.log(`💸 Total: ${expenses.reduce((s, e) => s + e.amount, 0)}`);
}
