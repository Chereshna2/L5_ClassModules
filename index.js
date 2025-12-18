import { AdminUser } from './admin.js';

const users = [
    new AdminUser("Иван", "ivan@example.com", false, true),
    new AdminUser("Мария", "maria@example.com", true, false)
];

console.log("=== Список пользователей ===");
users.forEach((u, i) => {
    console.log(`#${i + 1}`);
    u.show();
    console.log("--------------------");
});

console.log(">>> Проверка свойств первого пользователя:");
console.log(`Имя: ${users[0].name}`);
console.log(`Администратор: ${users[0].isAdmin ? "Да" : "Нет"}`);

console.log("\n>>> Меняем свойства первого пользователя:");
users[0].name = "Алексeй";
users[0].show();

console.log("\n>>> Клонирование:");
const clonedUser = AdminUser.clone(users[0]);
clonedUser.show();
console.log("Оригинал === Клон ? " + (users[0] === clonedUser ? "Да" : "Нет"));

document.getElementById('output').innerHTML = `
    <p>Создано 2 пользователя:</p>
    <table border="1" cellpadding="5">
        <tr>
            <th>Имя</th>
            <th>Email</th>
            <th>Заблокирован</th>
            <th>Админ</th>
        </tr>
        <tr>
            <td>${users[0].name}</td>
            <td>${users[0].email}</td>
            <td>${users[0].isBlocked ? "Да" : "Нет"}</td>
            <td>${users[0].isAdmin ? "Да" : "Нет"}</td>
        </tr>
        <tr>
            <td>${users[1].name}</td>
            <td>${users[1].email}</td>
            <td>${users[1].isBlocked ? "Да" : "Нет"}</td>
            <td>${users[1].isAdmin ? "Да" : "Нет"}</td>
        </tr>
    </table>
`;
