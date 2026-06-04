import React from 'react';
import { Link } from 'react-router-dom';

import '../styles/Sidebar.css';

function Sidebar({ setIsLoggedIn }) {

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        setIsLoggedIn(false);
    };

    return (

        <div className="sidebar">

            <h2 className="logo">
                User Management
            </h2>

            <nav>

                <ul>

                    <li>
                        <Link to="/dashboard">
                            Dashboard
                        </Link>
                    </li>

                    <li>
                        <Link to="/users">
                            All Users
                        </Link>
                    </li>

                    <li>
                        <Link to="/create-user">
                            Create A User
                        </Link>
                    </li>

                </ul>

            </nav>

            <button
                className="logout-btn"
                onClick={handleLogout}
            >
                Logout
            </button>

        </div>
    );
}

export default Sidebar;