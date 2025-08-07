import React from 'react'
import styled from "styled-components"
import { colors } from '../../global/globalStyles'
import CircularProgress from '@mui/material/CircularProgress';

const ButtonComp = ({label, styles, loading}) => {
  return (
    <Button
    type='submit'
    style={styles}
    >
    {loading? 
    <CircularProgress size="20px" color="white"/> : label}
    </Button>
  )
}

export default ButtonComp

const Button = styled.button`
background-color: ${colors.primary};
font-family: "Work Sans", sans-serif;
border: none;
outline: none;
color: ${colors.white};
position: relative;
left: 50%;
display:flex;
justify-content: center;
align-items: center;
padding: 10px 0;
border-radius: 4px;
transform: scale(1);
transition:  all 550ms;
cursor:pointer;
&:hover{
    transform: scale(1.02);
    
}
`