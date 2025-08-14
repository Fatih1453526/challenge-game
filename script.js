document.addEventListener("DOMContentLoaded", () => {
  let players = JSON.parse(localStorage.getItem("players")) || [];
  let permanentPlayers = JSON.parse(localStorage.getItem("permanentPlayers")) || [];
  let history = JSON.parse(localStorage.getItem("history")) || [];

  const playerNameInput = document.getElementById("playerName");
  const playersList = document.getElementById("playersList");
  const permanentList = document.getElementById("permanentList");
  const historyList = document.getElementById("historyList");

  // عرض القوائم
  function renderPlayers() {
    playersList.innerHTML = "";
    players.forEach((name) => {
      const div = document.createElement("div");
      div.className = "player";
      div.innerHTML = `${name} <button title="حفظ دائم">📌</button>`;
      div.querySelector("button").addEventListener("click", () => {
        if (!permanentPlayers.includes(name)) {
          permanentPlayers.push(name);
          localStorage.setItem("permanentPlayers", JSON.stringify(permanentPlayers));
          renderPermanentPlayers();
        }
      });
      playersList.appendChild(div);
    });
    localStorage.setItem("players", JSON.stringify(players));
  }

  function renderPermanentPlayers() {
    permanentList.innerHTML = "";
    permanentPlayers.forEach((name) => {
      const div = document.createElement("div");
      div.className = "player";
      div.textContent = name;
      div.addEventListener("click", () => {
        players.push(name);
        renderPlayers();
      });
      permanentList.appendChild(div);
    });
  }

  function renderHistory() {
    historyList.innerHTML = "";
    history.forEach((round, roundIndex) => {
      const roundDiv = document.createElement("div");
      roundDiv.innerHTML = `<h3>جولة ${roundIndex + 1}</h3>`;
      round.matches.forEach((match) => {
        const matchDiv = document.createElement("div");
        matchDiv.className = "match";
        matchDiv.innerHTML = `
          <div${match.winner === match.p1 ? ' class="winner"' : ''}>${match.p1} (${match.s1}%) ${match.winner === match.p1 ? "🏅 فائز" : ""}</div>
          <div>ضد</div>
          <div${match.winner === match.p2 ? ' class="winner"' : ''}>${match.p2} (${match.s2}%) ${match.winner === match.p2 ? "🏅 فائز" : ""}</div>
        `;
        roundDiv.appendChild(matchDiv);
      });
      historyList.appendChild(roundDiv);
    });
  }

  // إضافة لاعب
  document.getElementById("addPlayerBtn").addEventListener("click", () => {
    const name = playerNameInput.value.trim();
    if (name && !players.includes(name)) {
      players.push(name);
      renderPlayers();
    }
    playerNameInput.value = "";
  });

  // بدء التحدي
  document.getElementById("startChallengeBtn").addEventListener("click", () => {
    if (players.length < 2) {
      alert("أضف لاعبين كافيين لبدء التحدي!");
      return;
    }

    const round = { matches: [] };
    let winners = [];

    for (let i = 0; i < players.length; i += 2) {
      if (i + 1 >= players.length) break;
      const p1 = players[i];
      const p2 = players[i + 1];
      const s1 = Math.floor(Math.random() * 101);
      const s2 = Math.floor(Math.random() * 101);
      const winner = s1 >= s2 ? p1 : p2;
      winners.push(winner);
      round.matches.push({ p1, p2, s1, s2, winner });
    }

    history.push(round);
    localStorage.setItem("history", JSON.stringify(history));
    renderHistory();

    players = winners;
    renderPlayers();
  });

  // بدء العرض الأولي
  renderPlayers();
  renderPermanentPlayers();
  renderHistory();
});