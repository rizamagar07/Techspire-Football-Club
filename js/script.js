document.addEventListener('DOMContentLoaded', () => {
  loadPlayers();
  loadFixtures();

  const playerForm = document.getElementById('playerForm');
  if (playerForm) {
    playerForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Player Registered Successfully!');
      playerForm.reset();
    });
  }

  const teamForm = document.getElementById('teamForm');
  if (teamForm) {
    teamForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Team Registered Successfully!');
      teamForm.reset();
    });
  }
});

function loadPlayers() {
  const playerList = document.getElementById('player-list');
  if (!playerList) return;

const players = [
  { name: "Shreeyansh Poudel", position: "Midfielder", age: 20, image: "images/Tobiyaaaa.png" },
  { name: "Sabin Ruchal", position: "Forward", age: 21, image: "images/WhatsApp Image 2025-06-16 at 12.36.22 PM.jpeg" },
  { name: "Diya Adhikari", position: "Goalkeeper", age: 18, image: "images/386380356_383740268056178_5612560458492953179_n.jpg" },
  { name: "Anupa Thapa", position: "Defender", age: 18, image: "images/2b8988fa-1a85-48c1-af4c-c607c4578516.jpg" },
  { name: "Rija Kawar Magar", position: "Striker", age: 19, image: "images/rija.jpeg" }
];

  players.forEach(player => {
    const div = document.createElement('div');
    div.classList.add('player');
    div.innerHTML = `
      <img src="${player.image}" alt="${player.name}" class="player-photo" />
      <h3>${player.name}</h3>
      <p>Position: ${player.position}</p>
      <p>Age: ${player.age}</p>`;
    playerList.appendChild(div);
  });
}

function loadFixtures() {
  const fixtureList = document.getElementById('fixture-list');
  if (!fixtureList) return;

  const fixtures = [
    { opponent: "Liverpool College", date: "2025-10-01" },
    { opponent: "Uniglobe College", date: "2025-10-15" },
    { opponent: "Global College", date: "2025-11-01" }
  ];

  fixtures.forEach(fixture => {
    const div = document.createElement('div');
    div.classList.add('fixture');
    div.innerHTML = `<h3>vs ${fixture.opponent}</h3>
                     <p>Date: ${fixture.date}</p>`;
    fixtureList.appendChild(div);
  });
}

const staffLoginForm = document.getElementById("staffLoginForm");
if (staffLoginForm) {
  staffLoginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("staffName").value.trim().toLowerCase();
    const id = document.getElementById("staffID").value.trim();
    const message = document.getElementById("staffLoginMessage");

    const validStaff = [
      { name: "rame", id: "S2001" },
      { name: "shyame", id: "S2002" }
    ];

    const found = validStaff.find(staff => staff.name === name && staff.id === id);

    if (found) {
      message.style.color = "green";
      message.textContent = "Login successful!";
      setTimeout(() => {
        window.location.href = "fixtures.html";
      }, 1000);
    } else {
      message.textContent = "Invalid staff name or ID.";
    }
  });
}

const adminLoginForm = document.getElementById("adminLoginForm");
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value.trim();
    const message = document.getElementById("adminLoginMessage");

    const validAdmins = [
      { username: "Shreeyansh", password: "shreeyansh123" },
      { username: "manager", password: "manager456" }
    ];

    const found = validAdmins.find(admin => admin.username === username && admin.password === password);

    if (found) {
      message.style.color = "green";
      message.textContent = "Login successful!";
    } else {
      message.textContent = "Invalid username or password.";
    }
  });
}

    

