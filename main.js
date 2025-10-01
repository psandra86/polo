const Library = require('./library');
const { User, UserManager } = require('./users');
const { LoanManager } = require('./loans');
const NotificationManager = require('./notifications');
const History = require('./history');

const library = new Library();
const userManager = new UserManager();
const loanManager = new LoanManager();
const notificationManager = new NotificationManager();
const history = new History();

console.log("=== Gestion des Utilisateurs ===");
const user1 = new User("Alice", "member");
const user2 = new User("Bob", "admin");
userManager.addUser(user1);
userManager.addUser(user2);
console.log("Utilisateurs ajoutés :", userManager.listUsers());

console.log("\n=== Gestion des Livres ===");
const book1 = { title: "Python Basics", author: "John Doe" };
const book2 = { title: "Advanced Python", author: "Jane Doe" };
library.addBook(book1);
library.addBook(book2);
console.log("Livres ajoutés :", library.listBooks());

console.log("\n=== Gestion des Emprunts ===");
loanManager.createLoan(book1, user1);
console.log(`Livre '${book1.title}' emprunté par ${user1.name} :`, loanManager.isBookLoaned(book1));

try {
    loanManager.createLoan(book1, user2);
} catch (e) {
    console.log("Erreur d'emprunt :", e.message);
}

loanManager.returnLoan(book1.title);
console.log(`Livre '${book1.title}' emprunté après retour :`, loanManager.isBookLoaned(book1));

console.log("\n=== Notifications ===");
notificationManager.sendNotification(user1, "Votre livre est en retard.");
notificationManager.sendNotification(user2, "Une réunion administrative est prévue.");
console.log("Notifications pour Alice :", notificationManager.listNotifications(user1));
console.log("Toutes les notifications :", notificationManager.listNotifications());

console.log("\n=== Historique des Actions ===");
history.addEntry(book1, user1, "borrowed");
history.addEntry(book2, user2, "borrowed");
history.addEntry(book1, user1, "returned");
console.log("Historique des actions :", history.listHistory());