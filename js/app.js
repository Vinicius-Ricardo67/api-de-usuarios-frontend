const API_URL = "http://localhost:3333/users.json"; 
const contentArea = document.getElementById("action-content");

window.addEventListener("DOMContentLoaded", () => {
  renderUsers();
});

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
        <span><strong>ID:</strong> ${user.id}</span><br>
        <span><strong>Nome:</strong> ${user.nome} ${user.sobrenome}</span><br>
        <span><strong>Idade:</strong> ${user.idade}</span><br>
        <span><strong>Profissão:</strong> ${user.profissao}</span><br>
        <span><strong>Cidade:</strong> ${user.cidade}</span><br>
        <span><strong>Estado:</strong> ${user.estado}</span>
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
      <p><strong>ID:</strong> ${user.id}</p>
      <label>Nome: <input type="text" id="nome" value="${user.nome}" required></label>
      <label>Sobrenome: <input type="text" id="sobrenome" value="${user.sobrenome}" required></label>
      <label>Idade: <input type="number" id="idade" value="${user.idade}" required></label>
      <label>Profissão: <input type="text" id="profissao" value="${user.profissao}" required></label>
      <label>Cidade: <input type="text" id="cidade" value="${user.cidade}" required></label>
      <label>Estado: <input type="text" id="estado" value="${user.estado}" required></label>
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

function renderSearchEditForm() {
  contentArea.innerHTML = `
    <h2>Editar Usuário</h2>
    <form id="search-edit-form">
      <label>Digite o ID do usuário:
        <input type="text" id="userId" required>
      </label>
      <button type="submit">Buscar</button>
    </form>
  `;

  document.getElementById("search-edit-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("userId").value;
    renderEditForm(id);
  });
}

function renderSearchDeleteForm() {
  contentArea.innerHTML = `
    <h2>Excluir Usuário</h2>
    <form id="search-delete-form">
      <label>Digite o ID do usuário:
        <input type="text" id="deleteUserId" required>
      </label>
      <button type="submit">Excluir</button>
    </form>
  `;

  document.getElementById("search-delete-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("deleteUserId").value;
    handleDelete(id);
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
document.getElementById("edit-box").addEventListener("click", renderSearchEditForm);
document.getElementById("delete-box").addEventListener("click", renderSearchDeleteForm);
