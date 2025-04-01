import React from 'react'
import "./broken-ship.css"
const BrokenShipLoader = () => {
  return (
    <div className="loader-containers">
        <div className="scene no-data-scene">
          <div className="ocean stormy">
            <div className="wave-container rough">
              <div className="wave front rough-wave">
                <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path
                    fill="#0066b2"
                    opacity="0.5"
                    d="M0,0 v12 q5,8 10,-4 t15,4 t20,-6 t25,2 t30,-4 v-4 Z"
                  ></path>
                </svg>
              </div>
              <div className="wave middle rough-wave">
                <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path
                    fill="#0066b2"
                    opacity="0.4"
                    d="M0,0 v10 q10,10 20,-5 t20,7 t30,-2 t30,0 v-10 Z"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="ship broken-ship">
            {/* Tilted ship hull */}
            <div className="ship-hull broken">
              <div className="ship-logo faded"></div>
            </div>
            
            {/* Broken deck with crack */}
            <div className="ship-deck broken">
              <div className="crack"></div>
            </div>
            
            {/* Scattered containers */}
            <div className="ship-containers scattered">
              <div className="container-rows scattered-row">
                {[...Array(4)].map((_, i) => (
                  <div 
                    key={`scattered${i}`} 
                    className="containers fallen" 
                    style={{ 
                      left: `${15 + i * 20}px`,
                      top: `${5 + (i % 3) * 8}px`,
                      transform: `rotate(${-20 + i * 15}deg)`
                    }}
                  ></div>
                ))}
              </div>
            </div>
            
            {/* Damaged bridge */}
            <div className="ship-bridge damaged">
              <div className="ship-windows damaged">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={`broken-window${i}`}
                    className="window broken-window"
                    style={{ top: `${2}px`, left: `${2 + i * 8}px` }}
                  ></div>
                ))}
              </div>
            </div>
            
            {/* Tilted funnel */}
            <div className="funnel tilted"></div>
            
            {/* Message */}
            <div className="no-data-message">No Data Found</div>
          </div>
        </div>
      </div>
  )
}

export default BrokenShipLoader