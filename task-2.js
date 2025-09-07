const getUserBtn = document.getElementById('get-user-btn');
const profileCard = document.getElementById('profile-card');

function displayUser(user) {
  profileCard.innerHTML = '';
  for (let key in user) {
    if (typeof user[key] !== 'object') {
      const p = document.createElement('p');
      p.innerHTML = `<strong>${key}:</strong> ${user[key]}`;
      profileCard.appendChild(p);
    }
  }
}

function loadCachedUser() {
  const stored = sessionStorage.getItem('currentUser');
  if (stored) {
    displayUser(JSON.parse(stored));
  }
}

getUserBtn.addEventListener('click', () => {
  const randomId = Math.floor(Math.random() * 10) + 1;
  const xhr = new XMLHttpRequest();
  xhr.open('GET', `https://jsonplaceholder.typicode.com/users/${randomId}`);
  xhr.onload = function () {
    if (xhr.status === 200) {
      const user = JSON.parse(xhr.responseText);
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      displayUser(user);
    }
  };
  xhr.send();
});

window.addEventListener('load', loadCachedUser);
