let budgetValue = 0;
let totalExpensesValue = 0;

const expenseEntries = [
  ["groceries", 33],
  ["restaurants", 50],
  ["transport", 12],
  ["home", 70],
  ["subscriptions", 14],
  ["groceries", 33],
  ["subscriptions", 12],
];

function calculateTotalExpenses() {
  let total = 0;
  for (const expense of expenseEntries) {
    total += expense[1];
  }

  return total;
}

function calculateAverageExpense() {
  if (expenseEntries.length === 0) {
    return 0;
  }

  return calculateTotalExpenses() / expenseEntries.length;
}

function calculateBalance() {
  return budgetValue - totalExpensesValue;
}

let balanceColor = "green";

function updateBalanceColor() {
  const balance = calculateBalance();

  if (balance < 0) {
    balanceColor = "red";
  } else if (balance < budgetValue * 0.25) {
    balanceColor = "orange";
  } else {
    balanceColor = "green";
  }
}

function calculateCategoryExpenses(category) {
  let total = 0;

  for (const expense of expenseEntries) {
    if (expense[0] === category) {
      total += expense[1];
    }
  }

  return total;
}

function calculateLargestCategory() {
  const categories = [
    "groceries",
    "restaurants",
    "transport",
    "home",
    "subscriptions",
  ];

  const categoriesTotals = [];

  for (const category of categories) {
    categoriesTotals.push([category, calculateCategoryExpenses(category)]);
  }

  let largestCategory = categoriesTotals[0];

  for (const categoryTotal of categoriesTotals) {
    if (categoryTotal[1] > largestCategory[1]) {
      largestCategory = categoryTotal;
    }
  }

  return largestCategory[0];
}

function addExpenseEntry(entry) {
  expenseEntries.push(entry);
  totalExpensesValue += entry[1];
}
