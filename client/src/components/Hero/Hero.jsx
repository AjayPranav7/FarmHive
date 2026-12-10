import "./Hero.css";

import CountUp from "react-countup";
import { motion } from "framer-motion";
import SearchBar from "../SearchBar/SearchBar";
const Hero = () => {
  return (
    <section className="hero-wrapper">
      <div className="paddings innerWidth flexCenter hero-container">
        {/* left side */}
        <div className="flexColStart hero-left">
          <div className="hero-title">
            <div className="orange-circle" />
            <motion.h1
            initial={{ y: "2rem", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 2,
              type: "ease-in",
            }}
            >
              Unlocking <br />
              Land. Empowering
              <br /> Farmers.
            </motion.h1>
          </div>
          <div className="flexColStart secondaryText flexhero-des">
            <span>FarmHive is a platform that links landowners with </span> skilled farmers,
            fostering partnerships that benefit both parties while <span>enhancing agricultural productivity.</span>
          </div>

          <SearchBar/>

          <div className="flexCenter stats">
            <div className="flexColCenter stat">
              <span>
                <CountUp start={800} end={1000} duration={4} /> <span>+</span>
              </span>
              <span className="secondaryText">Happy Customers</span>
            </div>

            <div className="flexColCenter stat">
              <span>
                <CountUp start={550} end={600} duration={4} /> <span>+</span>
              </span>
              <span className="secondaryText">Verified Sites</span>
            </div>

            <div className="flexColCenter stat">
              <span>
                <CountUp end={20} /> <span>+</span>
              </span>
              <span className="secondaryText">Total Districts</span>
            </div>
          </div>
        </div>

        {/* right side */}
        <div className="flexCenter hero-right">
          <motion.div
            initial={{ x: "7rem", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              duration: 2,
              type: "ease-in",
            }}
            className="image-container"
          >
            <img src="./hero-image.png" alt="houses" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
