import { useEffect } from 'react'
import ViewProductSetupListPage from '../../components/CustomerOnboarding/ViewProductSetupPage/ViewProductSetupListPage'
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext'
import { getUserId } from '../../components/Common/utils/localStorage';
import { onboardingProductSetupAPI } from '../../api/onboarding/onboarding';

const ViewProductsSetupPage = () => {
  const {displayDynamicOnboardingRequest,displayOnboardingListSearchFilterOption} = useBoardingContext(); 
  useEffect(()=>{
    // get Products setup list
    // displayDynamicOnboardingRequest({
    //     query: { userId: getUserId() },
    //     loadingKey: "isInitalOnboardingProductSetupListLoading",
    //     dataKey: "onboardingProductSetupListData",
    //     apiFn: onboardingProductSetupAPI.getOnboardingProductDetailsAPI,
    // })

    // displayOnboardingListSearchFilterOption({filterName:"ID",filter:""})
        document.title = "Manage Product Setup - Niya | CMA CGM Group"
    displayOnboardingListSearchFilterOption({filterName:"APIID",filter:""})
    displayOnboardingListSearchFilterOption({filterName:"PRODUCTID",filter:""})
    displayOnboardingListSearchFilterOption({filterName:"PRODUCTIDFORM",filter:""})
    displayOnboardingListSearchFilterOption({filterName:"NAME",filter:""})
    displayOnboardingListSearchFilterOption({filterName:"PACKAGE",filter:""})
    displayOnboardingListSearchFilterOption({filterName:"LEAD",filter:""})
    displayOnboardingListSearchFilterOption({filterName:"REFERENTIAL",filter:""})
  },[])
  return (
    <>
      <ViewProductSetupListPage/>
    </>
  )
}

export default ViewProductsSetupPage