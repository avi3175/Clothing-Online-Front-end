import React from "react";
import Slider from "./Slider";
import Grid from "./Grid";
import Hats from "./Hats";
import Footer from "../components/Footer";
import Sunglass from "./Sunglass";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      className="text-center p-4"
      style={{ fontFamily: "'Story Script', cursive" }}
    >
      <img
        src="https://marketplace.canva.com/EAGJEBTu9WM/1/0/1600w/canva-dark-girl-desktop-wallpaper-NzMONWhtiTU.jpg"
        alt="Dark Girl"
        className="mx-auto max-w-full h-auto rounded-lg shadow-lg"
      />
      <h1 className="text-4xl font-bold">CLOTHINGS</h1>

      <Link to={"/products"}>
        <Slider></Slider>
      </Link>

      <h1 className="text-4xl font-bold">SNEAKERS</h1>

      <Link to={"/products"}>
        <Grid></Grid>
      </Link>

      <h1 className="text-4xl font-bold">HATS</h1>

      <Link to={"/products"}>
        <Hats></Hats>
      </Link>

      <Link to={"/products"}>
        <Sunglass></Sunglass>
      </Link>
      <Footer></Footer>
    </div>
  );
};

export default Home;
