import { useRef, useState } from "react";
import { checkValidateData } from "../utils/validation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import NetflixNavbar from "./Navbar";
import { useDispatch } from "react-redux";
import { addUser } from "../slices/userSlice";

const AuthForm = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const toggleForm = () => setIsSignIn((prev) => !prev);

  const handleButtonClick = (e) => {
    e.preventDefault();

    const name = nameRef.current?.value;
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;

    // Pass "name" only when signing up
    const validationError = isSignIn
      ? checkValidateData(undefined, email, password)
      : checkValidateData(name, email, password);

    if (validationError) {
      toast.error(validationError);
      return;
    }

    // if (isSignIn) {
    //   toast.success("Signed in successfully!");
    // } else {
    //   toast.success("Account created successfully!");
    // }

    if (!isSignIn) {
      //signUp logic
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name,
            photoURL: "https://avatars.githubusercontent.com/u/173458857?v=4",
          })
            .then(() => {
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                })
              );
              navigate("/browse");
              toast.success("Account created successfully!");
            })
            .catch((error) => {
              toast.error(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          toast.error(errorCode + "-" + errorMessage);
          console.log(errorCode, errorMessage);
        });
    } else {
      //signIn logic
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          const user = userCredential.user;
          // console.log(user);
          toast.success("Signed in successfully!");
          navigate("/browse");
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.log(error);
          console.log(errorCode + "====" + errorMessage);
          toast.error(
            errorCode === "auth/invalid-credential"
              ? "User not found"
              : errorMessage
          );
        });
    }
  };

  return (
    <div className="relative z-10 flex flex-col items-center">
      {/* Toast Notification */}
      <ToastContainer position="top-center" autoClose={3000} theme="dark" />
      <NetflixNavbar />
      {/* Auth Form */}
      <div className="bg-black/75 px-10 py-12 rounded-md w-[380px] text-white mt-20 shadow-lg">
        <h2 className="text-3xl font-semibold mb-6 text-center">
          {isSignIn ? "Sign In" : "Sign Up"}
        </h2>

        <form onSubmit={handleButtonClick} className="flex flex-col gap-4">
          {!isSignIn && (
            <input
              ref={nameRef}
              type="text"
              placeholder="Full Name"
              className="p-3 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none"
            />
          )}

          <input
            ref={emailRef}
            type="email"
            placeholder="Email or mobile number"
            className="p-3 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none"
          />
          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            className="p-3 rounded bg-[#333] text-white placeholder-gray-400 focus:outline-none"
          />

          <button
            type="submit"
            className="bg-red-600 py-3 mt-2 rounded font-semibold hover:bg-red-700 transition"
          >
            {isSignIn ? "Sign In" : "Sign Up"}
          </button>
        </form>

        {/* Divider + Extra options */}
        {isSignIn && (
          <>
            <div className="flex items-center my-4">
              <div className="flex-grow h-px bg-gray-700"></div>
              <span className="text-sm text-gray-400 px-2">OR</span>
              <div className="flex-grow h-px bg-gray-700"></div>
            </div>

            <button className="bg-[#333] w-full text-white py-2 rounded font-medium hover:bg-[#444] transition">
              Use a sign-in code
            </button>

            <p className="text-sm text-gray-400 mt-3 cursor-pointer hover:underline">
              Forgot password?
            </p>
          </>
        )}

        {/* Toggle form */}
        <p className="mt-6 text-gray-400 text-sm text-center">
          {isSignIn ? "New to Netflix?" : "Already have an account?"}{" "}
          <span
            className="text-white font-medium cursor-pointer hover:underline"
            onClick={toggleForm}
          >
            {isSignIn ? "Sign up now." : "Sign in now."}
          </span>
        </p>

        <p className="text-xs text-gray-500 mt-4 text-center">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
