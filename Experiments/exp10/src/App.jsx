
import React from 'react';

// Child Component
function Student(props) {
    return (
        <div>
            <h2>Student Details</h2>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Course: {props.course}</p>
            <hr />
        </div>
    );
}

// Parent Component
function App() {
    return (
        <div>
            <h1>React Components and Props</h1>

            <Student
                name="Nitya"
                age="20"
                course="CSE"
            />

            <Student
                name="Rahul"
                age="21"
                course="IT"
            />

            <Student
                name="Aman"
                age="22"
                course="ECE"
            />
        </div>
    );
}

export default App;
