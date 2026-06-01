import React, { useState } from 'react';
import axios from 'axios';

import '../styles/CreateUser.css';

function CreateUser() {

    const [formData, setFormData] = useState({
        user_name: '',
        pass_word: '',
        email_id: '',
        mobile_no: '',
        rec_status: 'A'
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                'http://localhost:5000/users/create',
                formData
            );

            alert('User Created Successfully');

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <div className="create-user-container">

            <h1>Create User</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="user_name"
                    placeholder="User Name"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="pass_word"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email_id"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="mobile_no"
                    placeholder="Mobile Number"
                    onChange={handleChange}
                />

                <select
                    name="rec_status"
                    onChange={handleChange}
                >

                    <option value="active">
                        Active
                    </option>

                    <option value="inactive">
                        Inactive
                    </option>

                </select>

                <button type="submit">
                    Create User
                </button>

            </form>

        </div>
    );
}

export default CreateUser;