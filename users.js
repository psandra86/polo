class User {
    constructor(name, role = "member") {
        this.name = name;
        this.role = role;
    }
}

class UserManager {
    constructor() {
        this.users = [];
    }

    addUser(user) {
        if (!(user instanceof User)) {
            throw new Error("Only User instances can be added.");
        }
        this.users.push(user);
    }

    removeUser(name) {
        this.users = this.users.filter(user => user.name !== name);
    }

    findUser(name) {
        return this.users.find(user => user.name === name) || null;
    }

    listUsers() {
        return this.users.map(user => user.name);
    }
}

module.exports = { User, UserManager };