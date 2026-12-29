
const EventEmitter = require('events');

const button = new EventEmitter();

// Event listener
button.on('click', () => {
    console.log("Button clicked!");
});

button.on('mouseover', () => {
    console.log("Mouse is over the button!");
});

button.on('mouseout', () => {
    console.log("Mouse left the button!");
});

// Trigger events
button.emit('click');
button.emit('mouseover');
button.emit('mouseout');
