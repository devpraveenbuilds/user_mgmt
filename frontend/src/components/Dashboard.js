import React, { useEffect, useState } from 'react';
import axios from 'axios';

import '../styles/Dashboard.css';

function Dashboard() {

    const [counts, setCounts] = useState({

        total_users: 0,
        active_users: 0,
        inactive_users: 0

    });

    useEffect(() => {

        fetchDashboardCounts();

    }, []);

    const fetchDashboardCounts = async () => {

        try {

            const response = await axios.get(
                'http://localhost:5000/users/dashboard-counts'
            );

            setCounts(response.data.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div>

            <h1>
                Dashboard
            </h1>

            <div className="cards-container">

                <div className="card">

                    <h2>Total Users</h2>

                    <p>
                        {counts.total_users}
                    </p>

                </div>

                <div className="card">

                    <h2>Active Users</h2>

                    <p>
                        {counts.active_users}
                    </p>

                </div>

                <div className="card">

                    <h2>Inactive Users</h2>

                    <p>
                        {counts.inactive_users}
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;