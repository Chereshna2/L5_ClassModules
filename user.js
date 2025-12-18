class User {
    #name;
    #email;
    #isBlocked;

    constructor(name = "Неизвестный", email = "unknown@example.com", isBlocked = false) {
        this.#name = name;
        this.#email = email;
        this.#isBlocked = isBlocked;
    }

    get name() {
        return this.#name;
    }

    set name(newName) {
        if (newName && newName.trim() !== "") {
            this.#name = newName;
        }
    }

    get email() {
        return this.#email;
    }

    set email(newEmail) {
        if (newEmail && newEmail.includes("@")) {
            this.#email = newEmail;
        }
    }

    get isBlocked() {
        return this.#isBlocked;
    }

    set isBlocked(value) {
        this.#isBlocked = value;
    }

    show() {
        console.log("Пользователь:");
        console.log("Имя: " + this.#name);
        console.log("Email: " + this.#email);
        console.log("Заблокирован: " + (this.#isBlocked ? "Да" : "Нет"));
    }

    delete() {
        this.#name = "удален";
        this.#email = "удален";
        this.#isBlocked = true;
        console.log("Пользователь удален");
    }

    copy() {
        return this;
    }

    static clone(user) {
        return new User(user.name, user.email, user.isBlocked);
    }
}

export { User };
