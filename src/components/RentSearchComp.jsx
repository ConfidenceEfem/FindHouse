import React from 'react'
import styled from "styled-components"

const RentSearchComp = () => {
  return (
    <Container>
        <Wrapper>
            <SearchComp>
                <SearchIcon>
                    S
                </SearchIcon>
                <SearchInput/>
            </SearchComp>
            <SelectComponents>
                {/* All Select type will be here */}
            </SelectComponents>
        </Wrapper>
    </Container>
  )
}

export default RentSearchComp

const SelectComponents = styled.div``

const SearchInput = styled.input`
border: none;
flex: 1;
height: 100%;
outline: none;
background-color: transparent;
font-family: "Work Sans", sans-serif;
`
const SearchIcon = styled.div``

const SearchComp = styled.div`
width: 300px;
background-color: #F3F4F6;
height: 40px;
border-radius: 8px;
display:flex;
align-items: center;
padding: 4px 7px;
gap: 5px;
`

const Wrapper = styled.div`
width: 90%;
display: flex;
align-items: center;
`

const Container = styled.div`

width: 100%;
height: 70px;
background-color:white;
box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 4px;
display: flex;
justify-content: center;
align-items: center;
`