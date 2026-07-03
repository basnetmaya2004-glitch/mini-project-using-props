import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
    console.log(props.company);
  return (
    <div className="card">
      <div className="top">
        <img
          src={props.brandLogo}
          alt='Logo'
        />

        <button className="save-btn">
          <Bookmark size={20} />
        </button>
      </div>

      <div className="center">
        <h3>
          {props.company}
          <span>{props.datePosted}</span>
        </h3>

        <h2>{props.post}</h2>

        <div className="tags">
          <h4>{props.tags1}</h4>
          <h4>{props.tags2}</h4>
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
        </div>

        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
  );
};

export default Card;