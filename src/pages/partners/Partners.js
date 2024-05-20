import React, { useEffect,useState } from 'react'
import PartnersListTable from '../../components/Partners/PartnersListTable'
import { Card, Container,Row,Col} from 'react-bootstrap'
import { usePartnerContext } from '../../context/partnerContext/partnerContext'
import { useLocation} from 'react-router-dom'
import PartnerFilter from '../../components/Partners/PartnerFilter'
import { getUserId } from '../../components/Common/utils/localStorage'
const Partners = () => {
  const location = useLocation()
  const {projectsFilterQuery,handlePartnersChange,displayAllParntersList,categoryFilterSuggestionsList,getCategoriesFilterList,getPartnersFilterList,partnerFilterSuggestionsList} = usePartnerContext()
  const partnerFilter = partnerFilterSuggestionsList.map((id)=>{return {value: id.name,label:id.name}})
  const categoriesFilter = categoryFilterSuggestionsList.map((id)=>{return {value:id.id,label:id.name}})
  // state management
  const [partnerSelectOption,setPartnerSelectOption] = useState([])
  const [categorySelectOption,setCategorySelectOption] = useState([])
  const [partnerTypeSelectOption,setPartnerTypeSelectOption] = useState([])
  const [uoCodeSelectOption,setuoCodeSelectOption] = useState([])
  const [segmentSelectOption,setSegmentSelectOption] = useState([])
  const [gaSelectOption,setgaSelectOption] = useState([])
  const [activeSelectOption,setActiveOption] = useState([])

  const handleFilterChange = (value, action)=>{
    handlePartnersChange(action, value);
    console.log(
      "filter onChange",
      value,action.action === "select-option"
    );
    if(action.action === 'select-option'){
      switch(action.name){
        case "PartnerName":
          setPartnerSelectOption(value)
          break;
          case "Category":
          setCategorySelectOption(value)
          break;
      }
    }else if(action.action=== "clear"){
       switch(action.name){
        case "PartnerName":
          setPartnerSelectOption(null)
          break;
        case "Category":
          setCategorySelectOption(null)
          break;
       }
    }
  }
  useEffect(()=>{
    getPartnersFilterList({userId:getUserId()})
    getCategoriesFilterList()
    displayAllParntersList()
  },[location.pathname])
  useEffect(()=>{
    displayAllParntersList(projectsFilterQuery)
  },[projectsFilterQuery])
  return (
    <>
    <Card className='mb-5 mt-3 px-3'>
        {/* <Container> */}
          <Row className="Filters">
            <Col>
              <PartnerFilter
                placeholder={"Name"} 
                name={"PartnerName"}
                filterOptions={partnerFilter}
                handleFilterChange={handleFilterChange}
                selectedOption={partnerSelectOption}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Partner type"} 
                name={"PartnerType"}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Category"} 
                name={"Category"}
                filterOptions={categoriesFilter}
                handleFilterChange={handleFilterChange}
                selectedOption={categorySelectOption}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"UO Code"} 
                name={"uoCode"} 
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Segment"} 
                name={"Segment"} 
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"GA"} 
                name={"GA"}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Active"} 
                name={"Active"}
              />
            </Col>
            </Row>
        {/* </Container> */}
    </Card>
        <PartnersListTable/>
    </>
  )
}

export default Partners