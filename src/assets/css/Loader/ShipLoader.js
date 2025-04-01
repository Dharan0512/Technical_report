import React from "react";
import "./ship-loader.css"; // Externalize CSS for maintainability

const ShipLoader = () => {
  return (
    <div className="loader-containers">
      <div className="scene">
        <div className="ocean">
          <div className="wave-container">
            <div className="wave front">
              <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                <path
                  fill="#0066b2"
                  opacity="0.5"
                  d="M0,0 v10 q10,5 20,0 t20,0 t20,0 t20,0 t20,0 v-10 Z"
                ></path>
              </svg>
            </div>
            <div className="wave middle">
              <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                <path
                  fill="#0066b2"
                  opacity="0.4"
                  d="M0,0 v8 q15,4 30,0 t30,0 t30,0 t30,0 v-8 Z"
                ></path>
              </svg>
            </div>
            <div className="wave back">
              <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                <path
                  fill="#0066b2"
                  opacity="0.3"
                  d="M0,0 v5 q15,5 30,0 t30,0 t30,0 t30,0 v-5 Z"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        <div className="ship">
          <div className="ship-hull">
            <div className="ship-logo"></div>
          </div>
          <div className="ship-deck"></div>

          <div className="ship-containers">
            <div className="container-rows row1">
              {[...Array(8)].map((_, i) => (
                <div key={`r1c${i}`} className="containers" style={{ left: `${i * 12}px` }}></div>
              ))}
            </div>
            <div className="container-rows row2">
              {[...Array(7)].map((_, i) => (
                <div key={`r2c${i}`} className="containers" style={{ left: `${2 + i * 12}px` }}></div>
              ))}
            </div>
            <div className="container-rows row3">
              {[...Array(6)].map((_, i) => (
                <div key={`r3c${i}`} className="containers" style={{ left: `${5 + i * 12}px` }}></div>
              ))}
            </div>
          </div>

          <div className="ship-bridge">
            <div className="ship-windows">
              {[...Array(9)].map((_, i) => {
                const top = Math.floor(i / 3) * 5 + 2;
                const left = (i % 3) * 6 + 2;
                return (
                  <div
                    key={`window${i}`}
                    className="window"
                    style={{ top: `${top}px`, left: `${left}px` }}
                  ></div>
                );
              })}
            </div>
          </div>

          <div className="funnel"></div>
          <div className="bow-wave"></div>
          <div className="stern-wake">
            {[...Array(3)].map((_, i) => (
              <div key={`wake${i}`} className="wake-line"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipLoader;