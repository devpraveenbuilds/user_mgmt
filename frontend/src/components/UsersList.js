// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// function UsersList() {
//     const [users, setUsers] = useState([]);

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             const response = await axios.get('http://localhost:5000/users');
//             setUsers(response.data.data);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     return (
//         <div style={{ display:'flex', flexDirection:"column", justifyContent:'center', padding: '20px' }}>
//             <h2 style={{textAlign:'center'}}>All Users</h2>

//             <table border="1" cellPadding="10" style={{borderCollapse:"collapse"}}>
//                 <thead>

//                     <tr>
//                         <th>USER_ID</th>
//                         <th>REC_STATUS</th>
//                         <th>USER_NAME</th>
//                         <th>PASSWORD</th>
//                         <th>EMAIL_ID</th>
//                         <th>MOBILE_NO</th>
//                     </tr>
//                 </thead>

//                 {/* <tbody>
//                     {users.map((user) => (
//                         <tr key={user.id}>
//                             <td>{user.id}</td>
//                             <td>{user.name}</td>
//                             <td>{user.password}</td>
//                             <td>{user.email}</td>
//                         </tr>
//                     ))}
//                 </tbody> */}
//                 {/* user_id, rec_status, user_name, pass_word, email_id, mobile_no */}
//                 <tbody>
//                     {users.map((user) => (
//                         <tr key={user.user_id}>
//                             <td>{user.user_id}</td>
//                             <td>{user.rec_status}</td>
//                             <td>{user.user_name}</td>
//                             <td>{user.pass_word}</td>
//                             <td>{user.email_id}</td>
//                             <td>{user.mobile_no}</td>

//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// }

// export default UsersList;

import React, { useEffect, useState } from 'react';
import axios from 'axios';

import '../styles/UsersList.css';

function UsersList() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
        useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {

        try {

            const response = await axios.get(
                'http://localhost:5000/users'
            );

            setUsers(response.data.data);

        } catch (error) {
            console.log(error);
        }
    };
    const filteredUsers = users.filter((user) => {

        const matchesSearch =
            user.user_name
                ?.toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === 'all'
            || user.rec_status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (

        <div>

            <h1>Users List</h1>

            <div className="filter-container">

                <input
                    type="text"
                    placeholder="Search User"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">
                        All
                    </option>

                    <option value="active">
                        Active
                    </option>

                    <option value="inactive">
                        Inactive
                    </option>

                </select>

            </div>
    <div className="table-wrapper">
            <table>

                <thead>

                    <tr>
                        <th>User ID</th>
                        <th>User Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Status</th>
                    </tr>

                </thead>

                <tbody>

                    {
                        filteredUsers.map((user) => (

                            <tr key={user.user_id}>

                                <td>{user.user_id}</td>
                                <td>{user.user_name}</td>
                                <td>{user.email_id}</td>
                                <td>{user.mobile_no}</td>
                                <td>{user.rec_status}</td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>
    </div>
</div>

    );
}

export default UsersList;