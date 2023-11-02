import React, { useEffect, useRef, useState } from "react";
import { gantt } from "dhtmlx-gantt";
import "dhtmlx-gantt/codebase/dhtmlxgantt.css";
import "dhtmlx-gantt/codebase/skins/dhtmlxgantt_material.css";
import html2canvas from "html2canvas";
import download from "downloadjs";
import { jsPDF } from "jspdf";
import { Button } from "react-bootstrap";
import "./Gantt.css";
import { Alert, InfoAlert } from "../../Common/Alert";
import { useRoadmapContext } from "../../../context/roadmapContext/roadmapContext";
import { usePagination } from "../../../CustomHooks/usePagination";
import data1 from "./data1.json";

const GanttTest = ({ data }) => {
  const ganttContainer = useRef(null);
  const {
    roadmapListDataApi,
    projectListQuery,
    roadmapDataList,
    roadmapDataListCount,
    isRoadmapListLoading,
    showGanttAlert,
    showGanttError,
  } = useRoadmapContext();
  const [currentPage, setCurrentPage] = useState(1);
  const totalCount = roadmapDataListCount;
  const height = 60 + roadmapDataList.length * 32;
  const pageSize = 50;
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });
  const [range, setRange] = useState("0-49");
  const containerWidth = ganttContainer.offsetWidth;
  const containerHeight = ganttContainer.offsetHeight;

  const ganttChartdata = roadmapDataList.map((id) => ({
    id: id.id,
    team: id.team,
    text: id.partnerName,
    fullPartnerName: id.partnerName,
    product: id.product,
    productShortName: id.productShortName,
    color: id.color,
    start_date: id.start,
    projectCount: id.projectCount,
    type: id.projectType,
    country: id.region,
    duration: 20,
    key: id.id,
    carrier: id.carrier,
    priority: id.priority,
    end_date: id.end,
    status: id.status,
    delayed: id.delayed,
  }));

  const [currentItems, setCurrentItems] = useState(ganttChartdata);

  const fetchDataFromApi = async ({ rangeValue }) => {
    roadmapListDataApi(projectListQuery, rangeValue);
    gantt.parse({ data: ganttChartdata });
  };

  const loadNewTask = () => {
    // roadmapListDataApi()
    // roadmapGanttChartAPI(projectListQuery)
  };

  const componentDidMount = () => {
    gantt.config.date_format = "%Y-%m-%d %H:%i";
    gantt.config.readonly = true;
    gantt.config.row_height = 30;
    gantt.config.scales = [
      { unit: "year", step: 1, format: "%Y" },
      { unit: "month", step: 1, format: "%M %y" },
    ];
    // Other gantt.config settings...
  };

  gantt.templates.tooltip_text = function (start, end, task) {
    // Generate tooltip text...
  };

  gantt.templates.task_text = function (start, end, task) {
    return task.status;
  };

  const handleExportInPNG = () => {
    ganttContainer.current.scrollTop = ganttContainer.current.scrollHeight;
    html2canvas(ganttContainer.current, {
      width: containerWidth,
      height: containerHeight,
      scrollX: 0,
      scrollY: -ganttContainer.current.scrollTop,
    }).then((canvas) => {
      canvas.toBlob((blob) => {
        download(blob, "gantt_chart.png");
      });
      ganttContainer.current.scrollTop = 0;
    });
  };

  const handleExportInPDF = () => {
    ganttContainer.current.style.overflow = "auto";
    ganttContainer.current.scrollTop = ganttContainer.current.scrollHeight;

    html2canvas(ganttContainer, {
      width: containerWidth,
      height: containerHeight,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      pdf.addImage(imgData, "PNG", 0, 0, containerWidth, containerHeight);
      pdf.save("gantt_chart.pdf");
    });
  };

  useEffect(() => {
    gantt.config.xml_date = "%Y-%m-%d %H:%i";
    gantt.init(ganttContainer.current);
    gantt.message.position = "bottom";
  }, []);

  useEffect(() => {
    if (showGanttAlert && showGanttError.length > 0) {
      InfoAlert("Error", showGanttError);
    }
  }, [showGanttAlert]);

  useEffect(() => {
    if (
      (projectListQuery.team ||
        projectListQuery.product?.length > 0 ||
        projectListQuery.status?.length > 0 ||
        projectListQuery.start?.length > 0 ||
        projectListQuery.end?.length > 0) &&
      !isRoadmapListLoading
    ) {
      fetchDataFromApi({ rangeValue: range });
    }
  }, [projectListQuery, isRoadmapListLoading, range]);

  return (
    <div className="gantt-container">
      <div ref={ganttContainer} className="gantt-chart" style={{ height: `${height}px` }}>
        {/* Gantt chart will be rendered here */}
      </div>
      <Button className="gantt-export-btn" variant="primary" onClick={handleExportInPNG}>
        Export as PNG
      </Button>
      <Button className="gantt-export-btn" variant="primary" onClick={handleExportInPDF}>
        Export as PDF
      </Button>
    </div>
  );
};

export default GanttTest;
