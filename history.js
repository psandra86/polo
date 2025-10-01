class History {
    constructor() {
        this.history = [];
    }

    addEntry(book, user, action) {
        const entry = {
            bookTitle: book.title,
            userName: user.name,
            action: action
        };
        this.history.push(entry);
    }

    listHistory() {
        return this.history;
    }
}

module.exports = History;