import React, { useEffect, useState, useRef } from "react";
import $ from "jquery";
import "datatables.net-bs5";
import "datatables.net-bs5/css/dataTables.bootstrap5.css";
import "datatables.net-responsive-bs5";
import "datatables.net-searchbuilder-bs5";
import "datatables.net-searchpanes-bs5";
import "datatables.net-fixedcolumns-bs5";
// import 'datatables.net-plugins/pagination/four_button.mjs';
import { Card, Table } from "react-bootstrap";
import { useRoadmapContext } from "../../../context/roadmapContext/roadmapContext";

const headData = [
  "LEAD",
  "TYPE",
  "PRTY",
  "PRODUCT",
  "CHANNEL",
  "PLATFORM",
  "PARTNER",
  "STATUS",
  "MILESTONE",
  "UPDATED",
];
const objectData = [
  {
      "id": 100056,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "FI",
      "startDate": "2020-01-16",
      "endDate": "2020-02-28",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-25T07:47:19"
  },
  {
      "id": 100057,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "NL",
      "startDate": "2020-01-16",
      "endDate": "2020-03-06",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-25T07:48:03"
  },
  {
      "id": 100055,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "IE",
      "startDate": "2020-01-16",
      "endDate": "2020-03-23",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-18T15:27:22"
  },
  {
      "id": 100058,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "IT",
      "startDate": "2019-05-10",
      "endDate": "2020-04-06",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-25T22:36:46"
  },
  {
      "id": 100053,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "NO",
      "startDate": "2020-01-16",
      "endDate": "2020-04-15",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-25T22:42:18"
  },
  {
      "id": 100054,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "SE",
      "startDate": "2020-01-16",
      "endDate": "2020-05-06",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-18T15:20:09"
  },
  {
      "id": 100069,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "LU",
      "startDate": "2020-04-21",
      "endDate": "2020-05-14",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-24T08:24:46"
  },
  {
      "id": 100070,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "SK",
      "startDate": "2020-04-21",
      "endDate": "2020-05-27",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-24T08:53:37"
  },
  {
      "id": 100060,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "CZ",
      "startDate": "2020-03-23",
      "endDate": "2020-05-29",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-23T08:15:21"
  },
  {
      "id": 100061,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001,0002",
      "partnerName": "KUEHNE + NAGEL",
      "region": "SG",
      "startDate": "2020-02-17",
      "endDate": "2020-08-10",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-23T08:43:25"
  },
  {
      "id": 100063,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001,0002",
      "partnerName": "KUEHNE + NAGEL",
      "region": "MY",
      "startDate": "2020-01-16",
      "endDate": "2020-08-17",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-23T10:45:28"
  },
  {
      "id": 100071,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "LT",
      "startDate": "2020-06-18",
      "endDate": "2020-08-20",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-25T15:55:52"
  },
  {
      "id": 100098,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001,0002",
      "partnerName": "KUEHNE + NAGEL",
      "region": "NZ",
      "startDate": "2020-09-09",
      "endDate": "2020-11-16",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2020-11-25T22:37:19"
  },
  {
      "id": 100126,
      "lead": "Feby Sam Jacob",
      "leadId": 1106,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "TH",
      "startDate": "2020-12-24",
      "endDate": "2021-01-31",
      "status": "Blocked",
      "milestone": "UAT - In Progress",
      "weather": "Cloudy",
      "updatedAt": "2023-08-02T14:30:17"
  },
  {
      "id": 100113,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "SI",
      "startDate": "2020-12-04",
      "endDate": "2021-02-26",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-03-02T22:06:43"
  },
  {
      "id": 100617,
      "lead": "Baluraj Rajan",
      "leadId": 1006,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0011",
      "partnerName": "KUEHNE + NAGEL",
      "region": "SG",
      "startDate": "2021-03-22",
      "endDate": "2021-07-31",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-08-03T08:53:15"
  },
  {
      "id": 100618,
      "lead": "Baluraj Rajan",
      "leadId": 1006,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0011",
      "partnerName": "KUEHNE + NAGEL",
      "region": "MY",
      "startDate": "2021-03-22",
      "endDate": "2021-07-31",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-08-03T08:53:36"
  },
  {
      "id": 100114,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "ZA",
      "startDate": "2020-12-03",
      "endDate": "2021-08-20",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-08-24T23:44:53"
  },
  {
      "id": 100738,
      "lead": "Baluraj Rajan",
      "leadId": 1006,
      "projectType": "New Deployment",
      "priority": "Medium",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0002",
      "partnerName": "KUEHNE + NAGEL",
      "region": "US",
      "startDate": "2021-06-15",
      "endDate": "2021-09-07",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-09-07T12:18:10"
  },
  {
      "id": 100125,
      "lead": "Ramadas Aranhikkal",
      "leadId": 1012,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001,0002,0011",
      "partnerName": "KUEHNE + NAGEL",
      "region": "JP",
      "startDate": "2020-12-10",
      "endDate": "2021-10-31",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-11-02T18:14:28"
  },
  {
      "id": 100746,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0002",
      "partnerName": "KUEHNE + NAGEL",
      "region": "CA",
      "startDate": "2021-06-18",
      "endDate": "2021-11-12",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-11-12T09:58:10"
  },
  {
      "id": 100952,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0011",
      "partnerName": "KUEHNE + NAGEL",
      "region": "HK",
      "startDate": "2021-10-14",
      "endDate": "2021-12-14",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2021-12-14T16:35:25"
  },
  {
      "id": 101012,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "HU",
      "startDate": "2021-11-23",
      "endDate": "2022-03-14",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2022-03-14T17:21:38"
  },
  {
      "id": 100026,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "PL",
      "startDate": "2020-04-21",
      "endDate": "2022-03-28",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2022-03-28T13:34:19"
  },
  {
      "id": 100025,
      "lead": "Feby Sam Jacob",
      "leadId": 1106,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "LV",
      "startDate": "2020-04-21",
      "endDate": "2022-05-31",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2022-05-31T10:23:23"
  },
  {
      "id": 100064,
      "lead": "Feby Sam Jacob",
      "leadId": 1106,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "MX",
      "startDate": "2020-01-16",
      "endDate": "2022-07-12",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2022-07-12T14:38:02"
  },
  {
      "id": 100027,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "RO",
      "startDate": "2020-06-09",
      "endDate": "2022-07-15",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2022-07-15T16:46:11"
  },
  {
      "id": 100059,
      "lead": "Feby Sam Jacob",
      "leadId": 1106,
      "projectType": "New Deployment",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "ES",
      "startDate": "2018-06-14",
      "endDate": "2022-07-29",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2022-08-04T11:07:18"
  },
  {
      "id": 101519,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "Medium",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "HR",
      "startDate": "2022-06-08",
      "endDate": "2022-08-03",
      "status": "Completed",
      "milestone": "Sign-Off",
      "weather": "Sunny",
      "updatedAt": "2022-08-03T19:00:38"
  },
  {
      "id": 101733,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "title": "ENHANCEMENT",
      "projectType": "Enhancement",
      "priority": "High",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "GB",
      "startDate": "2022-05-02",
      "endDate": "2022-08-30",
      "status": "Blocked",
      "milestone": "Go Live - Hypercare",
      "weather": "Sunny",
      "updatedAt": "2023-08-02T14:30:17"
  },
  {
      "id": 101687,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "Medium",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "EE",
      "startDate": "2022-08-19",
      "endDate": "2023-03-31",
      "status": "Blocked",
      "milestone": "Study",
      "weather": "Sunny",
      "updatedAt": "2023-08-02T14:30:17"
  },
  {
      "id": 101688,
      "lead": "Ravikumar Sampath",
      "leadId": 1093,
      "projectType": "New Deployment",
      "priority": "Medium",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001",
      "partnerName": "KUEHNE + NAGEL",
      "region": "LT",
      "startDate": "2022-08-19",
      "endDate": "2023-03-31",
      "status": "Blocked",
      "milestone": "Study",
      "weather": "Sunny",
      "updatedAt": "2023-08-02T14:30:17"
  },
  {
      "id": 101742,
      "lead": "Baluraj Rajan",
      "leadId": 1006,
      "projectType": "New Deployment",
      "priority": "Medium",
      "product": "Invoices",
      "channel": "EDI",
      "format": "IFTFCC",
      "platform": "TRADESHIFT",
      "carrier": "0001,0002,0011,0015",
      "partnerName": "KUEHNE + NAGEL",
      "region": "IN",
      "startDate": "2022-10-27",
      "endDate": "2023-12-31",
      "status": "Blocked",
      "milestone": "UAT - To be Started",
      "weather": "Sunny",
      "updatedAt": "2023-08-02T14:30:17"
    }
  ]
  const ProjectDataTable = () => {
    const {projectListDataApi, roadmapProjectList, isRoadmapProjectListLoading} = useRoadmapContext()
    const [objectData, setDataSet] = useState(roadmapProjectList);
    const renderDataTable = () => {
      if($.fn.DataTable.isDataTable("#dataTableRef")){
          $("#dataTableRef").DataTable().destroy();
        }
        
        // const table = $("#dataTableRef").DataTable();
        
        
      // console.log(dataTableRef.current,"dataTableRef")
      const table = $("#dataTableRef").DataTable({
      // const table = $(dataTableRef.current).DataTable({
        ordering: true,
        info: true,
        paging: true,
        data: roadmapProjectList,
        autoWidth: true,
        // serverSide: true,
        // ajax: projectListDataApi,
        destroy: true,
        columns:[
          { title: 'LEAD', data: 'lead' },
          { title: 'TYPE', data: 'projectType' },
          { title: 'PRTY', data: 'priority' },
          { title: 'PRODUCT', data: 'product' },
          { title: 'CHANNEL', data: 'channel' },
          { title: 'PLATFORM', data: 'platform' },
          { title: 'PARTNER', data: 'partnerName' },
          { title: 'STATUS', data: 'status' },
          { title: 'MILESTONE', data: 'milestone' },
          { title: 'UPDATED', data: 'updatedAt' },
        ]
      });
      
      
      // table.clear().draw()
      return () => {
        // $("#dataTableRef").DataTable().destroy();
          table.destroy();
      };
    };
    useEffect(()=>{
      if(isRoadmapProjectListLoading){
        projectListDataApi()
      }
      if(!isRoadmapProjectListLoading){
        renderDataTable()
      }
      
      
    },[isRoadmapProjectListLoading,roadmapProjectList])


  return (
    <Card>
      <Card.Body className="border-bttom py-0 px-0">

        <Table
          bordered
          hover
          id="dataTableRef"
          // ref={dataTableRef}
          className="card-table table-sm table-vcenter text-nowrap datatable"
        >
          <thead>
            <tr>
              {headData.map((data, index) => {
                return <th key={index}>{data}</th>;
              })}
            </tr>
          </thead>
          {/* <tbody> */}
            {/* {
              isPartnerLoading ? (
                <div
                style={{
                  position: "absolute",
                  top: "10%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
                >
            <div class="cp-spinner cp-round"></div>
          </div>):
          <>
              {objectData.map((data,index)=>{

                if(index<3){
                return(
                    <tr key={data.id}>
                    <td>{data.lead}</td>
                    <td>{data.projectType}</td>
                    <td>{data.priority}</td>
                    <td>{data.product}</td>
                    <td>{data.channel}</td>
                    <td>{data.platform}</td>
                    <td>{data.partnerName}</td>
                    <td>{data.status}</td>
                    <td>{data.milestone}</td>
                    <td>{data.updatedAt}</td>
                    </tr>
                 )
                }
                })}
              </>
              } */}
              {/* </tbody> */}
        </Table>
      </Card.Body>
    </Card>
  );
};

export default ProjectDataTable;
