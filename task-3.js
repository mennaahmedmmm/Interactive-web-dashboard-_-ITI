const transactions = [
  { id: "t1", type: "debit", amount: 150 },
  { id: "t2", type: "credit", amount: 200 },
  { id: "t3", type: "debit", amount: 50 },
  { id: "t4", type: "credit", amount: 300 },
];

// 1. Higher-Order Functions
const creditTransactions = transactions.filter(t => t.type === 'credit');
const amounts = transactions.map(t => t.amount);
const totalDebit = transactions
  .filter(t => t.type === 'debit')
  .reduce((sum, t) => sum + t.amount, 0);

console.log('Credit Transactions:', creditTransactions);
console.log('All Amounts:', amounts);
console.log('Total Debit:', totalDebit);

// 2. One-Time Notification
setTimeout(() => {
  alert('Welcome to your dashboard!');
}, 3000);

// 3. Countdown Timer
const timerDisplay = document.getElementById('timer-display');
const startTimerBtn = document.getElementById('start-timer-btn');
let countdown;

startTimerBtn.addEventListener('click', () => {
  let count = 10;
  timerDisplay.textContent = count;
  countdown = setInterval(() => {
    count--;
    timerDisplay.textContent = count;
    if (count <= 0) {
      clearInterval(countdown);
      timerDisplay.textContent = 'Done!';
    }
  }, 1000);
});

// 4. Theme Preferences with Cookies
function setTheme(theme) {
  if (theme === 'dark') {
    document.body.style.backgroundColor = '#333';
    document.body.style.color = '#fff';
  } else {
    document.body.style.backgroundColor = '#fff';
    document.body.style.color = '#000';
  }
}

function saveThemePreference(theme) {
  document.cookie = `theme=${theme}; path=/; max-age=31536000`;
}

function loadThemePreference() {
  const match = document.cookie.match(/theme=(dark|light)/);
  if (match) {
    setTheme(match[1]);
  }
}

document.getElementById('dark-mode-btn').addEventListener('click', () => {
  setTheme('dark');
  saveThemePreference('dark');
});

document.getElementById('light-mode-btn').addEventListener('click', () => {
  setTheme('light');
  saveThemePreference('light');
});

window.addEventListener('load', loadThemePreference);
