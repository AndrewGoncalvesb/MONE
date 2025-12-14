const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

<script>
window.onload = function () {
  google.accounts.id.initialize({
    client_id: "441654036838-68ca2rja2f87jl8lt4jheld4u59t1b43.apps.googleusercontent.com",
    callback: handleCredentialResponse
  });
};

document.getElementById("google-login").addEventListener("click", function (e) {
  e.preventDefault();
  google.accounts.id.prompt();
});

function handleCredentialResponse(response) {
  // Token JWT do Google
  console.log("Token:", response.credential);

  // Exemplo: decodificar dados básicos
  const data = JSON.parse(atob(response.credential.split('.')[1]));
  console.log(data);

  alert("Bem-vindo, " + data.name);
}
</script>

