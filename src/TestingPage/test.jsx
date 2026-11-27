import React, { useState } from "react";
import "./test.css";

export function Test() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="hamburger-menu">
        <div
          onClick={() => setOpen(!open)}
          className="hamburger-button"
        >
          {open ? "X" : "☰"}
        </div>

        <div className={`menu- ${open ? "menu-Show" : ""}`}>
          <div className="maindiv">
            <div>About</div>
            <div>Contact Us</div>
            <div>Your Profile</div>
          </div>
        </div>
      </div>
    </>
  );
}