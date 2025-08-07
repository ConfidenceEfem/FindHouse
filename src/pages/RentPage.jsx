import React from 'react'
import styled from "styled-components"
import RentSearchComp from '../components/RentSearchComp'
import ListLodgeCard from '../components/Cards/ListLodgeCard'

const RentPage = () => {
  return (
    <Container>
        <RentSearchComp/>
        <Wrapper>
            <LeftContainer>
                <DescriptionContainer>
                    <DescTitle>Lodges for Rent in Ifite</DescTitle>
                    <Description>
                    The average price of houses for sale is ₦150,000,000 The most expensive house costs ₦1,000,000,000. while the cheapest costs ₦500,000. We have a total of 37,082 Property for sale in Nigeria updated on 24 Dec 2024. Among these properties are houses, lands, shops, apartments, flats and commercial spaces . Every Real Estate in Nigeria posted on this site is verified by real estate agents . We also have cheap houses for rent and cheap houses for sale . Refine your property search by price, number of beds and type of property.
                    </Description>
                </DescriptionContainer>
                <ListedLodgeContainer>
                    <ListLodgeCard/>
                </ListedLodgeContainer>
            </LeftContainer> 
            <RightContainer></RightContainer>
        </Wrapper>
    </Container>



  )
}

export default RentPage

const Containers = styled.div`
    width: 100%;

`

const Description = styled.div`
letter-spacing: 0.5px;
line-height: 28px;
font-size: 15px;
`

const DescTitle = styled.div`
margin-bottom: 20px;
font-size: 22px;
font-weight: bold;
`

const DescriptionContainer = styled.div`
width: 100%;
`

const ListedLodgeContainer = styled.div`
width: 100%;
`

const RightContainer = styled.div`
width: 300px;
background-color: white;
border: 2px solid black;
height: 400px;
@media screen and (max-width: 1200px){
    display:none;
}
`

const LeftContainer = styled.div`
flex: 1;
display:flex;
flex-direction: column;
gap: 20px;
/* background-color: red; */

`

const Wrapper = styled.div`
width: 90%;
display:flex;
/* gap: 30px; */
`

const Container = styled.div`
display:flex;
flex-direction: column;
gap: 50px;
width: 100%;
align-items: center;
padding-bottom: 50px;
padding-top: 90px;
`