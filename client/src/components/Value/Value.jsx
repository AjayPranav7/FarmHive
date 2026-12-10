import React, { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";
import "react-accessible-accordion/dist/fancy-example.css";
import { MdOutlineArrowDropDown } from "react-icons/md";
import data from "../../utils/accordion.jsx";
import "./Value.css";

const Value = () => {
  return (
    <section id="value" className="v-wrapper">
      <div className="paddings innerWidth flexCenter v-container">
        {/* Left side */}
        <div className="v-left">
          <div className="image-container">
            <img src="./value.png" alt="" />
          </div>
        </div>

        {/* Right side */}
        <div className="flexColStart v-right">
          <span className="orangeText">Our Value</span>
          <span className="primaryText">Value We Give to You</span>
          <span className="secondaryText">
            We are committed to connecting farmers and landowners for a better future.
            <br />
            We believe that the right partnership can transform agriculture and livelihoods.
          </span>

          <Accordion className="accordion" allowMultipleExpanded={false} preExpanded={[0]}>
            {data.map((item, i) => (
              <AccordionItemWithState key={i} uuid={i} item={item} />
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

// ✅ Separate component to handle AccordionItemState correctly
const AccordionItemWithState = ({ item, uuid }) => {
  const [className, setClassName] = useState("collapsed");

  return (
    <AccordionItem className={`accordionItem ${className}`} uuid={uuid}>
      <AccordionItemHeading>
        <AccordionItemButton className="flexCenter accordionButton">
          <AccordionItemState>
            {({ expanded }) => {
              setTimeout(() => setClassName(expanded ? "expanded" : "collapsed"), 0); // ✅ Works without breaking hooks
              return null;
            }}
          </AccordionItemState>
          <div className="flexCenter icon">{item.icon}</div>
          <span className="primaryText">{item.heading}</span>
          <div className="flexCenter icon">
            <MdOutlineArrowDropDown size={20} />
          </div>
        </AccordionItemButton>
      </AccordionItemHeading>
      <AccordionItemPanel>
        <p className="secondaryText">{item.detail}</p>
      </AccordionItemPanel>
    </AccordionItem>
  );
};

export default Value;
