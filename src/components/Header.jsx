import { bgImg } from "../utils/constants";

const Header = () => {
  return (
    <div className="absolute inset-0 -z-20">
      <img
        src={bgImg}
        alt="Netflix background"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70"></div>
    </div>
  );
};

export default Header;