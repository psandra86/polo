class Loan {
    constructor(book, user) {
        this.book = book;
        this.user = user;
        this.dateBorrowed = new Date();
        this.dateDue = new Date(this.dateBorrowed.getTime() + 14*24*60*60*1000);
    }
}

class LoanManager {
    constructor() {
        this.loans = [];
    }

    createLoan(book, user) {
        if (this.isBookLoaned(book)) {
            throw new Error("Book is already loaned.");
        }
        const loan = new Loan(book, user);
        this.loans.push(loan);
    }

    returnLoan(bookTitle) {
        this.loans = this.loans.filter(loan => loan.book.title !== bookTitle);
    }

    isBookLoaned(book) {
        return this.loans.some(loan => loan.book === book);
    }
}

module.exports = { Loan, LoanManager };