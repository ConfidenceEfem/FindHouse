import React, { useState } from "react";
import styled from "styled-components";
import { colors } from "../global/globalStyles";
import InputComp from "../components/Form/InputComp";
import ButtonComp from "../components/Form/ButtonComp";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import * as yup from "yup";
import { Formik } from "formik";
import PasswordToggle from "../components/Form/PasswordToggle";
import InputField from "../components/Form/InputField";
import { googleSignIn, signInUser } from "../firebase/FirebaseApiFunctions";
import ErrorMessage from "../components/Form/ErrorMessage";
import {NavLink} from "react-router"
const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const socialsLoginPermitted = [
    {
      label: "Google",
      icon: <GoogleIcon fontSize="35" />,
      fn: () => {
        console.log("i was cliccked");
        googleSignIn();
      },
    },
    {
      label: "Facebook",
      icon: <FacebookIcon fontSize="35" />,
      fn: () => {
        console.log("hello still working");
      },
    },
  ];

  const schema = yup.object().shape({
    email: yup.string().required().email().label("Email"),
    password: yup.string().required().label("Password"),
  });

  const loginUser = async (value) => {
    try {
      console.log("before logged in");
      const loggedIn = await signInUser(value);
      console.log("after logged in");
      console.log("Logged in user successfully", loggedIn);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container>
      <LoginCard>
        <Head>
          <Title>Welcome, Log In to your Account</Title>
          <RedirectTag>
            No Account ? <RedirectUser to="/register">Sign Up</RedirectUser>
          </RedirectTag>
          <SignUpWithSocials>
            {socialsLoginPermitted?.map(({ icon, label, fn }) => (
              <SocialButton
                onClick={() => {
                  console.log("click from inside logo");
                  fn();
                }}
              >
                {icon}
                <SocialTitle> {label}</SocialTitle>
              </SocialButton>
            ))}
          </SignUpWithSocials>
        </Head>
        <ContinueWithEmailContainer>
          <Line />
          <ContinueWithEmailtext>
            or continue with your email{" "}
          </ContinueWithEmailtext>
        </ContinueWithEmailContainer>
        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            phoneNumber: "",
            role: "user",
            password: "",
          }}
          validationSchema={schema}
          onSubmit={async (values) => {
            loginUser(values);
          }}
        >
          {({
            handleChange,
            values,
            handleSubmit,
            setFieldTouched,
            errors,
            touched,
          }) => (
            <FormCard onSubmit={handleSubmit}>
              <Div>
                <InputField
                  placeholder="Email Address"
                  value={values.email}
                  onBlur={() => {
                    setFieldTouched("email");
                  }}
                  onChange={handleChange("email")}
                  type="email"
                />
                <ErrorMessage error={errors?.email} visible={touched?.email} />
              </Div>

              <Div>

              <InputField
                placeholder="Password"
                styles={{
                  display: "flex",
                  flex: 1,
                  border: "none",
                }}
                name="password"
                value={values.password}
                onChange={handleChange("password")}
                onBlur={() => {
                  setFieldTouched("password");
                }}
              />

              <ErrorMessage
                error={errors?.password}
                visible={touched?.password}
              />
              </Div>

              <ButtonComp
                label={"Login"}
                styles={{
                  left: "0%",
                }}
              />
            </FormCard>
          )}
        </Formik>
      </LoginCard>
    </Container>
  );
};

export default LoginPage;

const Div = styled.div`
display:flex;
flex-direction: column;
gap: 10px;
`;

const Roles = styled.div`
  color: ${colors.white};
  background-color: ${colors.primary};
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 8px 0;
  border-radius: 4px;
  cursor: pointer;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
  border: 2px solid ${colors.primary};
  @media screen and (max-width: 500px) {
    font-size: 13px;
  }
`;

const RolesComp = styled.div`
  display: grid;
  grid-column: span 2;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 10px;
`;

const PasswordInput = styled.div`
  display: flex;
  grid-column: span 2;
  align-items: center;
  border: 1px solid ${colors.primary};
  padding: 0 5px;
  border-radius: 4px;
`;

const FormCard = styled.form`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  column-gap: 10px;
  row-gap: 25px;
  grid-column: span 2;
  width: 100%;
  @media screen and (max-width: 500px) {
    width: 100%;
    column-gap: 10px;
  }
`;

const ContinueWithEmailtext = styled.div`
  background-color: white;
  position: absolute;
  top: -10px;
  left: 150px;
  padding: 0 10px;
  font-size: 14px;
  /* width: 100%; */
  @media screen and (max-width: 500px) {
    font-size: 10px;
    left: 120px;
  }
`;

const Line = styled.div`
  border: 1px solid lightgray;
`;

const ContinueWithEmailContainer = styled.div`
  position: relative;
`;

const SocialTitle = styled.div``;

const SocialButton = styled.div`
  width: 200px;
  height: 40px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid ${colors.primary};
  cursor: pointer;
  gap: 10px;
  transform: scale(1);
  transition: all 550ms;
  &:hover {
    transform: scale(1.02);
    background-color: ${colors.primary};
    color: ${colors.white};
  }
`;

const SignUpWithSocials = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const RedirectUser = styled(NavLink)`
  color: ${colors.primary};
  cursor: pointer;
`;

const RedirectTag = styled.div`
  display: flex;
  gap: 20px;
  font-size: 18px;
  @media screen and (max-width: 500px) {
    font-size: 15px;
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

const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  @media screen and (max-width: 500px) {
    font-size: 14px;
  }
`;

const LoginCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 35px;
  margin-top: 40px;
  width: 500px;
  @media screen and (max-width: 600px) {
    width: 90%;
  }
`;

const Container = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  /* background-color: red; */
  padding-top: 80px;
`;
