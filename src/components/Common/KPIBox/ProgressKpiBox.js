import React from 'react'
import CustomCard from '../BootStrap/Card'
import CustomContainer from '../BootStrap/Container'
const ProgressKpiBox = ({number = 5,title="To be Started"}) => {
  return (
    <CustomCard>
        <CustomContainer>
            <h1>{title.toUpperCase()}</h1>
            <h1>{number}</h1>
        </CustomContainer>
    </CustomCard>
  )
}

export default ProgressKpiBox