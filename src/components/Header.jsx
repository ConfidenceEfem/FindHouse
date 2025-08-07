import React from 'react'
import styled from "styled-components"
import { colors } from '../global/globalStyles'
import MenuIcon from '@mui/icons-material/Menu';
import { NavLink } from "react-router";

const Header = () => {
  return (
    <Container>
        <Wrapper>
            <LeftItems>
                <MobileSideBar>
                    <MenuIcon/>
                    
                </MobileSideBar>
                <NavLink to={"/"}>

                <Logo>FindHouse</Logo>
                </NavLink>
                <Navs dr>
                    <Nav to="/">Buy</Nav>
                    <Nav to="/rent">Rent</Nav>
                    <Nav to="/">Short Let</Nav>
                    <Nav to="/">About</Nav>
                    <Nav to="/">Blogs</Nav>
                </Navs>
            </LeftItems>
            <RightItems>
                <Navs >
                    <Nav to="/login">Log in</Nav>
                    <Nav to="/register">Sign up</Nav>
                    <Nav style={{
                        padding: "10px 20px",
                        backgroundColor:colors.primary,
                        color: colors.white,
                        borderRadius: "5px"
                    }}>Post Property</Nav>

                </Navs>
                <LoginMobile>Log In</LoginMobile>
                
            </RightItems>
        </Wrapper>
    </Container>
  )
}

export default Header

const MobileSideBar = styled.div`
display:none;

@media screen and (max-width: 769px){
    display: flex;
}
`

const LoginMobile = styled.div`

display:none;

@media screen and (max-width: 500px){
    display: flex;
    padding: 6px 20px;
    background-color: ${colors.primary};
    color: ${colors.white};
    font-size: 14px;
    border-radius: 4px;
}
`


const Nav = styled(NavLink)`
/* cursor: pointer; */
transform: scale(1);
transition:  all 550ms;
font-size: 16px;
color: ${colors.primary};
&:hover{
    transform: scale(1.02);
    
}
@media screen and (max-width: 900px){
    font-size: 14px;
}
`


const Navs = styled.div`
display: flex;
gap: 25px;
align-items: center;
@media screen and (max-width: 900px){
    gap: 15px;
}
@media screen and (max-width: 769px){
    display: ${({dr})=> (dr? "none": "flex")}
}
@media screen and (max-width: 500px){
    display: none;
}
`
const Logo = styled.div`
font-size: 14px;
color: ${colors?.primary};
font-weight: bold;
/* font-style: italic; */
`
const RightItems = styled.div`
display: flex;
align-items: center;
`
const LeftItems = styled.div`
display: flex;
align-items: center;
flex: 1;
gap: 40px;
`
const Wrapper = styled.div`
display:flex;
width: 90%;
display: flex;
align-items: center;
`

const Container = styled.div`
width: 100%;
height: 90px;
background-color: white;
box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
display: flex;
justify-content: center;
position: fixed;
z-index: 5;
/* background-color: red; */
`