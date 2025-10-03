
import backgroundImage from "../assets/backgroundImage.png";
import {assets} from "../assets/assets"
import { useNavigate } from "react-router-dom"
const HeroSection = () => {
const navigate = useNavigate()

  return (
    <div
      className="flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 bg-cover bg-center h-screen"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
        <img src={assets.marvelLogo} alt="" className="max-h-11 lg:h-11 mt-20" />
        <h1 className="text-5l md:text-[70px] md:leading-18 font-semibold max-w-110">Guardians <br /> of Galaxy</h1>
        <button onClick={() => navigate("/movies")} className="flex items-center bg-primary px-6 py-3 text-sm hover:bg-primary-dull transition rounded-full font-meduim cursor-pointer">Explore Movies</button>
      {/* <h1>Hero</h1> */}
    </div>
  );
};

export default HeroSection;
