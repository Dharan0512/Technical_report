import React,{Profiler} from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { AppProvider } from "./context/appContext";
import { RoadmapProvider } from "./context/roadmapContext/roadmapContext";
import { BrowserRouter } from "react-router-dom";
import { LoginProvider } from "./context/loginContext/loginContext";
import { EnrichmentProvider } from "./context/enrichmentContext/enrichmentContext";
import { ProjectProvider } from "./context/projectContext/projectContext";
import { PartnerProvider } from "./context/partnerContext/partnerContext";
import { DashboardProvider } from "./context/dashboardContext/dashboardContext";
import { OnBoardingProvider } from "./context/customerOnboardingContext/onBoardingContext";
import { ApiDashboardProvider } from "./context/apiDashboardContext/apiDashboardContext";
import { Provider } from "react-redux";
import { store } from "./store/store";
// import Snowfall from "react-snowfall";
  const onRender = (
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime
  ) => {
    // console.log(`${id} (${phase}) - Render time: ${actualDuration} ms`);
  };
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <Snowfall
      color="white"
      style={{ background: '#EAEEFC',boxShadow:"0px 0px 5px rgba(255,255,255,0.8)" }}
      // style={{ background: '#D6e9F7',boxShadow:"0px 0px 5px rgba(255,255,255,0.8)" }}
      wind={[2,3,41]}
      snowflakeCount={200} 
      speed={[2,2,2]}
      opacity={[1,2]}
      >
      </Snowfall> */}

    {/* <AppProvider> */}
    <Provider store={store}>
      {/* <LoginProvider> */}
        <DashboardProvider>
          <ApiDashboardProvider>
            <ProjectProvider>
              <OnBoardingProvider>
            <PartnerProvider>
              <EnrichmentProvider>
                <RoadmapProvider>
            {/* <Apps/> */}
              <BrowserRouter>
              {/* <Profiler id="root"> */}
                <App />
              {/* </Profiler> */}
              </BrowserRouter>
            </RoadmapProvider>
          </EnrichmentProvider>
          </PartnerProvider>
          </OnBoardingProvider>
        </ProjectProvider>
          </ApiDashboardProvider>
        </DashboardProvider>
      {/* </LoginProvider> */}
    </Provider>
    {/* </AppProvider> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
