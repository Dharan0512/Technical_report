import React, { useEffect,useState } from 'react'
import PartnersListTable from '../../components/Partners/PartnersListTable'
import { Card, Container,Row,Col} from 'react-bootstrap'
import { usePartnerContext } from '../../context/partnerContext/partnerContext'
import { useLocation} from 'react-router-dom'
import PartnerFilter from '../../components/Partners/PartnerFilter'
import { getUserId } from '../../components/Common/utils/localStorage'
import PartnerInputFilter from '../../components/Partners/PartnerInputFilter'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import OopsPage from '../../utils/OopsPage'
const Partners = () => {
  const location = useLocation()
  const {showAlert,isPartnerFilterListLoading,isPartnerCreationLoading,setColor,segmentFilterSuggestionsList,levelOfInfluenceSuggestionsList,getSegmentFilterList,getLevelOfInfluenceFilterList,projectsFilterQuery,handlePartnersChange,displayAllParntersList,categoryFilterSuggestionsList,getCategoriesFilterList,getPartnersFilterList,partnerFilterSuggestionsList,triggerPageNotFound} = usePartnerContext()
  const {handleDashboardQueryClear} = useDashboardContext()
  const partnerFilter = partnerFilterSuggestionsList.map((id)=>{return {value: id.name,label:id.name}})
  const categoriesFilter = categoryFilterSuggestionsList.map((id)=>{return {value:id.id,label:id.name}})
  const segmentFilter = segmentFilterSuggestionsList.map((id)=>{return {value:id.id,label:id.name}})
  const levelOfInfluenceFilter = levelOfInfluenceSuggestionsList;
  // active
  const activeFilter = [
    {value:"Y",label:"Yes"},
    {value:"N",label:"No"},
  ]
  //GA
  const GlobalScope = [
    {value:"Y",label:"Yes"},
    {value:"N",label:"No"},
  ]
  const partnerType =[
    {value:"C",label:"Customer"},
    {value:"P",label:"Partner"},
  ]
  // state management
  const [partnerSelectOption,setPartnerSelectOption] = useState([])
  const [categorySelectOption,setCategorySelectOption] = useState([])
  const [segmentSelectOption,setSegmentSelectOption] = useState([])
  const [levelOfInfluenceOption,setLevelOfInfluenceOption] = useState([])
  const [partnerTypeSelectOption,setPartnerTypeSelectOption] = useState([])
  const [uoCodeSelectOption,setuoCodeSelectOption] = useState([])
  const [gaSelectOption,setgaSelectOption] = useState([])
  const [activeSelectOption,setActiveOption] = useState([])

  const handleFilterChange = (value, action)=>{
    handlePartnersChange(action, value);

    if(action.action === 'select-option' || action.action === "remove-value"){
      switch(action.name){
        case "PartnerName":
          setPartnerSelectOption(value)
          return;
        case "Category":
          setCategorySelectOption(value)
          return;
        case "Segment":
          setSegmentSelectOption(value)
          return;
        case "LevelOfInfluence":
          setLevelOfInfluenceOption(value)
          return;
        case "GaFlag":
          setgaSelectOption(value)
          return;
        case "Active":
          setActiveOption(value)
          return;
        case "PartnerType":
          setPartnerTypeSelectOption(value)
          return;
      }
    }else if(action.action=== "clear"){
       switch(action.name){
        case "PartnerName":
          setPartnerSelectOption(null)
          break;
        case "Category":
          setCategorySelectOption(null)
          break;
        case "Segment":
          setSegmentSelectOption(null)
          break;
        case "LevelOfInfluence":
          setLevelOfInfluenceOption(null)
          return;
        case "GaFlag":
          setgaSelectOption(null)
          break;
        case "Active":
          setActiveOption(null)
          break;
        case "PartnerType":
          setPartnerTypeSelectOption(null)
          break;
       }
    }
  }
  const handleInputChange = (value,action)=>{
      setuoCodeSelectOption(value)
      const tempValue = uoCodeSelectOption;
      if(value.length > 9){
        handlePartnersChange({name:"uoCode",action:"input-change"}, value)
      }else if(value.length < uoCodeSelectOption.length){
        handlePartnersChange({name:"uoCode",action:"clear"}, "")
      }
  }
  useEffect(()=>{
      handleDashboardQueryClear()
      getPartnersFilterList({userId:getUserId()})
      getCategoriesFilterList()
      displayAllParntersList()
      getSegmentFilterList()
      getLevelOfInfluenceFilterList()
      document.title = "Manage Partners - Niya | CMA CGM Group"
  },[])
  useEffect(()=>{
      displayAllParntersList(projectsFilterQuery)
  },[projectsFilterQuery])
  useEffect(()=>{
    if(showAlert && !isPartnerCreationLoading && setColor === "green" ){
      getPartnersFilterList({userId:getUserId()})
    }
  },[showAlert])
  if(triggerPageNotFound){
    return(
      <OopsPage/>
    )
  }
  return (
    <>
    <Card className='mb-5 mt-3 px-3 pt-3 pb-3'>
        {/* <Container> */}
        <Row>
          <Col>Name</Col>
          <Col>Partner Type</Col>
          <Col>Category</Col>
          <Col>UO Code</Col>
          <Col>Level Of Influence</Col>
          <Col>Segment</Col>
          <Col>GA</Col>
          <Col>Active</Col>
        </Row>
          <Row className="Filters">
            <Col>
              <PartnerFilter
                placeholder={"Search"} 
                name={"PartnerName"}
                filterOptions={partnerFilter}
                handleFilterChange={handleFilterChange}
                selectedOption={partnerSelectOption}
                isSearchable={true}
                isDropdownIndicator = {false}
                isLoading={isPartnerFilterListLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Select"} 
                name={"PartnerType"}
                filterOptions={partnerType}
                handleFilterChange={handleFilterChange}
                selectedOption={partnerTypeSelectOption}
                isDropdownIndicator={true}
                isLoading={isPartnerFilterListLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Select"} 
                name={"Category"}
                filterOptions={categoriesFilter}
                handleFilterChange={handleFilterChange}
                selectedOption={categorySelectOption}
                isDropdownIndicator={true}
                // isMulti={true}
                isSearchable={true}
                isLoading={isPartnerFilterListLoading}
              />
            </Col>
            <Col>
              <PartnerInputFilter
                placeholder={"Search"} 
                name={"uoCode"}
                selectedOption={uoCodeSelectOption}
                isSearchable={true}
                handleFilterChange={handleInputChange}
                isDropdownIndicator={false}
                
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Select"} 
                name={"LevelOfInfluence"} 
                filterOptions={levelOfInfluenceFilter}
                handleFilterChange={handleFilterChange}
                selectedOption={levelOfInfluenceOption}
                // isMulti={true}
                isSearchable={true}
                isDropdownIndicator={true}
                isLoading={isPartnerFilterListLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Select"} 
                name={"Segment"} 
                filterOptions={segmentFilter}
                handleFilterChange={handleFilterChange}
                selectedOption={segmentSelectOption}
                // isMulti={true}
                isSearchable={true}
                isDropdownIndicator={true}
                isLoading={isPartnerFilterListLoading}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Select"} 
                filterOptions={GlobalScope}
                name={"GaFlag"}
                handleFilterChange={handleFilterChange}
                selectedOption={gaSelectOption}
                isDropdownIndicator={true}
              />
            </Col>
            <Col>
              <PartnerFilter
                placeholder={"Select"} 
                filterOptions={activeFilter}
                name={"Active"}
                handleFilterChange={handleFilterChange}
                selectedOption={activeSelectOption}
                isDropdownIndicator={true}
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