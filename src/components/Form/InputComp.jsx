import React from 'react'
import styled from "styled-components"
import { colors } from '../../global/globalStyles'

const InputComp = ({styles , ...otherProps}) => {
  return (
    <Input
    
    {...otherProps}
    style={styles}
    // style={{
    //     gridColumn:"span 2"
    // }}
    />
  )
}

export default InputComp

const Input = styled.input`
/* padding: 12px 3px; */
border-radius: 3px;
/* border: 1px solid ${colors.primary}; */
display:flex;
flex: 1;
outline: none;
border: none;
height: 100%;



font-family: "Work Sans", sans-serif;
&:focus{
    border: none;
    
}
&:active{
    border:none;
}
`
