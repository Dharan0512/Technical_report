import { useEffect } from 'react';
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext';
import ViewMessageSetupListPage from '../../components/CustomerOnboarding/ViewMessageSetupPage/ViewMessageSetupListPage';
import { onboardingLaraMessageSetupAPI } from '../../api/onboarding/onboarding';

const ViewLaraMessageSetupPaga = () => {
      const {displayOnboardingListSearchFilterOption} = useBoardingContext(); 
    useEffect(()=>{
        document.title = "Manage Message Setup - Niya | CMA CGM Group"
    displayOnboardingListSearchFilterOption({filterName:"CHANNELTYPE",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
    displayOnboardingListSearchFilterOption({filterName:"PRODUCT",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
    displayOnboardingListSearchFilterOption({filterName:"PRODUCTFORM",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
    displayOnboardingListSearchFilterOption({filterName:"APPLICATION",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
    // displayOnboardingListSearchFilterOption({filterName:"DIRECTION",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
      displayOnboardingListSearchFilterOption({filterName:"MESSAGE",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
    displayOnboardingListSearchFilterOption({filterName:"GROUPCODE",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
    displayOnboardingListSearchFilterOption({filterName:"INVSENDINGMODE",filter:""},"0-24",onboardingLaraMessageSetupAPI.optionSearchFilterList());
    // displayOnboardingListSearchFilterOption({filterName:"PRODUCTID",filter:""})
    // displayOnboardingListSearchFilterOption({filterName:"PRODUCTIDFORM",filter:""})
    // displayOnboardingListSearchFilterOption({filterName:"NAME",filter:""})
    // displayOnboardingListSearchFilterOption({filterName:"PACKAGE",filter:""})
    // displayOnboardingListSearchFilterOption({filterName:"LEAD",filter:""})
    // displayOnboardingListSearchFilterOption({filterName:"REFERENTIAL",filter:""})
    },[

    ])
  return (
    <>
      <ViewMessageSetupListPage/>
    </>
  )
}

export default ViewLaraMessageSetupPaga