import React from 'react'
import styled from "styled-components"
import {useFormikContext} from "formik"

const FormField = () => {

    const {handleChange} = useFormikContext()
  return (
    <Div>
              <InputComp 
              placeholder="First Name" 
              value={values.firstName}
              onChange={handleChange("firstName")}
              />
              <ErrorMessage error={errors?.firstName}/>
               
              </Div>
  )
}

export default FormField

const Div = styled.div`
display:flex;
flex-direction: column;
gap: 5px;
width: auto;

`

