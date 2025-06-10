import React, { useEffect } from "react";
import { useProjectContext } from "../../context/projectContext/projectContext";
import CustomCard from "../../components/Common/BootStrap/Card";
import StaticHeader from "../../components/Common/Title/StaticHeader";
import ViewProjectReports from "../../components/Projects/Reports/ViewProjectReports";

const ReportsProjectss = () => {
  return (
    <div className="col-12">
      <div className="col-12">
        <StaticHeader title={"PROJECTS REPORTS"} manageTitle="projects" />
      </div>
      <div className="col-12">
        <ViewProjectReports />
      </div>
    </div>
  );
};
const ReportsProjects = () => {
  const { projectListFilterOption, projectListSearchFilterOption } =
    useProjectContext();
  useEffect(() => {
    projectListFilterOption();
    projectListSearchFilterOption({ inputValue: "", filterKey: "partnerId" });
    projectListSearchFilterOption({ inputValue: "", filterKey: "platformId" });
    document.title = "Projects Reports - Niya | CMA CGM Group"
  }, []);
  return (
    <div className="container-fluid">
      {/* Optional: px-4 adds horizontal padding */}
      <StaticHeader title="PROJECTS REPORTS" manageTitle="projects" />
      <ViewProjectReports />
    </div>
  );
};

export default ReportsProjects;
