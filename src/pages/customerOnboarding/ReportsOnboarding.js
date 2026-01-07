import React,{useEffect} from 'react'
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext'
import { Card } from 'react-bootstrap'
import OnboardingReports from '../../components/CustomerOnboarding/reports/OnboardingReports'
import StaticHeader from '../../components/Common/Title/StaticHeader'
import { useDashboardContext } from '../../context/dashboardContext/dashboardContext'
import OopsPage from '../../utils/OopsPage'
const ReportsOnboarding = () => {
    const {handleDashboardQueryClear} = useDashboardContext();
    const {getOnboardingReport} = useBoardingContext();

    useEffect(()=>{
      // handleDashboardQueryClear()
      // getOnboardingReport({range: "0-49"})
      window.scrollTo(0, 0);
      document.title = "Onboarding Reports - Niya | CMA CGM Group"
    },[])

    if(false){
        return(
            <OopsPage/>
        )
    }
  return (
    <>
    <div className='d-flex'>
        <div className='col-12'>
          <StaticHeader title={"ONBOARDING REPORTS"}/>
        </div>
    </div>
    <div>
        <Card>
            <Card.Body>
                <OnboardingReports/>  
            </Card.Body>
        </Card>
    </div>
    </>
  )
}

export default ReportsOnboarding