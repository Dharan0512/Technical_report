import React from "react"
import {Row,Col} from "react-bootstrap"
import DashFilter from "../Dashboard/dashFilter"

const APIDashboardFilter = ({})=>{
    return(
        <Row className="Filters">
            <Col className="Year">
                <DashFilter
                    placeholder={"Year"}
                    name={"Year"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Month">
                <DashFilter
                    placeholder={"Month"}
                    name={"Month"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Type">
                <DashFilter
                    placeholder={"Type"}
                    name={"Type"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Team">
                <DashFilter
                    placeholder={"Team"}
                    name={"Team"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Product">
                <DashFilter
                    placeholder={"Product"}
                    name={"Product"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Category">
                <DashFilter
                    placeholder={"Category"}
                    name={"Category"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Segment">
                <DashFilter
                    placeholder={"Segment"}
                    name={"Segment"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Global Account">
                <DashFilter
                    placeholder={"GlobalAccount"}
                    name={"Global Account"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
            <Col className="Strategic Account">
                <DashFilter
                    placeholder={"Strategic Account"}
                    name={"Strategic Account"}
                    isClearable={false}
                    // filterOptions={}
                />
            </Col>
        </Row>
    )
}

export default APIDashboardFilter;