import React, { useState } from "react";
import styled from "styled-components";
import InputComp from "./InputComp";
import { colors } from "../../global/globalStyles";
import PasswordToggle from "./PasswordToggle";

const InputField = ({ name, type, ...otherProps }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Container>
      <InputComp
        {...otherProps}
        type={name === "password" ? (showPassword ? type : "password") : type}
      />
      {name === "password" ? (
        <PasswordToggle
          toggleShowPassword={toggleShowPassword}
          showPassword={showPassword}
        />
      ) : null}
    </Container>
  );
};

export default InputField;

const Container = styled.div`
  padding: 8px 5px;
  border-radius: 3px;
  border: 1px solid ${colors.primary};
  display: flex;
  align-items: center;
  /* background-color: red; */
`;
