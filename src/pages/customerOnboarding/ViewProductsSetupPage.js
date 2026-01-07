import { useEffect } from 'react'
import ViewProductSetupListPage from '../../components/CustomerOnboarding/ViewProductSetupPage/ViewProductSetupListPage'
import { useBoardingContext } from '../../context/customerOnboardingContext/onBoardingContext'
import { getUserId } from '../../components/Common/utils/localStorage';
import { onboardingProductSetupAPI } from '../../api/onboarding/onboarding';

const ViewProductsSetupPage = () => {
  const {displayOnboardingListSearchFilterOption} = useBoardingContext(); 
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
    displayOnboardingListSearchFilterOption({filterName:"APIID",filter:""},"0-49",onboardingProductSetupAPI.optionSearchFilterList())
    displayOnboardingListSearchFilterOption({filterName:"PRODUCTID",filter:""},"0-49",onboardingProductSetupAPI.optionSearchFilterList())
    displayOnboardingListSearchFilterOption({filterName:"PRODUCTIDFORM",filter:""},"0-49",onboardingProductSetupAPI.optionSearchFilterList())
    displayOnboardingListSearchFilterOption({filterName:"NAME",filter:""},"0-49",onboardingProductSetupAPI.optionSearchFilterList())
    displayOnboardingListSearchFilterOption({filterName:"PACKAGE",filter:""},"0-49",onboardingProductSetupAPI.optionSearchFilterList())
    displayOnboardingListSearchFilterOption({filterName:"LEAD",filter:""},"0-49",onboardingProductSetupAPI.optionSearchFilterList())
    displayOnboardingListSearchFilterOption({filterName:"REFERENTIAL",filter:""},"0-49",onboardingProductSetupAPI.optionSearchFilterList())
  },[])
  return (
    <>
      <ViewProductSetupListPage/>
    </>
  )
}

export default ViewProductsSetupPage