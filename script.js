// Fungura amatangazo no kureba status ya login
window.onload = function () {
  loadAnnouncements();
  checkLogin();
};

// Fungura amatangazo
function loadAnnouncements() {
  const list = document.getElementById("announcementList");
  list.innerHTML = "";

  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  announcements.forEach((item, index) => {
    const li = document.createElement("li");

    // Shyiramo itangazo
    li.innerHTML = `<strong>${item.title}</strong><br>${item.content}<br><small><em>${item.date}</em></small>`;

    // Niba umuyobozi yinjiye, ongera button yo gusiba
    if (isLoggedIn) {
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Siba";
      deleteBtn.style.marginLeft = "10px";
      deleteBtn.style.backgroundColor = "#e74c3c";
      deleteBtn.style.color = "white";
      deleteBtn.style.border = "none";
      deleteBtn.style.padding = "5px 10px";
      deleteBtn.style.borderRadius = "4px";
      deleteBtn.style.cursor = "pointer";

      deleteBtn.onclick = function () {
        deleteAnnouncement(index);
      };

      li.appendChild(deleteBtn);
    }

    list.appendChild(li);
  });
}

// Fungura itangazo rishya
function addAnnouncement() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (title.trim() === "" || content.trim() === "") {
    alert("Nyamuneka uzuza byose.");
    return;
  }

  const announcement = {
    title: title,
    content: content,
    date: new Date().toLocaleString()
  };

  let announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  announcements.unshift(announcement);
  localStorage.setItem("announcements", JSON.stringify(announcements));

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  loadAnnouncements();
}

// Fungura gusiba itangazo
function deleteAnnouncement(index) {
  let announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  announcements.splice(index, 1); // Siba itangazo rifite index
  localStorage.setItem("announcements", JSON.stringify(announcements));
  loadAnnouncements();
}

// Kwinjira (login)
function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    localStorage.setItem("isLoggedIn", "true");
    checkLogin();
  } else {
    alert("Izina cyangwa ijambo banga sibyo.");
  }
}

// Gusohoka (logout)
function logout() {
  localStorage.removeItem("isLoggedIn");
  checkLogin();
}

// Reba niba umuntu yinjiye
function checkLogin() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  document.getElementById("announcementForm").style.display = isLoggedIn ? "block" : "none";
  document.getElementById("loginForm").style.display = isLoggedIn ? "none" : "block";
  document.getElementById("logoutSection").style.display = isLoggedIn ? "block" : "none";

  loadAnnouncements(); // Refresh amatangazo (kuko button y'ibisiba ihinduka)
}
