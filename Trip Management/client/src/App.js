import React, { Component } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Login from "./pages/Login";
import StudentListPage from "./pages/StudentListPage";

// The main App component sets up the routing for the application
export default function App() {
  return (
    <BrowserRouter >
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/teachers" element={<StudentListPage lang="he" dir="rtl"/>} />
      </Routes>
    </BrowserRouter>
  );
}