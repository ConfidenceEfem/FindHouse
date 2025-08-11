import { auth, db } from "./FirebaseConfig";
import { addDoc, setDoc, doc, serverTimestamp, getDoc, deleteDoc, getDocs, where, query, updateDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  deleteUser,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import otpGenerator from "otp-generator";

const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

export const googleSignIn = async () => {
  try {
    const signGoogle = await signInWithPopup(auth, googleProvider);

    console.log("sign in with google successful", signGoogle);
  } catch (error) {
    return error;
  }
};

export const facebookSignIn = async () => {
  try {
    const signFacebook = await signInWithPopup(auth, facebookProvider);

    console.log("sign in with facebook successful", signFacebook);
  } catch (error) {
    return error;
  }
};

export const signUpNewUser = async (value) => {
  const { email, password } = value;
  try {
    const newUser = await createUserWithEmailAndPassword(auth, email, password);
    return newUser;
  } catch (error) {
    ``;
    return error;
  }
};

export const signInUser = async (value) => {
  const { email, password } = value;
  console.log("this is email and password", email, password);
  try {
    const signIn = await signInWithEmailAndPassword(auth, email, password);
    console.log("this is sign in", signIn);
    return signIn;
  } catch (error) {
    return error;
  }
};


// generating and storing otp
export const generateAndStoreOtp = async (email,userId, setLoading) => {

 try {

  const generateOTP = () =>  {
    return  Math.floor(100000 + Math.random() * 900000).toString();
  }
  const otpExpiresAt = () =>{
    return Date.now() + 5 * 60 * 1000;
  }
  

const docRef = doc(db, "otps", userId )

const docSnap = await getDoc(docRef)

if(docSnap?.exists){
  console.log("this is when there is otp before deleting")
await deleteDoc(docRef)
console.log("this is otp after deleting")
  await setDoc(docRef, {
    otp: generateOTP(),
    createdAt: serverTimestamp(),
    email: email
  });  
}else{
  console.log("this is when there is no current existing otp")
      await setDoc(docRef, {
    otp: generateOTP(),
    createdAt: serverTimestamp(),
    email: email,
    otpExpiresAt: otpExpiresAt(),
  });
}
 } catch (error) {
  console.log("error during generating otp", error)
    return error
 }
};


// checking and verifying otp
export const checkAndVerifyOTP = async ( userOtp,userId, setLoading) => {
try {
    setLoading(true)
    const docRef =  doc(db, "otps", userId)
    const userDocRef =  doc(db, "users", userId)

    const snapDoc = await getDoc(docRef)

    console.log("otps documents", snapDoc)

    if(!snapDoc.exists) return console.log("expired otps")

        const otp =  await snapDoc?.get("otp")
        const createdAt =  await snapDoc?.get("createdAt")

        console.log("checking field otp",snapDoc?.get("otp"))
        console.log("checking field createdat",snapDoc?.get("createdAt"))

        console.log(otp,createdAt, "checking if document exist")

          const now = new Date();
  const expiration = createdAt.toDate().getTime() + 5 * 60 * 1000;
  if (now.getTime() > expiration)  {

    setLoading(false)
 return console.log("OTP expired");

  }else{
   console.log(userOtp, otp, typeof userOtp, typeof otp, "checking otp and userOtp")
    if(userOtp === otp){
    console.log("Email Verified")

     await updateDoc(userDocRef, { isEmailVerified: true}).then(()=>{

          Swal.fire({
        title: 'Email Verified Successfully',
        icon: 'success',
        showConfirmButton: false,
        timer: 1500
      })
     });

    setLoading(false)
    console.log("Email verification status updated");
    await deleteDoc(docRef);
}else{
    setLoading(false)
    console.log("Invalid OTP")
}
  }
} catch (error) {
    setLoading(false)
    return error
}
}

export const createAndStoreNewUserData = async (value, setLoading) => {
  try {
    const newUser = await signUpNewUser(value);
    if (newUser) {
      const user = newUser?.user;
      await setDoc(doc(db, "users", user?.uid), {
        firstName: value?.firstName,
        lastName: value?.lastName,
        email: user?.email,
        phoneNumber: value?.phoneNumber,
        role: value?.role,
        isEmailVerified: false,
        createdAt: serverTimestamp(),
      }).then(async (e) => {
            // calling generate otp 
        await generateAndStoreOtp(value?.email,user?.uid, setLoading);
        localStorage.setItem("userId", user?.uid)
            // returning user tokens
        const data = {
          message: "User created successfully",
          token: {
            accessToken: user?.stsTokenManager?.accessToken,
            refreshToken: user?.stsTokenManager?.refreshToken,
          },
        };

        return data;
      });

   
    } else {
      await deleteUser(newUser?.user?.uid);
      return console.log("Error creating user on auth");
    }
  } catch (error) {
    return error;
  }
};
