import React, { useState } from "react";
import styled from "styled-components";
import ButtonComp from "../components/Form/ButtonComp";
import InputComp from "../components/Form/InputComp";
import { colors } from "../global/globalStyles";
import {
  checkAndVerifyOTP,
  generateAndStoreOtp,
} from "../firebase/FirebaseApiFunctions";
import { useLocation } from "react-router";
import { Formik } from "formik";

const VerifyEmailPage = ({ email }) => {
  const location = useLocation();

  const [loading, setLoading] = useState(false)

  const data = location?.state;

  console.log("data from use navigate", data);

  const getUserId = localStorage.getItem("userId")

  

  return (
    <Container>
      <Formik
        initialValues={{
          otp: "",
          email: data?.email,
        }}
        onSubmit={async (e) => {
            console.log(e)
          await checkAndVerifyOTP( e.otp,getUserId, setLoading);
        }}
      >
        {({handleChange,handleSubmit, setFieldTouched}) => (
          <VerifyCard onSubmit={handleSubmit}>
            <Top>
              <Title>Verify your Email</Title>
              <Subtitle>
                Please enter the verification code sent to your email: {email}
              </Subtitle>
            </Top>
            <Form>
              <InputComp
                placeholder={"Enter verification code"}
                styles={{
                  width: "100%",
                  outline: `1px solid ${colors.primary}`,
                  textAlign: "center",
                  height: "35px",
                  marginBottom: "20px",
                }}
 onChange={handleChange("otp")}
   onBlur={()=>{
                  setFieldTouched("otp")
                 }}
                 
              />
              <ButtonComp
                label={"Verify Email"}
                loading={loading}
                styles={{
                  width: "100%",
                  left: "0%",
                }}
              />
            </Form>
            <Bottom>
              Not recieved yet?{" "}
              <ResendText
                onClick={async () => {
                  await generateAndStoreOtp(email);
                }}
              >
                Resend Verification Code
              </ResendText>
            </Bottom>
          </VerifyCard>
        )}
      </Formik>
    </Container>
  );
};

export default VerifyEmailPage;

const ResendText = styled.div`
  color: ${colors.primary};
  cursor: pointer;
  margin-left: 5px;
  transform: scale(1);
  transition: all 550ms;
  &:hover {
    transform: scale(1.02);
  }
`;

const Subtitle = styled.div`
  font-size: 14px;
  @media screen and (max-width: 600px) {
    font-size: 12px;
  }
`;

const Title = styled.div`
  font-size: 30px;
  color: ${colors.primary};
  font-weight: bold;
  @media screen and (max-width: 500px) {
    font-size: 22px;
  }
`;

const VerifyCard = styled.div`
  width: 450px;
  background-color: white;
  padding: 25px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media screen and (max-width: 600px) {
    width: 80%;
  }
`;

const Form = styled.form`
  width: 100%;
  gap: 20px;
  /* display:flex;
flex-direction: column; */
`;

const Top = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const Bottom = styled.div`
  display: flex;
  font-size: 14px;
  @media screen and (max-width: 600px) {
    font-size: 12px;
  }
  @media screen and (max-width: 320px) {
    font-size: 10px;
  }
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding-top: 130px;
  padding-bottom: 40px;
  /* background-color: #eee; */
`;
