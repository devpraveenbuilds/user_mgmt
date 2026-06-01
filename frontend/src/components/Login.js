import React, { useState } from 'react';
import axios from 'axios';
import "../styles/login.css"

// function Login() {
function Login({ setIsLoggedIn }) {
    const [user_name, setUserName] = useState('');
    const [pass_word, setPassword] = useState('');

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                'http://localhost:5000/auth/login',
                {
                    user_name,
                    pass_word
                }
            );

            alert(response.data.message);
              setIsLoggedIn(true);

            console.log(response.data.user);

        } catch (error) {

            if (error.response) {
                alert(error.response.data.message);
            } else {
                alert('Server Error');
            }

        }

    };

    return (

        <div class='login-container'>

            <h2>Login</h2>

            <form onSubmit={handleLogin}>

                <div>
                    <label>Username:</label>
                    <br />

                    <input
                        type="text"
                        value={user_name}
                        onChange={(e) => setUserName(e.target.value)}
                    />
                </div>

                <br />

                <div>
                    <label>Password:</label>
                    <br />

                    <input
                        type="password"
                        value={pass_word}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <br />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>
    );
}

export default Login;