
const EventEmitter = require('events');

const event = new EventEmitter();

// Register greet event
event.on('greet', () => {
    console.log("Hello! Welcome to Node.js");
});

// Register exit event
event.on('exit', () => {
    console.log("Exiting the program...");
});

// Trigger events
event.emit('greet');
event.emit('exit');
