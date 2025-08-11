import styled from "styled-components";
import { colors } from "../global/globalStyles";
import InputComp from "../components/Form/InputComp";
import ButtonComp from "../components/Form/ButtonComp";
import GoogleIcon from "@mui/icons-material/Google";
import FacebookIcon from "@mui/icons-material/Facebook";
import PasswordToggle from "../components/Form/PasswordToggle";
import * as yup from "yup";
import { Formik } from "formik";
import {auth, db} from "../firebase/FirebaseConfig"
import ErrorMessage from "../components/Form/ErrorMessage";
import { createAndStoreNewUserData, signUpNewUser } from "../firebase/FirebaseApiFunctions";
import InputField from "../components/Form/InputField";
import { NavLink, useNavigate } from "react-router";
import { useState } from "react";
import Swal from "sweetalert2";


const RegisterPage = () => {

const navigate = useNavigate()

  const [loading, setLoading] = useState(false)

  const userSchema = yup.object().shape({
    firstName: yup.string().required().label("First Name"),
    lastName: yup.string().required().label("Last Name"),
    email: yup.string().required().email().label("Email"),
    phoneNumber: yup.number().required().label("Phone Number"),
    role: yup.string().required().label("Role"),
    password: yup.string().required().label("Password"),
  });



  const registerANewUser = async (values) => {
   setLoading(true)
    const {email, password} = values
    console.log(email,password)



try{
   
     const newUser = await createAndStoreNewUserData(values,setLoading)
     console.log("New user created", newUser)
     setLoading(false)
    Swal.fire({
  title: 'User Registered',
  text: 'You have signed up successfully',
  icon: 'success',
  showConfirmButton: false,
  timer: 1500
}).then(()=>{
  navigate("/verify-email", {
    state: {
      email: values?.email
    }
  })
})

    }catch(error){

      setLoading(false)
      console.log("error", error)
    }

  
  }

  const socialsLoginPermitted = [
    {
      label: "Google",
      icon: <GoogleIcon fontSize="35" />,
    },
    {
      label: "Facebook",
      icon: <FacebookIcon fontSize="35" />,
    },
  ];

  return (
    <Container>
      <LoginCard>
        <Head>
          <Title>Register on FindHouse</Title>
          <RedirectTag>
            Have an Account ? 
            <RedirectUser to={"/login"}>Sign In</RedirectUser>
          </RedirectTag>
          <SignUpWithSocials>
            {socialsLoginPermitted?.map(({ icon, label }) => (
              <SocialButton>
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
          validationSchema={userSchema}
          onSubmit={async (values) => {
            console.log(values)
          await  registerANewUser(values)
          }}
        >
          {({handleSubmit, handleChange,values, setFieldValue, errors, setFieldTouched, touched}) => (
            <FormCard onSubmit={handleSubmit}>
              <Div>
                <InputField
                placeholder="First Name"
                 value={values.firstName}
                 onBlur={()=>{
                  setFieldTouched("firstName")
                 }}
              onChange={handleChange("firstName")}
                />
            
              <ErrorMessage error={errors?.firstName} visible={touched?.firstName}/>
               
              </Div>
              <Div>
            
              <InputField
              placeholder="Last Name" 
              value={values.lastName}
              onChange={handleChange("lastName")}
              onBlur={()=>{
                setFieldTouched("lastName")
              }}
              />
              <ErrorMessage error={errors?.lastName} visible={touched?.lastName}/>
              </Div>
              <Div>
               
              <InputField
              placeholder="Email Address" 
              value={values.email}
              onBlur={()=>{
                setFieldTouched("email")
              }}
              onChange={handleChange("email")}
              type="email"
              />
              <ErrorMessage error={errors?.email} visible={touched?.email}/>
              </Div>
              <Div>
                <InputField
                placeholder="Phone Number" 
              value={values.phoneNumber}
              onBlur={()=>{
                setFieldTouched("phoneNumber")
              }}
              onChange={handleChange("phoneNumber")}
                />


                  
              <ErrorMessage error={errors?.phoneNumber} visible={touched?.phoneNumber}/>
              </Div>
             
             
           
         
              <RolesComp>
                <Roles
                  onClick={() => {
                    setFieldValue("role", "user")
                  }}
                  style={{
                    backgroundColor:
                      values["role"] === "user" ? colors.primary : colors.white,
                    color: values["role"] === "user" ? colors.white : colors.primary,
                  }}
                >
                  User
                </Roles>
                <Roles
                  onClick={() => {
                  setFieldValue("role", "agent",)
                  }}
                  style={{
                    backgroundColor:
                      values["role"] === "agent" ? colors.primary : colors.white,
                    color: values["role"] === "agent" ? colors.white : colors.primary,
                    
                  
                  }}
                >
                  Agent
                </Roles>
                <Roles
                  onClick={() => {
                    setFieldValue("role", "landlord")
                  }}
                  style={{
                    backgroundColor:
                      values["role"] === "landlord" ? colors.primary : colors.white,
                    color: values["role"] === "landlord" ? colors.white : colors.primary,
                  }}
                >
                  Landlord
                </Roles>
              </RolesComp>
                <Div
                style={{
                  display:"grid",
                  gridColumn: "span 2"
                }}
                >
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
                  onBlur={()=>{
                    setFieldTouched("password")
                  }}
                  
                  />
            
              <ErrorMessage error={errors?.password} visible={touched?.password}/>
                </Div>
              <ButtonComp label={"Register"} loading={loading}/>
            </FormCard>
          )}
        </Formik>
      </LoginCard>
    </Container>
  );
};

export default RegisterPage;

const Div = styled.div`
display:flex;
flex-direction: column;
gap: 5px;
width: auto;

`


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
  grid-template-columns: repeat(2, 1fr);
  column-gap: 10px;
  row-gap: 25px;
  grid-column: span 2;
  width: 100%;
  /* gap:20px; */
  @media screen and (max-width: 500px) {
    width: 100%;
    column-gap: 7px;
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
  gap: 10px;
  @media screen and (max-width: 500px) {
    font-size: 14px;
  }
`;

const LoginCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin-top: 40px;
  width: 500px;
  @media screen and (max-width: 600px) {
    width: 90%;
  }
`;

const Container = styled.div`
  /* width: 100vw; */
  width: 100%;
  display: flex;
  justify-content: center;
  padding-top: 70px;
  padding-bottom: 40px;
`;
