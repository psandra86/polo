class NotificationManager {
    constructor() {
        this.notifications = [];
    }

    sendNotification(user, message) {
        const timestamp = new Date().toISOString();
        const notification = {
            user: user.name,
            message: message,
            timestamp: timestamp
        };
        this.notifications.push(notification);
    }

    listNotifications(user = null) {
        if (user) {
            return this.notifications.filter(n => n.user === user.name);
        }
        return this.notifications;
    }
}

module.exports = NotificationManager;