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