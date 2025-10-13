import { useState, useEffect } from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../slices/userSlice";
import { logo } from "../utils/constants";
import { toggleGptBtn } from "../slices/gptSlice";

export default function NetflixNavbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const gptSwitch = useSelector((store) => store.gpt.toggleBtn);
  const [scrolled, setScrolled] = useState(false);
console.log(user)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignout = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        console.log(error);
        navigate("/error");
      });
  };

  const handleToggle = () => {
    dispatch(toggleGptBtn());
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <a href="#">
          <img src={logo} alt="Netflix Logo" className="h-8 w-auto" />
        </a>

        {user && (
          <div className="flex items-center gap-4">
            <button
              onClick={handleToggle}
              className="bg-gradient-to-r from-purple-600 to-blue-500 text-white px-4 py-1.5 rounded-md font-medium text-sm shadow-md transition-all duration-300 hover:from-purple-700 hover:to-blue-600 hover:scale-105"
            >
              {gptSwitch ? "Home Page" : "GPT Search"}
            </button>

            <img
              src={user?.photoURL || "/userLogo.png"}
              alt="User"
              className="h-8 w-8 rounded-md object-cover"
            />

            <button
              onClick={handleSignout}
              className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition text-sm"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
