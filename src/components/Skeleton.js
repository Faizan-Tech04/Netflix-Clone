import React from "react";
import "./Skeleton.css";

function Skeleton() {
  return (
    <div className="skeleton_container">
      {[...Array(6)].map((_, index) => (
        <div key={index} className="skeleton_card"></div>
      ))}
    </div>
  );
}

export default Skeleton;