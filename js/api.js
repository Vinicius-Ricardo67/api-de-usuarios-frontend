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
