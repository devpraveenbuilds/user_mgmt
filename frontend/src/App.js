import React, { useState } from "react";

import "./styles/App.css";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* COMPONENTS */

import Login from "./components/Login";

import Sidebar from "./components/Sidebar";

import Dashboard from "./components/Dashboard";

import UsersList from "./components/UsersList";

import CreateUser from "./components/CreateUser";

function App() {
  /* LOGIN STATE */

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  /* PROTECTED ROUTE WRAPPER */

  const ProtectedLayout = ({ children }) => {
    if (!isLoggedIn) {
      return <Navigate to="/login" />;
    }

    return (
      <div className="app-layout">
        <Sidebar setIsLoggedIn={setIsLoggedIn} />

        <div className="main-content">{children}</div>
      </div>
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN ROUTE */}

        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login setIsLoggedIn={setIsLoggedIn} />
            )
          }
        />

        {/* DEFAULT ROUTE */}

        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* DASHBOARD */}

        <Route
          path="/dashboard"
          element={
            <ProtectedLayout>
              <Dashboard />
            </ProtectedLayout>
          }
        />

        {/* USERS */}

        <Route
          path="/users"
          element={
            <ProtectedLayout>
              <UsersList />
            </ProtectedLayout>
          }
        />

        {/* CREATE USER */}

        <Route
          path="/create-user"
          element={
            <ProtectedLayout>
              <CreateUser />
            </ProtectedLayout>
          }
        />

        {/* CATCH ALL */}

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
