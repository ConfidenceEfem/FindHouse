import React from 'react'
import styled from "styled-components"
import Header from './components/Header'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import HomePage from './pages/HomePage'
import RentPage from './pages/RentPage'
import "./App.css"
import {BrowserRouter, Routes, Route} from "react-router"
import VerifyEmailPage from './pages/VerifyEmailPage'
const App = () => {
  return (
    <Container>
      <BrowserRouter>
      <Header/>
      <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/rent" element={<RentPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
    </Routes>

      </BrowserRouter>
      {/* <LoginPage/> */}
      {/* <RegisterPage/> */}
      {/* <HomePage/> */}
      {/* <RentPage/> */}
    </Container>
  )
}

export default App

const Container = styled.div`
width: 100%;
/* height: 100%; */

/* background-color: red; */
/* padding-bottom: 50px; */
`