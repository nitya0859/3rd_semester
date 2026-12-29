
import React, { useState } from 'react';

function App() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [age, setAge] = useState('');
    const [user, setUser] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        setUser({
            name: name,
            email: email,
            age: age
        });
    };

    return (
        <div>
            <h1>User Details Form</h1>

            <form onSubmit={handleSubmit}>

                <label>Name: </label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <br /><br />

                <label>Email: </label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <br /><br />

                <label>Age: </label>
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                />
                <br /><br />

                <button type="submit">Submit</button>

            </form>

            {user && (
                <div>
                    <h2>Submitted Details</h2>
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <p>Age: {user.age}</p>
                </div>
            )}

        </div>
    );
}

export default App;
