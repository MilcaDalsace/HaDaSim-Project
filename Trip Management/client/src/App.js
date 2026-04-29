import React, { Component } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Login from "./pages/Login";                 // דף כניסה
import StudentListPage from "./pages/StudentListPage"; // דף תלמידות

export default function App() {
  return (
    // BrowserRouter עוטף את כל האפליקציה ומאפשר ניווט
    <BrowserRouter >
      <Routes>
        {/* "/" — דף הבית הוא דף הכניסה */}
        <Route path="/" element={<Login />} />

        {/* "/students" — הדף שאליו מגיעים אחרי כניסה מוצלחת */}
        {/* <Route path="/students" element={<StudentListPage lang="he" dir="rtl"/>} /> */}
        <Route path="/teachers" element={<StudentListPage lang="he" dir="rtl"/>} />
      </Routes>
    </BrowserRouter>
  );
}