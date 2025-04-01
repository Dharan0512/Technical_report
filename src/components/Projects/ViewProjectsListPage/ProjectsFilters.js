import React from 'react'
import CustomRow from '../../Common/BootStrap/Row'
import CustomCard from '../../Common/BootStrap/Card';
import CustomContainer from '../../Common/BootStrap/Container';
import CustomCol from '../../Common/BootStrap/Col';
import PartnerFilter from '../../Partners/PartnerFilter';

const ProjectsFilters = () => {
  return (
    <CustomCard className='mb-5 mt-3 px-3 pt-3 pb-3'>
      <CustomRow>
        <CustomCol>Type</CustomCol>
        <CustomCol>Lead</CustomCol>
        <CustomCol>Team</CustomCol>
        <CustomCol>Product</CustomCol>
        <CustomCol>Channel</CustomCol>
        <CustomCol>Platform</CustomCol>
        <CustomCol>Partner</CustomCol>
        <CustomCol>Tags</CustomCol>
        <CustomCol>Region</CustomCol>
        <CustomCol>Status</CustomCol>
        <CustomCol>Milestone</CustomCol>
      </CustomRow>
      <CustomRow>
        <CustomCol>
          <PartnerFilter
            placeholder={"Select Type"}
            name={"type"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Select Product"}
            name={"product"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Select Product"}
            name={"product"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Select Channel"}
            name={"channel"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Select Platform"}
            name={"platform"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Select Partner"}
            name={"partner"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Select tags"}
            name={"tags"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Search region"}
            name={"region"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Search status"}
            name={"status"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Search milestone"}
            name={"milestone"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
        <CustomCol>
           <PartnerFilter
            placeholder={"Search milestone"}
            name={"milestone"}
            isDropdownIndicator={true}
            isMulti={true}
            isSearchable={true}
          />
        </CustomCol>
      </CustomRow>
    </CustomCard>
  )
}

export default ProjectsFilters;