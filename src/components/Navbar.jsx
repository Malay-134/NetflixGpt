import { useState, useEffect } from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../slices/userSlice";
import { logo } from "../utils/constants";

export default function NetflixNavbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const [scrolled, setScrolled] = useState(false);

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
    return () => unsubscribe;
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
        console.log(error)
        navigate("/error");
      });
  };
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Left: Netflix Logo */}
        <a href="#">
          <img
            src={logo}
            alt="Netflix Logo"
            className="h-8 w-auto"
          />
        </a>

        {/* Right: User Avatar + Sign Out */}
        {user && (
          <div className="flex items-center gap-4">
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
