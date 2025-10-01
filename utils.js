function log(message) {
    console.log(`[LOG] ${message}`);
}

function validateUser(user) {
    if (typeof user !== 'object' || !user.name || !user.role) {
        throw new Error("User must be an object with 'name' and 'role'.");
    }
    if (!['member', 'admin', 'guest'].includes(user.role)) {
        throw new Error("User role must be 'member', 'admin', or 'guest'.");
    }
}

module.exports = { log, validateUser };