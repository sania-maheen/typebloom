function login() {
  const username = document.getElementById("username").value.trim();

  if (!username) {
    alert("Enter username");
    return;
  }

  localStorage.setItem("typebloomUser", username);
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("typebloomUser");
  window.location.href = "login.html";
}

if (window.location.pathname.includes("index")) {
  const user = localStorage.getItem("typebloomUser");

  if (!user) {
    window.location.href = "login.html";
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      const welcome = document.getElementById("welcome");
      if (welcome) welcome.textContent = "Welcome, " + user;
    });
  }
}