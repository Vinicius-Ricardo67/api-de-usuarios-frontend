index.html:

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Painel de Usuários</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <header>
        <h1>Painel de Usuários</h1>
    </header>

    <main>
        <div class="action-boxes">
            <div class="action-box" id="create-box">Criar Usuário</div>
            <div class="action-box" id="edit-box">Editar Usuário</div>
            <div class="action-box" id="view-box">Mostrar Usuários</div>
            <div class="action-box" id="delete-box">Deletar Usuário</div>
        </div>

        <section id="action-content">

        </section>
    </main>

    <script src="js/app.js"></script>
</body>
</html>

style.css:

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #181818;
    color: #eee;
    margin: 0;
    padding: 30px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
}

header {
    width: 100%;
    max-width: 960px;
    text-align: center;
    background-color: #2a2a2a;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 6px 12px rgba(0,0,0,0.6);
    margin-bottom: 30px;
}

header h1 {
    margin: 0;
    font-weight: 700;
}

.action-boxes {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
    max-width: 960px;
    margin-bottom: 30px;
}

.action-box {
    background-color: #2a2a2a;
    border-radius: 12px;
    width: 200px;
    height: 100px;
    cursor: pointer;
    box-shadow: 0 6px 12px rgba(0,0,0,0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    transition: transform 0.2s, box-shadow 0.2s;
    color: #fff;
}

.action-box:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 20px rgba(0,0,0,0.8);
}

#create-box { background-color: #51dc5c; }
#edit-box { background-color: #f7941e; }
#view-box { background-color: #5899f3; }
#delete-box { background-color: #ff5555; }

#action-content {
    width: 100%;
    max-width: 960px;
    background-color: #222;
    border-radius: 12px;
    padding: 20px;
    box-shadow: inset 0 0 10px #000;
}

form label {
    display: flex;
    flex-direction: column;
    margin-bottom: 15px;
    font-weight: 500;
}

form input, form select {
    background-color: #2a2a2a;
    border: none;
    border-radius: 8px;
    padding: 12px 15px;
    color: #fff;
    font-size: 16px;
    outline: none;
    margin-top: 5px;
}

form button {
    background-color: #00b3b3;
    color: #fff;
    border: none;
    padding: 12px 25px;
    font-weight: 700;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s;
}

form button:hover {
    background-color: #009191;
}

.user-card {
    background-color: #2a2a2a;
    border-radius: 12px;
    padding: 30px 30px;
    margin-bottom: 15px;
    box-shadow: 0 6px 12px rgba(0,0,0,0.6);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.user-card span {
    font-weight: 500;
}

.user-card button {
    background-color: #00b3b3;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 8px 12px;
    margin-left: 8px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.user-card button:hover {
    background-color: #009191;
}

.message {
    margin-bottom: 15px;
    padding: 10px 15px;
    border-radius: 6px;
    display: none;
    font-weight: 500;
}

.message.success {
    background-color: #4caf50;
    color: white;
}

.message.error {
    background-color: #f44336;
    color: white;
}

api.js:

const API_URL = 'http://localhost:3333/users.json';

async function getUsers() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Erro ao listar usuários');
    return await res.json();
  } catch (err) {
    alert(err.message);
    return [];
  }
}

async function createUser(user) {
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    if (!res.ok) throw new Error('Erro ao criar usuário');
    return await res.json();
  } catch (err) {
    alert(err.message);
  }
}

async function updateUser(id, user) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT', // ou PATCH se usar parcial
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    });
    if (!res.ok) throw new Error('Erro ao atualizar usuário');
    return await res.json();
  } catch (err) {
    alert(err.message);
  }
}

async function deleteUser(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Erro ao deletar usuário');
    return true;
  } catch (err) {
    alert(err.message);
    return false;
  }
}

app.js:

const API_URL = "http://localhost:3333/users.json";
const contentArea = document.getElementById("action-content");

async function getUsers() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Erro ao buscar usuários");
    return await res.json();
  } catch (err) {
    alert(err.message);
    return [];
  }
}

async function createUser(user) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!res.ok) throw new Error("Erro ao criar usuário");
    return await res.json();
  } catch (err) {
    alert(err.message);
  }
}

async function updateUser(id, user) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!res.ok) throw new Error("Erro ao atualizar usuário");
    return await res.json();
  } catch (err) {
    alert(err.message);
  }
}

async function deleteUser(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Erro ao deletar usuário");
    return true;
  } catch (err) {
    alert(err.message);
    return false;
  }
}

function renderCreateForm() {
  contentArea.innerHTML = `
    <h2>Criar Usuário</h2>
    <form id="create-form">
      <label>Nome: <input type="text" id="nome" required></label>
      <label>Sobrenome: <input type="text" id="sobrenome" required></label>
      <label>Idade: <input type="number" id="idade" required min="0" max="120"></label>
      <label>Profissão: <input type="text" id="profissao" required></label>
      <label>Cidade: <input type="text" id="cidade" required></label>
      <label>Estado: 
        <select id="estado" required>
          <option value="">Selecione</option>
          <option value="AC">AC</option><option value="AL">AL</option>
          <option value="AP">AP</option><option value="AM">AM</option>
          <option value="BA">BA</option><option value="CE">CE</option>
          <option value="DF">DF</option><option value="ES">ES</option>
          <option value="GO">GO</option><option value="MA">MA</option>
          <option value="MT">MT</option><option value="MS">MS</option>
          <option value="MG">MG</option><option value="PA">PA</option>
          <option value="PB">PB</option><option value="PR">PR</option>
          <option value="PE">PE</option><option value="PI">PI</option>
          <option value="RJ">RJ</option><option value="RN">RN</option>
          <option value="RS">RS</option><option value="RO">RO</option>
          <option value="RR">RR</option><option value="SC">SC</option>
          <option value="SP">SP</option><option value="SE">SE</option>
          <option value="TO">TO</option>
        </select>
      </label>
      <button type="submit">Salvar</button>
    </form>
  `;

  document.getElementById("create-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = {
      nome: document.getElementById("nome").value,
      sobrenome: document.getElementById("sobrenome").value,
      idade: parseInt(document.getElementById("idade").value),
      profissao: document.getElementById("profissao").value,
      cidade: document.getElementById("cidade").value,
      estado: document.getElementById("estado").value,
    };

    await createUser(user);
    alert("Usuário criado!");
    renderUsers();
  });
}

async function renderUsers() {
  const users = await getUsers();
  if (!users.length) {
    contentArea.innerHTML = "<p>Nenhum usuário cadastrado.</p>";
    return;
  }

  contentArea.innerHTML = "";
  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");
    card.innerHTML = `
      <div>
        <span><strong>Nome:</strong> ${user.nome} ${user.sobrenome}</span><br>
        <span><strong>Idade:</strong> ${user.idade}</span><br>
        <span><strong>Profissão:</strong> ${user.profissao}</span><br>
        <span><strong>Cidade:</strong> ${user.cidade}</span><br>
        <span><strong>Estado:</strong> ${user.estado}</span>
      </div>
      <div>
        <button onclick='renderEditForm("${user.id}")'>Editar</button>
        <button onclick='handleDelete("${user.id}")'>Excluir</button>
      </div>
    `;
    contentArea.appendChild(card);
  });
}

async function renderEditForm(id) {
  const users = await getUsers();
  const user = users.find(u => u.id === id);
  if (!user) return alert("Usuário não encontrado");

  contentArea.innerHTML = `
    <h2>Editar Usuário</h2>
    <form id="edit-form">
      <label>Nome: <input type="text" id="nome" value="${user.nome}" required></label>
      <label>Sobrenome: <input type="text" id="sobrenome" value="${user.sobrenome}" required></label>
      <label>Idade: <input type="number" id="idade" value="${user.idade}" required min="0" max="120"></label>
      <label>Profissão: <input type="text" id="profissao" value="${user.profissao}" required></label>
      <label>Cidade: <input type="text" id="cidade" value="${user.cidade}" required></label>
      <label>Estado: 
        <select id="estado" required>
          <option value="">Selecione</option>
          <option value="AC" ${user.estado==="AC"?"selected":""}>AC</option>
          <option value="AL" ${user.estado==="AL"?"selected":""}>AL</option>
          <option value="AP" ${user.estado==="AP"?"selected":""}>AP</option>
          <option value="AM" ${user.estado==="AM"?"selected":""}>AM</option>
          <option value="BA" ${user.estado==="BA"?"selected":""}>BA</option>
          <option value="CE" ${user.estado==="CE"?"selected":""}>CE</option>
          <option value="DF" ${user.estado==="DF"?"selected":""}>DF</option>
          <option value="ES" ${user.estado==="ES"?"selected":""}>ES</option>
          <option value="GO" ${user.estado==="GO"?"selected":""}>GO</option>
          <option value="MA" ${user.estado==="MA"?"selected":""}>MA</option>
          <option value="MT" ${user.estado==="MT"?"selected":""}>MT</option>
          <option value="MS" ${user.estado==="MS"?"selected":""}>MS</option>
          <option value="MG" ${user.estado==="MG"?"selected":""}>MG</option>
          <option value="PA" ${user.estado==="PA"?"selected":""}>PA</option>
          <option value="PB" ${user.estado==="PB"?"selected":""}>PB</option>
          <option value="PR" ${user.estado==="PR"?"selected":""}>PR</option>
          <option value="PE" ${user.estado==="PE"?"selected":""}>PE</option>
          <option value="PI" ${user.estado==="PI"?"selected":""}>PI</option>
          <option value="RJ" ${user.estado==="RJ"?"selected":""}>RJ</option>
          <option value="RN" ${user.estado==="RN"?"selected":""}>RN</option>
          <option value="RS" ${user.estado==="RS"?"selected":""}>RS</option>
          <option value="RO" ${user.estado==="RO"?"selected":""}>RO</option>
          <option value="RR" ${user.estado==="RR"?"selected":""}>RR</option>
          <option value="SC" ${user.estado==="SC"?"selected":""}>SC</option>
          <option value="SP" ${user.estado==="SP"?"selected":""}>SP</option>
          <option value="SE" ${user.estado==="SE"?"selected":""}>SE</option>
          <option value="TO" ${user.estado==="TO"?"selected":""}>TO</option>
        </select>
      </label>
      <button type="submit">Salvar Alterações</button>
    </form>
  `;

  document.getElementById("edit-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const updatedUser = {
      nome: document.getElementById("nome").value,
      sobrenome: document.getElementById("sobrenome").value,
      idade: parseInt(document.getElementById("idade").value),
      profissao: document.getElementById("profissao").value,
      cidade: document.getElementById("cidade").value,
      estado: document.getElementById("estado").value,
    };
    await updateUser(id, updatedUser);
    alert("Usuário atualizado!");
    renderUsers();
  });
}

async function handleDelete(id) {
  if (confirm("Tem certeza que deseja excluir este usuário?")) {
    await deleteUser(id);
    renderUsers();
  }
}

document.getElementById("create-box").addEventListener("click", renderCreateForm);
document.getElementById("view-box").addEventListener("click", renderUsers);

users.js:

const { parse } = require("path");

const form = document.getElementById('userForm');
const title = document.getElementById('form-title');
const urlParams = new URLSearchParams(window.location.search);
const userId = urlParams.get("id");

if (userId) {
    title.textContent = "Editar usuários";

    fetch(`${API_URL}/${userId}`)
        .then(res => res.json())
        .then(user => {
            document.getElementById('name').value = user.name;
            document.getElementById('age').value = user.age;
            document.getElementById('email').value = user.email;
            document.getElementById('state').value = user.state;
        })
        .catch(() => alert("Erro ao carregar usuário"));
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userData = {
        name: form.name.value,
        age: parseInt(form.age.value),
        email: form.email.value,
        state: form.state.value
    };

    try {
        if (userId) {
            await updateUser(userId, userData);
            alert("Usuário atualizado com sucesso!");
        } else {
            await createUser(userData);
            alert("Usuário criado com sucesso");
        }
        
        window.location.href = "index.html";
      } catch (err) {
        alert("Erro ao salvar usuário: " + err.message);
    }
});

fazer uma listagem