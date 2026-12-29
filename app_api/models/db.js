const mongoose = require('mongoose');
const readLine = require('readline');

const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}/travlr`;

// Give the server a second to start before connecting.
const connect = () => {
    setTimeout(() => {
        mongoose.connect(dbURI).catch(err => {
            console.error('Mongoose initial connection error: ', err.message);
        });
    }, 1000);
};

// Monitor connection events
mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});
mongoose.connection.on('error', err => {
    console.log('Mongoose connection error: ', err);
});
mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

// Windows doesn't emit SIGINT on Ctrl+C by default
if (process.platform === 'win32') {
    const rl = readLine.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    rl.on('SIGINT', () => {
        process.emit('SIGINT');
    });
}

// Close the connection cleanly before the process exits
const gracefulShutdown = async (msg) => {
    await mongoose.connection.close();
    console.log(`Mongoose disconnected through ${msg}`);
};

// nodemon restart
process.once('SIGUSR2', async () => {
    await gracefulShutdown('nodemon restart');
    process.kill(process.pid, 'SIGUSR2');
});
// app termination (Ctrl+C)
process.on('SIGINT', async () => {
    await gracefulShutdown('app termination');
    process.exit(0);
});
// container termination
process.on('SIGTERM', async () => {
    await gracefulShutdown('app shutdown');
    process.exit(0);
});

connect();

// Register schemas
require('./travlr');
require('./user');

module.exports = mongoose;
