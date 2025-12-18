import { User } from './User.js';

class AdminUser extends User {
    #isAdmin;

    constructor(name = "Гость", email = "guest@example.com", isBlocked = false, isAdmin = false) {
        super(name, email, isBlocked);
        this.#isAdmin = isAdmin;
    }

    get isAdmin() {
        return this.#isAdmin;
    }

    set isAdmin(value) {
        this.#isAdmin = value;
    }

    show() {
        console.log("Админ-пользователь:");
        console.log("Имя: " + this.name);
        console.log("Email: " + this.email);
        console.log("Заблокирован: " + (this.isBlocked ? "Да" : "Нет"));
        console.log("Администратор: " + (this.#isAdmin ? "Да" : "Нет"));
    }

    delete() {
        this.#isAdmin = false;
        super.delete();
    }

    copy() {
        return this;
    }

    static clone(user) {
        return new AdminUser(
            user.name,
            user.email,
            user.isBlocked,
            user.isAdmin
        );
    }
}

export { AdminUser };
