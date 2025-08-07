import React from 'react'
import styled from "styled-components"

const ErrorMessage = ({error, visible}) => {

    if (!error || !visible) return null;
  return (
    <Container>{error} </Container>
  )
}

export default ErrorMessage

const Container = styled.div`
color: red;
font-size: 10px;
font-weight: 500;
`
