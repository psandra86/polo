class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        if (typeof book !== 'object' || !book.title || !book.author) {
            throw new Error("Book must be an object with 'title' and 'author'.");
        }
        this.books.push(book);
    }

    removeBook(title) {
        this.books = this.books.filter(book => book.title !== title);
    }

    findBook(title) {
        return this.books.find(book => book.title === title) || null;
    }

    listBooks() {
        return this.books.map(book => book.title);
    }
}

module.exports = Library;