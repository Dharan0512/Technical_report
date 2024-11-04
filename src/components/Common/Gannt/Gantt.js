import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gantt } from "dhtmlx-gantt";
import "dhtmlx-gantt/codebase/dhtmlxgantt.css";
import "dhtmlx-gantt/codebase/skins/dhtmlxgantt_material.css";
import html2canvas from "html2canvas";
import download from "downloadjs";
import { jsPDF } from "jspdf";
import { Button, Form, Spinner, ToggleButton } from "react-bootstrap";
import "./Gantt.css";
import { Alert, InfoAlert } from "../../Common/Alert";
import { useRoadmapContext } from "../../../context/roadmapContext/roadmapContext";
import { usePagination } from "../../../CustomHooks/usePagination";
import data1 from "./data1.json";
import { getNextDate } from "../../../utils/formatedDates";
import moment from "moment";
import { toast } from "react-toastify";
import { REDIRECTDOMAIN } from "../../../context/globalContext/redirectContext";
import cma from "../../../assets/images/carrierIcons/0001.png"
import anl from "../../../assets/images/carrierIcons/0002.png"
import apl from "../../../assets/images/carrierIcons/0011.png"
import cnc from "../../../assets/images/carrierIcons/0015.png"
const currentDomain = REDIRECTDOMAIN;
const AUTOCLOSE = 3000;
const errorNotify = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const successNotify = (str) => {
  toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};

const GanttChart = ({ data, context }) => {
  const ganttContainer = useRef(null);
  const showGanttAlert = false;
  const showGanttError = false;
  const {
    displayAllProjectDetails,
    dataList,
    dataListCount,
    projectListQuery,
  } = context();
  const [currentPage, setCurrentPage] = useState(1);
  const [pngLoader, setPngLoader] = useState(false)

  const totalCount = dataListCount; //total count 
  // const height = (dataList.length * 10.62)+60; // it returns only 50 records //ret =>
  const height = dataList.length * 32 + 60; // it returns only 50 records //ret =>
  // const height = 1560;
  const pageSize = 50;
  const paginationRange = usePagination({ totalCount, pageSize, currentPage });
  // console.log("paginationRage", paginationRange);
  const [range, setRange] = useState("0-49");
  /*
 LOGIC : 
    chartHeight is default set with these logic 
          if height is less than 90 or 650 < height : 650
          else : height
    purpose: our default height is 660. In 660 height can able to display 20 data. if we have less than 20 data, the height will adjust automatically    ;
  */
  const [chartHeight, setChartHeight] = useState(
    height < 90 || 650 < height ? 660 : height
  );
  const [activeHeight, setActiveHeight] = useState(false);

  const containerWidth = ganttContainer.offsetWidth;

  const containerHeight = ganttContainer.offsetHeight;

  let ganttChartdata;
  // data map
  ganttChartdata = [
    ...dataList.map((id) => {
      return {
        id: id.id,
        team: id.team,
        title: id.title,
        projectId: id.projectId,
        // text: id.partnerName.length > 12 ? id.partnerName.slice(0,20)+"...":id.partnerName,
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
        channel: id.channel,
        // color: "#00c2e0",
        end_date: id.end,
        status: id.status,
        delayed: id.delayed,
        isDelayInStart: id.delayInStart,
        // progress: 0.3,
        // blocked_start: new Date("2018-06-18"),
        // blocked_end: new Date("2018-08-04"),
        blocked_start: '09-03-2024',
        blocked_end: '09-05-2024',
        tags: id.tags
      };
    }),
  ];

  const [currentItems, setCurrentItems] = useState(ganttChartdata);

  const fetchDataFromApi = async ({ rangeValue }) => {
    // Replace this with your API endpoint for fetching Gantt chart data

    displayAllProjectDetails(projectListQuery, rangeValue);
    const finalData = {
      task: ganttChartdata,
      yearSepartors: [{ date: "2024-01-01", thinkness: 7 }],
      monthSepartors: [{ date: "2024-02-01", thinkness: 7 }],
    };
    gantt.parse({ data: finalData });
  };


  const componentDidMount = () => {
    gantt.config.date_format = "%Y-%m-%d %H:%i";
    gantt.config.smart_rendering = true;
    gantt.config.initial_scroll = false;
    gantt.config.readonly = true;
    gantt.scrollLayoutCell("gantt_layout_cell gantt_hor_scroll", 50);
    gantt.config.row_height = 30;
    // gantt.config.sort = true;
    gantt.config.scales = [
      { unit: "year", step: 1, format: "%Y" },
      { unit: "month", step: 1, format: "%M %y" },
      // {unit: "quarter",step: 1, format: function(date){
      //   return gantt.date.add_quarter(date.getUTCMonth(),3)
      // }}
    ];
    function setShowDate() {
      const currentYear = new Date().getFullYear();
      const currentMonth = new Date().getMonth();
      let thisMonth = new Date().getMonth();
      if (thisMonth <= 5) {
        return new Date(currentYear, 0, 1);
      }
      return new Date(currentYear, 7, 1);
    }
    // const currentYear = new Date().getFullYear();
    // const currentMonth = new Date().getMonth();
    // gantt.config.start_date = projectListQuery?.fromDate;
    // gantt.config.end_date = projectListQuery?.toDate;
    // gantt.showDate(today);
    // gantt.scrollTo(startDate);
    // gantt.config.fit_tasks = true;
    // gantt.config.show_tasks_outside_timescale = true;
    gantt.config.bar_height = 30;
    // enableing horzontal scroll bar
    gantt.config.layout = {
    css: "gantt_container",
    rows:[
        {
            view: "scrollbar", 
            id:"scrollHor"
        },

        {
           cols: [
            {
              // the default grid view  
              view: "grid",  
              scrollX:"scrollHor", 
              scrollY:"scrollVer"
            },
            { resizer: true, width: 1 },
            {
              // the default timeline view
              view: "timeline", 
              scrollX:"scrollHor", 
              scrollY:"scrollVer"
            },
            {
              view: "scrollbar", 
              id:"scrollVer"
            }
        ]},
    ]
}
// horizontal scroll bar end
    gantt.plugins({
      tooltip: true,
      marker: true,
      export_api: true,
    });
  };

  // gantt.attachEvent("onGanttScroll", function (left, top) {
  //   const visibleTasks = gantt.getVisibleTaskCount();

  //   const lastVisibleTask = gantt.getTaskByIndex(visibleTasks - 1);
  //   console.log("lastVisibleTask", lastVisibleTask, visibleTasks);
  //   if (gantt.getTaskRowNode(lastVisibleTask?.id)) {
  //     //   // const tasks = load_tasks()
  //     loadNewTask();
  //     // gantt.parse({ data: data});
  //     // gantt.parse(tasks);
  //   }
  // });

  gantt.templates.tooltip_text = function (start, end, task) {
    let setPriorityColor;
    let setDelayedStatus;
    let setStatusColor;

    let setStatusSVG;

    // priorityColors
    if (task.priority === "High" || task.priority === "Critical") {
      setPriorityColor = "red";
    }
    if (task.priority === "Low") {
      setPriorityColor = "blue";
    }
    if (task.priority === "Medium") {
      setPriorityColor = "orange";
    }

    // // statusColors
    if (task.delayed === "Y") {
      setDelayedStatus = "Yes";
    } else {
      setDelayedStatus = "No";
    }

    if (
      task.status === "In-Progress" ||
      task.status === "Go-Live" ||
      task.status === "Completed" ||
      task.status === "Validated"
    ) {
      setStatusColor = "green";
      setStatusSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-circle-check" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
        <path d="M9 12l2 2l4 -4"></path>
      </svg>`;
    }else if(task.status === "To Be Started"){
        setStatusColor = "blue";
        setStatusSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-circle-check" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
        <path d="M9 12l2 2l4 -4"></path>
      </svg>`;
      }

    if (
      task.status === "Cancelled" ||
      task.status === "On-Hold" ||
      task.status === "To be Validated" || 
      task.status === "Blocked" ||
      task.status === "To be Started"
    ) {
      if (task.status === "On-Hold" || task.status === "To be Validated") {
        setStatusColor = "orange";
      } else {
        setStatusColor = "red";
      }
        setStatusSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-exclamation-circle" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
   <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
   <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
   <path d="M12 9v4"></path>
   <path d="M12 16v.01"></path>
</svg>`;
    }

    let countryDiv = "";
    let carrierSplit = task.carrier.split(",");
    let icons = {
      "0001": `<img class="w-4 mah-4" src="https://${currentDomain}/images/logo/carrier-logo/icons/h25/0001.png" alt="0001">`,
      "0002": `<img class="w-3 mah-4" src="https://${currentDomain}/images/logo/carrier-logo/icons/h25/0002.png" alt="0002">`,
      "0011": `<img class="w-3 mah-4" src="https://${currentDomain}/images/logo/carrier-logo/icons/h25/0011.png" alt="0011">`,
      "0015": `<img class="w-4 mah-4" src="https://${currentDomain}/images/logo/carrier-logo/icons/h25/0015.png" alt="0015">`,
    };
  //   let icons= {
  //   "0001": cma,
  //   "0002": anl,
  //   "0011": apl,
  //   "0015": cnc,
  // };
    const carrierResult = carrierSplit
      .map((value) => icons[value])
      .join("&nbsp");

    if (task.country === "WWW") {
      // countryDiv = `<h3 class=\"text-info\"><i class="fas fa-globe"></i> &nbsp; ${task.country}</h3>`
      countryDiv = `<br/> <h3><svg xmlns="http://www.w3.org/2000/svg" height="1.5rem" viewBox="0 0 512 512"><!--! Font Awesome Free 6.4.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><path d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"/></svg>&nbsp;&nbsp; GLOBAL</h3>`;
    } else if (task.country.length >= 3) {
      countryDiv = `<br/><h3>${task.country}</h3>`;
    } else {
      // countryDiv = "<h3 class=\"text-info\"><i class=flag flag-sm flag-country-en></i> </h3>"
      countryDiv = `<br/><h3 class=\"text-info\"><span class=\"flag flag-sm flag-country-${task.country.toLowerCase()}\"></span> &nbsp; ${
        task.country
      }</h3>`;
      // &nbsp; ${task.country}</h3>
    }

    let delayedSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-clock-pause" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
   <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
   <path d="M20.942 13.018a9 9 0 1 0 -7.909 7.922"></path>
   <path d="M12 7v5l2 2"></path>
   <path d="M17 17v5"></path>
   <path d="M21 17v5"></path>
  </svg>`;
    let prioritySVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-world-star" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
   <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
   <path d="M21 12a9 9 0 1 0 -9.968 8.948"></path>
   <path d="M3.6 9h16.8"></path>
   <path d="M3.6 15h6.4"></path>
   <path d="M11.5 3a17.001 17.001 0 0 0 -1.886 13.802"></path>
   <path d="M12.5 3a16.982 16.982 0 0 1 2.549 8.01"></path>
   <path d="M17.8 20.817l-2.172 1.138a.392 .392 0 0 1 -.568 -.41l.415 -2.411l-1.757 -1.707a.389 .389 0 0 1 .217 -.665l2.428 -.352l1.086 -2.193a.392 .392 0 0 1 .702 0l1.086 2.193l2.428 .352a.39 .39 0 0 1 .217 .665l-1.757 1.707l.414 2.41a.39 .39 0 0 1 -.567 .411l-2.172 -1.138z"></path>
</svg>`;

    let startDateSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-calendar" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"></path><path d="M16 3v4"></path><path d="M8 3v4"></path><path d="M4 11h16"></path><path d="M11 15h1"></path><path d="M12 15v3"></path></svg>`;
    let endDateSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-calendar-check" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path d="M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"></path><path d="M16 3v4"></path><path d="M8 3v4"></path><path d="M4 11h16"></path><path d="M15 19l2 2l4 -4"></path></svg>`;
    // let projectCountSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-user-circle" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"></path><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path><path d="M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"></path><path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855"></path></svg>`;
    let carrierSVG = `<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"icon icon-tabler icon-tabler-anchor\" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
   <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
   <path d="M12 9v12m-8 -8a8 8 0 0 0 16 0m1 0h-2m-14 0h-2"></path>
   <path d="M12 6m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"></path>
</svg>`;
    let projectCountSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-network"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 9a6 6 0 1 0 12 0a6 6 0 0 0 -12 0"/><path d="M12 3c1.333 .333 2 2.333 2 6s-.667 5.667 -2 6"/><path d="M12 3c-1.333 .333 -2 2.333 -2 6s.667 5.667 2 6"/><path d="M6 9h12"/><path d="M3 20h7"/><path d="M14 20h7"/><path d="M10 20a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M12 15v3"/></svg>`
    let tagsSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-tag"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z"/></svg>`
    let projectIdSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-id-badge-2"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 12h3v4h-3z"/><path d="M10 6h-6a1 1 0 0 0 -1 1v12a1 1 0 0 0 1 1h16a1 1 0 0 0 1 -1v-12a1 1 0 0 0 -1 -1h-6"/><path d="M10 3m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 16h2"/><path d="M14 12h4"/></svg>`
    let titleSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-file-info"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M11 14h1v4h1"/><path d="M12 11h.01"/></svg>`
    if (setDelayedStatus === "Yes") {
      return (
        '<h2 class="text-secondary">' +
        task.text +
        // ' <span class="text-red">|</span> <span class="text-secondary">' +
         `<b/><h4 class="text-red"> ${task.product} </h4>` +
        "</span></h2>" +
        countryDiv +
        `<br/>${projectIdSVG}` +
          `<b>&nbsp; ProjectId: &nbsp; </b>` +
          `\t\t\t\t\t\t<span>${task.projectId}</span>` +
          `<br/>${titleSVG}` +
          `<b>&nbsp; Title: &nbsp; </b>` +
          `\t\t\t\t\t\t<span>${task.title?task.title:"-"}</span>` +
        `<br/>${delayedSVG}` +
        "<b>&nbsp; Delayed: &nbsp;</b>" +
        `<span>${setDelayedStatus}</span>` +
        //  `<h3 class=\"text-info\"><span class=flag flag-sm flag-country-in"></span> &nbsp; task pending</h3>` +
        // `<hr/>` +
        `<br/>${setStatusSVG}` +
        `<b>&nbsp; Status: &nbsp; </b>` +
        `<span style="color: ${setStatusColor}">${task.status}</span>` +
        `<br/>${projectCountSVG}` +
        "<b>&nbsp; Channel type: &nbsp; </b> " +
        task.channel +
        `<br/> ${tagsSVG} ` +
        "<b>&nbsp; Tags: &nbsp; </b> " +
        `<small>${task.tags?task.tags:"-"}</small>`+
        `<br/> ${prioritySVG} ` +
        "<b>&nbsp; Priority : &nbsp; </b>" +
        `<span style="color: ${setPriorityColor}">${task.priority}</span>` +
        // priority +
        // `${task.status === "On-Hold"?`<b class="cleared>${task.status}</b>`:""}` +
        `<br/>${startDateSVG}` +
        "<b>&nbsp; Start date : &nbsp; </b> " +
        gantt.templates.tooltip_date_format(start) +
        `<br/>${endDateSVG}` +
        "<b>&nbsp; End date : &nbsp; </b> " +
        gantt.templates.tooltip_date_format(end) +
        // `<br/>${projectCountSVG}` +
        // "<b>&nbsp; Project Count : &nbsp; </b> " +
        // task.projectCount +
        `<br/> ${carrierSVG} ` +
        "<b>&nbsp; Carriers : &nbsp; </b> " +
        carrierResult
      );
    } else if (task.isDelayInStart) {
       setStatusSVG = `<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-circle-check" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
        <path d="M9 12l2 2l4 -4"></path>
      </svg>`;
      setStatusColor = "orange"
      return (
        '<h2 class="text-primary">' +
        task.text +
        // ' <span class="text-red">|</span> <span class="text-secondary">' +
        `<b/><h4 class="text-red"> ${task.product} </h4>` +
        "</span></h2>" +
        countryDiv +
        `<br/>${projectIdSVG}` +
          `<b>&nbsp; ProjectId: &nbsp; </b>` +
          `\t\t\t\t\t\t<span>${task.projectId}</span>` +
        `<br/>${titleSVG}` +
          `<b>&nbsp; Title: &nbsp; </b>` +
          `\t\t\t\t\t\t<span>${task.title?task.title:"-"}</span>` +
        `<br/>${delayedSVG}` +
        `<b> &nbsp;To be started: &nbsp;</b>` +
        `<span>Yes</span>` +
        `<br/>${setStatusSVG}` +
        `<b>&nbsp; Status: &nbsp; </b>` +
        `<span style="color: ${setStatusColor}">${task.status}</span>` +
        `<br/>${projectCountSVG}` +
        "<b>&nbsp; Channel type: &nbsp; </b> " +
        task.channel +
        `<br/> ${tagsSVG} ` +
        "<b>&nbsp; Tags: &nbsp; </b> " +
        `<small>${task.tags?task.tags:"-"}</small>`+
        `<br/> ${prioritySVG} ` +
        "<b>&nbsp; Priority : &nbsp; </b>" +
        `<span style="color: ${setPriorityColor}">${task.priority}</span>` +
        // priority +
        // `${task.status === "On-Hold"?`<b class="cleared>${task.status}</b>`:""}` +
        `<br/>${startDateSVG}` +
        "<b>&nbsp; Start date : &nbsp; </b> " +
        gantt.templates.tooltip_date_format(start) +
        `<br/>${endDateSVG}` +
        "<b>&nbsp; End date : &nbsp; </b> " +
        gantt.templates.tooltip_date_format(end) +
        // `<br/>${projectCountSVG}` +
        // "<b>&nbsp; Project Count : &nbsp; </b> " +
        // task.projectCount +
        `<br/> ${carrierSVG} ` +
        "<b>&nbsp; Carriers : &nbsp; </b> " +
        carrierResult
      );
      // if delayed and isDelayInStart is equal to true write the else if BUG
    }
    // else if(task?.title){
    //   return(
    //   '<h2 class="text-primary">' +
    //     task.text +
    //     // ' <span class="text-red">|</span> <span class="text-secondary">' +
    //     `<b/><h4 class="text-red"> ${task.product} </h4>` +
    //     "</span></h2>" +
    //     countryDiv +
    //     `<br/>${setStatusSVG}` +
    //     `<b> &nbsp; Title: ${task.title?task.title: '-'}</b>`
    //     `<b>&nbsp; Status: &nbsp; </b>` +
    //     `\t\t\t\t\t\t<span style="color: ${setStatusColor}">${task.status}</span>` +
    //      `<br/>${projectCountSVG}` +
    //     "<b>&nbsp; Channel type: &nbsp; </b> " +
    //     task.channel +
    //     `<br/> ${tagsSVG} ` +
    //     "<b>&nbsp; Tags: &nbsp; </b> " +
    //     `<small>${task.tags?task.tags:"-"}</small>`+
    //     `<br/> ${prioritySVG} ` +
    //     "<b>&nbsp; Priority : &nbsp; </b>" +
    //     `<span style="color: ${setPriorityColor}">${task.priority}</span>` +
    //     // priority +
    //     // `${task.status === "On-Hold"?`<b class="cleared>${task.status}</b>`:""}` +
    //     `<br/>${startDateSVG}` +
    //     "<b>&nbsp; Start date : &nbsp; </b> " +
    //     gantt.templates.tooltip_date_format(start) +
    //     `<br/>${endDateSVG}` +
    //     "<b>&nbsp; End date : &nbsp; </b> " +
    //     gantt.templates.tooltip_date_format(end) +
    //     // `<br/>${projectCountSVG}` +
    //     // "<b>&nbsp; Project Count : &nbsp; </b> " +
    //     // task.projectCount +
    //     `<br/> ${carrierSVG} ` +
    //     "<b>&nbsp; Carriers : &nbsp; </b> " +
    //     carrierResult
    //   )
    // } 
    else {
      return (
        '<h2 class="text-primary">' +
        task.text +
        // ' <span class="text-red">|</span> <span class="text-secondary">' +
        `<b/><h4 class="text-red"> ${task.product} </h4>` +
        "</span></h2>" +
        countryDiv +
        `<br/>${projectIdSVG}` +
          `<b>&nbsp; ProjectId: &nbsp; </b>` +
          `\t\t\t\t\t\t<span>${task.projectId}</span>` +
        `<br/>${titleSVG}` +
          `<b>&nbsp; Title: &nbsp; </b>` +
          `\t\t\t\t\t\t<span>${task.title?task.title:"-"}</span>` +
        `<br/>${setStatusSVG}` +
          `<b>&nbsp; Status: &nbsp; </b>` +
          `\t\t\t\t\t\t<span style="color: ${setStatusColor}">${task.status}</span>` +
        `<br/>${projectCountSVG}` +
        "<b>&nbsp; Channel type: &nbsp; </b> " +
        task.channel +
        `<br/> ${tagsSVG} ` +
        "<b>&nbsp; Tags: &nbsp; </b> " +
        `<small>${task.tags?task.tags:"-"}</small>`+
        `<br/> ${prioritySVG} ` +
        "<b>&nbsp; Priority : &nbsp; </b>" +
        `<span style="color: ${setPriorityColor}">${task.priority}</span>` +
        // priority +
        // `${task.status === "On-Hold"?`<b class="cleared>${task.status}</b>`:""}` +
        `<br/>${startDateSVG}` +
        "<b>&nbsp; Start date : &nbsp; </b> " +
        gantt.templates.tooltip_date_format(start) +
        `<br/>${endDateSVG}` +
        "<b>&nbsp; End date : &nbsp; </b> " +
        gantt.templates.tooltip_date_format(end) +
        // `<br/>${projectCountSVG}` +
        // "<b>&nbsp; Project Count : &nbsp; </b> " +
        // task.projectCount +
        `<br/> ${carrierSVG} ` +
        "<b>&nbsp; Carriers : &nbsp; </b> " +
        carrierResult
      );
    }
  };

  gantt.templates.task_text = function (start, end, task) {
    return task.status; // task bar title
  };

  gantt.templates.task_class = (start, end, task) => {
    if (task.blocked_start && task.blocked_end) {
        return 'blocked_date';
    }
    return '';
};

  // eg. server color
  const colorBlue = "#0079bf";
  const handleExportInPNG = () => {
    setPngLoader(true)
    setActiveHeight(true);
    setTimeout(() => {
      setChartHeight(height);
    }, 0);
    // ganttContainer.current.style.overflow = 'auto';
    setTimeout(() => {
      ganttContainer.current.scrollTop = ganttContainer.current.scrollHeight;
      html2canvas(ganttContainer.current, {
        width: containerWidth,
        height: containerHeight,
        scrollX: 0,
        scrollY: -ganttContainer.current.scrollTop,
      }).then((canvas) => {
        canvas.toBlob((blog) => {
          // (blog, "gantt_chart.png");
          download(blog, "gantt_chart.png");
        }, 'image/png',1);
        // reset the containers scroll position
        ganttContainer.current.scrollTop = 0;
        // ganttContainer.current.style.overflow= 'hidden';
      });
      setPngLoader(false)
    }, 800);
    setTimeout(() => {
      setChartHeight(height < 90 || 650 < height ? 660 : height);
      setActiveHeight(false);
    }, 3000);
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

  // api request projectListQuery
  // if projectListQuery have value clear the localstorage
  // generatePages();
  // TODO need to be fixed
  // useEffect(() => {
    // if (
      // projectListQuery.team ||
      // projectListQuery.product?.length > 0 ||
      // projectListQuery.status?.length > 0 ||
      // projectListQuery.platform?.length > 0 ||
      // projectListQuery.partner?.length > 0
      // currentPage > 1
    // ) {
      // setCurrentPage(1);
      // setRange("0-49");
      // displayAllProjectDetails(projectListQuery, range);
    // } else {
      // setCurrentPage(1);
      // displayAllProjectDetails(projectListQuery, range);
    // }
  // }, [projectListQuery, range]);
  useEffect(()=>{
    setCurrentPage(1)
    setRange('0-49')
    displayAllProjectDetails(projectListQuery,"0-49")
  },[projectListQuery])
  useEffect(()=>{
    if(range !== "0-49"){
      displayAllProjectDetails(projectListQuery,range)
    }
  },[range])
  // }, [range]);

  useEffect(() => {
    if (showGanttAlert && showGanttError.length > 0) {
      errorNotify(showGanttError);
    }
  }, [showGanttAlert]);

  // const handlePageClick = (event) => {
  //   if (event.isNext || event.selected) {
  //     console.log("next works");
  //     // range are computational
  //     roadmapListDataApi(projectListQuery, "50-99");
  //   }
  //   // roadmapListDataApi(projectListQuery, counterValue)
  //   console.log("event", event);
  //   const newOffset = (event.selected * itemsPerPage) % roadmapDataList.length;
  //   console.log(
  //     `User requested page number ${event.selected}, which is offset ${newOffset}`
  //   );
  //   setItemOffset(newOffset);
  // };

  const handlePageClick = (e) => {
    const pageValue = parseInt(e.target.value);
    if (!isNaN(pageValue)) {
      let lowerBound;
      let upperBound;
      if (pageValue) {
        lowerBound = (pageValue - 1) * 50;
        upperBound = pageValue * 50 - 1;
      }
       else {
        lowerBound = pageValue * 50;
        upperBound = pageValue * 50 - 1;
      }

      const rangeStr = `${lowerBound}-${upperBound}`;
      setRange(rangeStr);

      setCurrentPage(pageValue);
      fetchDataFromApi({ rangeValue: rangeStr });
    }
  };

  const handleGoToFirstPage = ()=>{
    setCurrentPage(1)
    setRange("0-24")
    fetchDataFromApi({ rangeValue: "0-24" });
  }

  const handleGoToLastPage = ()=>{
    let newPage = Math.ceil(totalCount/pageSize); 
    let lastCountValue = ((newPage * 25) - 1) >= totalCount? totalCount :  ((newPage * 25) - 1);

    let lowerBound;
    let upperBound;
    if (newPage) {
      lowerBound = (newPage - 1) * 25 ;
      upperBound = lastCountValue;
    }

    let rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
  }

  const handlePageControlClick = (e) => {
    const switcher = e.target.className;
    let newPage = currentPage;

    if (switcher.indexOf("previousPage") > -1) {
      newPage = currentPage - 1;
    } else {
      newPage = currentPage + 1;
    }

    let lowerBound;
    let upperBound;
    if (newPage) {
      lowerBound = (newPage - 1) * 50;
      upperBound = newPage * 50 - 1;
    }
    else {
      lowerBound = newPage * 50;
      upperBound = newPage * 50 - 1;
    }

    const rangeStr = `${lowerBound}-${upperBound}`;
    setRange(rangeStr);

    setCurrentPage(newPage);
    fetchDataFromApi({ rangeValue: rangeStr });
    };

  //  const generatePages = () => {
  //   const tasks = 0; // Replace with your actual task count
  //     if (tasksPerPage > tasks) {
  //       setTasksPerPage(tasks);
  //     } else {
  //       setPages(Math.ceil(50 / tasks)); //setPages Count eg: 1,2,3..
  //     }
  //   };

  // const updateCurrentPage = () => {
  //   if (currentPage < 1) {
  //     setCurrentPage(1);
  //   }
  //   if (currentPage > pages) {
  //     setCurrentPage(pages);
  //   }
  // };

  useEffect(() => {
    // gantt.config.autosize = "xy";
    gantt.config.xml_date = "%Y-%m-%d %H:%i";
    // Initialize the Gantt chart
    gantt.init(ganttContainer.current);

    gantt.message.position = "bottom";
    // gantt.addCss("gantt-custom-task-height", "ganttContainer");
    // Configure the Gantt chart settings and data
    gantt.config.columns = [
      { name: "text", label: "Customer Name", min_width: 80 },
      {
        name: "productShortName",
        label: "Product Name",
        min_width: 80,
        tree: true,
      },
      // {
      //   name: "delayed",
      //   label: "",
      //   max_width: 30,
      //   template: function handleIcon(ob) {
      //     if (ob.delayed === "Y") {
      //       // return `<i class="fa-solid fa-business-time fa-sm" style="color: #f1c40f;"></i>`
      //       return `<svg xmlns="http://www.w3.org/2000/svg" height="1.25em" class="svgicon-delayed" viewBox="0 0 640 512"><!--! Font Awesome Free 6.4.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><style></style><path d="M184 48H328c4.4 0 8 3.6 8 8V96H176V56c0-4.4 3.6-8 8-8zm-56 8V96H64C28.7 96 0 124.7 0 160v96H192 352h8.2c32.3-39.1 81.1-64 135.8-64c5.4 0 10.7 .2 16 .7V160c0-35.3-28.7-64-64-64H384V56c0-30.9-25.1-56-56-56H184c-30.9 0-56 25.1-56 56zM320 352H224c-17.7 0-32-14.3-32-32V288H0V416c0 35.3 28.7 64 64 64H360.2C335.1 449.6 320 410.5 320 368c0-5.4 .2-10.7 .7-16l-.7 0zm320 16a144 144 0 1 0 -288 0 144 144 0 1 0 288 0zM496 288c8.8 0 16 7.2 16 16v48h32c8.8 0 16 7.2 16 16s-7.2 16-16 16H496c-8.8 0-16-7.2-16-16V304c0-8.8 7.2-16 16-16z"/></svg>`;
      //     } else {
      //       return "";
      //     }
      //   },
      // },
      // { name: "status", label: "Status", min_width: 120, align: "center"  },
      // { name: "country",label: "Region", align: "center", width: 100, template: function handleCountry(ob){
      // if(ob.country === "USA"){
      //     return `<div class="gantt_flag flag-icon flag-icon-us"></div>${ob.country}`
      // }},
    ];

    // css for status
    gantt.templates.grid_row_class = function (start, end, task) {
      if (task.status) {
        if (task.status === "Blocked" || task.status === "Cancelled") {
          return "gantt-task-delayed";
        } else if (
          task.status === "Completed" ||
          task.status === "In-Progress"
        ) {
          return "gantt-task-done";
        } else if (task.status === "ToBeStarted") {
          return "gantt-task-started";
        } else {
          return "";
        }
      }
      return "";
    };
    const scrollPosition = gantt.getScrollState();
    const posY = scrollPosition.y;

    // console.log("scroll height",ganttContainer.current.scrollHeight,ganttContainer.current.clientHeight)
    // if (ganttContainer.scrollTop + ganttContainer.clientHeight >= posY) {
    //   roadmapProjectListApi()
    // }
    gantt.templates.task_row_class = function (start, end, task) {
      if (task.status === "On-Hold") {
        return "delayHighlight";
      }
      if (task.isDelayInStart) {
        return "delayInStart";
      }
    };
    gantt.templates.grid_file = function (task) {
      return `<div class='gantt_box' style= 'background-color: ${task.color}'></div>`;
    };

    //     function showCustomTooltip(taskId) {
    //   // Get the task by its ID
    //   const task = gantt.getTask(taskId);

    //   // Create a custom tooltip content
    //   const tooltipContent = `
    //     <div>
    //       <h3>${task.text}</h3>
    //       <p>Start Date: ${task.start_date.toDateString()}</p>
    //       <p>End Date: ${task.end_date.toDateString()}</p>
    //       <!-- Add more task-related information here -->
    //     </div>
    //   `;

    //   // Show the tooltip using showLightbox method with the custom content
    //   gantt.showLightbox(taskId, tooltipContent);

    // }
    // BUG place in component function
    gantt.attachEvent("onTaskClick", (id, e) => {
      const clickedElement = e.target;
      if (clickedElement.classList.contains("gantt_task_content")) {
        window.open(
          `https://${currentDomain}/projects/show/${id}`,
          "_blank"
        );
      }

      // if(e.srcElement === "div.gantt_task_contet"){
      //   return false;
      // }
      e.preventDefault();
      return true;
    });

    gantt.attachEvent("onBeforeTaskRender", function (task) {
      const currentDate = gantt.date.date_part(new Date());
      const startBlocked =
        task.blocked_start &&
        gantt.date.date_part(new Date(task.blocked_start));
      const endBlocked =
        task.blocked_end && gantt.date.date_part(new Date(task.blocked_end));

      if (
        // startBlocked &&
        // endBlocked &&
        // currentDate >= startBlocked &&
        // currentDate <= endBlocked
        1
      ) {
        task.color = "red"; // Apply a red color for blocked dates
      }

      return true;
      });

    // get the data
    // Define the Gantt chart data
    // gantt.parse({
    //   data: [
    //     {
    //       id: 1,
    //       text: "PORT OF ROTTERDAM",
    //       product: "SCH CST",
    //       duration:  1200,
    //       country:`AUS`,
    //       status: 'In-Progress',
    //       color: "#00c2e0",
    //       start_date: "2020-05-06",
    //     },
    //   ],
    //   // links: [
    //   //   { id: 1, source: 1, target: 2, type: "0" },
    //   //   { id: 2, source: 1, target: 3, type: "0" },
    //   //   { id: 3, source: 4, target: 5, type: "0" },
    //   //   { id: 4, source: 4, target: 6, type: "0" },
    //   // ],
    // });

    //BUG task loading
    if (dataListCount === 0 && !dataList) {
      gantt.alert("loading");
    } else {
      const finalData = {
        task: ganttChartdata,
        yearSepartors: [{ date: "2024-01-01", thinkness: 7 }],
        monthSepartors: [{ date: "2024-02-01", thinkness: 7 }],
      };
      gantt.parse({ data: ganttChartdata });

      // gantt.render()
    }

    setTimeout(() => {
      gantt.addMarker({
        start_date: new Date(),
        css: "veritical_line",
      });
    }, 0);
    const newFromDate = moment(projectListQuery?.fromDate)
      .add(1, "months")
      .calendar();
    if (projectListQuery?.fromDate) {
      gantt.showDate(new Date(newFromDate));
    } else {
      gantt.showDate(new Date());
    }
    componentDidMount();

    gantt.templates.scale_cell_class = function (task, date) {
      if (task.getMonth() === 11) {
        return "december-cell";
      }
      return "";
    };

    gantt.templates.timeline_cell_class = function (task, date) {
      if (date.getMonth() === 11) {
        // Apply the custom CSS class for December cells
        return "december-cell";
      }
      return ""; // Default class for other cells
    };
    // componentDidUpdate()
    // componentWillUnmount()

    // Clean up
    // LOGIC: if we click the pdf button this effect also render. so, handled with activeHeight state. after the pdf is func ended the activeHeight will be set as false
    if (!activeHeight) {
      setChartHeight(height < 90 || 650 < height ? 660 : height);
    }
    return () => {
      gantt.render();
      gantt.clearAll();
      // componentDidUpdate()
    };

    // }, [projectListQuery,range]);
  }, [range, dataList]);

  return (
    <>
      <div className="d-flex flex-row-reverse mb-1">
        <Button onClick={handleExportInPNG} className="primary">
          Export in PNG
          <span className="px-1">
          {pngLoader && <Spinner animation="border" size="sm" />}
          </span>
        </Button>
        &nbsp;
      </div>
      {/* loader */}



    <div style={{ position: 'relative' }}>
      {dataListCount === 0 && (
        <div
          style={{
            position: 'absolute',

            fontSize: '20px',
          }}
        >
          No data found
        </div>
      )}
      <div
        ref={ganttContainer}
        style={{
          width: "100%",
          height: `${dataListCount === 0 ? "400px" : `${chartHeight}px`}`,
          content: `${dataListCount === 0 && "No data found"}`,
          // height: `${dataListCount === 0 ? "400px" : `1570px`}`,
          overflow: "auto",
          // minHeight: "800px"
        }}
        />
        </div>

      <div className="d-flex justify-content-between">
        <div className="mb-3" style={{ alignSelf: "flex-end" }}>{`Showing ${
          currentPage === 1 ? currentPage : (currentPage - 1) * 50 + 1
        } to ${
          currentPage * 50 - 1 >= totalCount ? totalCount : currentPage * 50
        } of ${totalCount} Entries`}</div>

        <div className="pagination-container">
          {/* go to first */}
                       <div className="pagination-controls">
                <button
                  className="pagination-button switchPage previousPage"
                  onClick={handleGoToFirstPage}
                  disabled={currentPage === 1}
                  title="Go to the first page"
                >
                  {"|<<"}
                </button>
              </div>
          <div className="pagination-controls">
            <button
              className="pagination-button switchPage previousPage"
              onClick={handlePageControlClick}
              disabled={currentPage === 1}
            >
              {"<<"}
            </button>
          </div>
          <div className="pagination-pages">
            {paginationRange.map((page, index) => (
              <input
                key={index}
                type="button"
                value={page}
                className={`pagination-button pageNumber ${
                  page === currentPage ? "active" : ""
                }`}
                onClick={(e) => handlePageClick(e)}
              />
            ))}
          </div>
          <div>
          <button
            className="pagination-button switchPage nextPage"
            onClick={handlePageControlClick}
            disabled={
              paginationRange[paginationRange.length - 1] === currentPage
            }
          >
            {">>"}
          </button>
        </div>
        <div className="pagination-controls">
                <button
                  className="pagination-button switchPage nextPage"
                  onClick={handleGoToLastPage}
                  disabled={paginationRange[paginationRange.length - 1] === currentPage}
                  title="Go to the last page"
                >
                  {">>|"}
                </button>
        </div>
        </div>
      </div>
    </>
  );
};

export default GanttChart;
