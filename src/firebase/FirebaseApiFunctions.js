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

export const generateAndStoreOtp = async (email) => {

 try {

  const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();
  
  console.log("generated otp", generateOTP());

const docRef = doc(db, "otps", email )

const docSnap = await getDoc(docRef)

if(docSnap?.exists){
await deleteDoc(docRef).then(async ()=>{
    await setDoc(docRef, {
    otp: generateOTP(),
    createdAt: serverTimestamp(),
    email: email
  });  
})
}else{
      await setDoc(docRef, {
    otp: generateOTP(),
    createdAt: serverTimestamp(),
    email: email
  });
}
 } catch (error) {
    return error
 }
};

export const checkAndVerifyOTP = async (email, userOtp, setLoading) => {
try {
    setLoading(true)
    const docRef =  doc(db, "otps", email)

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

    // Step 1: Query for the document where email matches
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("email", "==", email));
    const querySnapshot = await getDocs(q);


    console.log(querySnapshot, "all documents")
    if (querySnapshot?.empty) {
      console.log("No user found with that email");
      return;
    }

    // Step 2: Get the document ID (assuming email is unique)
    const userDoc = querySnapshot?.docs?.[0]; 
    console.log("userDoc", userDoc)
    const docRefUser = doc(db, "users", userDoc?.id);

    // Step 3: Update the field
    await updateDoc(docRefUser, {
      isEmailVerified: true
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

export const createAndStoreNewUserData = async (value) => {
  try {
    console.log("user data gotten in the api function", value);
    const newUser = await signUpNewUser(value);
    console.log("User created on auth", newUser);
    if (newUser) {
      console.log("before user data is created", value);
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
        console.log("email using in registerring",value?.email)
        console.log("User is created on firestore")
            // calling generate otp 
        await generateAndStoreOtp(value?.email);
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
