import React, { useState } from 'react';
import './styles/App.css';
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import UsersList from './components/UsersList';
import CreateUser from './components/CreateUser';

function App() {

    const [isLoggedIn, setIsLoggedIn] = useState(true);

    if (!isLoggedIn) {

        return (
            <Login setIsLoggedIn={setIsLoggedIn} />
        );
    }

    return (

        <BrowserRouter>

            <div className="app-layout">

                <Sidebar setIsLoggedIn={setIsLoggedIn} />

                <div className="main-content">

                    <Routes>

                        <Route
                            path="/"
                            element={<Navigate to="/dashboard" />}
                        />

                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/users"
                            element={<UsersList />}
                        />

                        <Route
                            path="/create-user"
                            element={<CreateUser />}
                        />

                    </Routes>

                </div>

            </div>

        </BrowserRouter>
    );
}

export default App;


// import React, { useState } from 'react';
// import {
//     BrowserRouter,
//     Routes,
//     Route,
//     Navigate
// } from 'react-router-dom';
// import Login from './components/Login';
// import UsersList from './components/UsersList';

// function App() {

//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     return (

//         <div>

//             {
//                 isLoggedIn
//                 ?
//                 <UsersList />
//                 :
//                 <Login setIsLoggedIn={setIsLoggedIn} />
//             }

//         </div>

//     );
// }

// export default App;

// import React, { useState } from 'react';
// import {
//     BrowserRouter,
//     Routes,
//     Route,
//     Navigate
// } from 'react-router-dom';

// import Sidebar from './components/Sidebar';
// import Dashboard from './components/Dashboard';
// import UsersList from './components/UsersList';
// import CreateUser from './components/CreateUser';
// import Login from './components/Login';

// function App() {

//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     if (!isLoggedIn) {
//         return <Login setIsLoggedIn={setIsLoggedIn} />;
//     }

//     return (

//         <BrowserRouter>

//             <div style={{ display: 'flex' }}>

//                 <Sidebar setIsLoggedIn={setIsLoggedIn} />

//                 <div style={{ flex: 1, padding: '20px' }}>

//                     <Routes>

//                         <Route
//                             path="/"
//                             element={<Navigate to="/dashboard" />}
//                         />

//                         <Route
//                             path="/dashboard"
//                             element={<Dashboard />}
//                         />

//                         <Route
//                             path="/users"
//                             element={<UsersList />}
//                         />

//                         <Route
//                             path="/create-user"
//                             element={<CreateUser />}
//                         />

//                     </Routes>

//                 </div>

//             </div>

//         </BrowserRouter>
//     );
// }

// export default App;