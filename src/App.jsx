import React from "react";
import "./index.css";
import { Bookmark } from "lucide-react";

const App = () => {
  return (
    <div className="parent">
      <div className="card">
        {/* top */}
        <div className="top">
          <img
            src="https://i.pinimg.com/1200x/0a/06/60/0a06600cc3cedeb49280b54114c88ce6.jpg"
            alt="Oops!"
          />
          <button>
            Save <Bookmark size={12} />
          </button>
        </div>

        {/* center */}
        <div className="center"></div>
        <h3>
          Amaxon <span>5 days ago</span>
        </h3>
        <h2>Senior UI/UX Designer</h2>
        <div>
          <h4>Parttime</h4>
          <h4>Senior Level</h4>
        </div>
        {/* bottom */}
        <div className="bottom">
          <div>
            <h3>$129/hr</h3>
            <p>Mumbai, India</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  );
};

export default App;
