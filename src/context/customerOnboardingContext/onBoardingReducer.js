import {
  GET_TYPE_FILTER_BEGIN,
  GET_TYPE_FILTER_ERROR,
  GET_TYPE_FILTER_SUCCESS,
  GET_ONBOARDING_LIST_BEGIN,
  GET_ONBOARDING_LIST_SUCCESS,
  GET_ONBOARDING_LIST_ERROR,
  GET_COUNTRY_FILTER_LIST_BEGIN,
  GET_COUNTRY_FILTER_LIST_SUCCESS,
  GET_COUNTRY_FILTER_LIST_ERROR,
  GET_ECOMRO_FILTER_LIST_BEGIN,
  GET_ECOMRO_FILTER_LIST_SUCCESS,
  GET_ECOMRO_FILTER_LIST_ERROR,
  GET_ONBOARDING_STATUS_FILTER_LIST_BEGIN,
  GET_ONBOARDING_STATUS_FILTER_LIST_SUCCESS,
  GET_ONBOARDING_STATUS_FILTER_LIST_ERROR,
  GET_PARTNER_SUGGESTIONS_LIST_BEGIN,
  GET_PARTNER_SUGGESTIONS_LIST_SUCCESS,
  GET_PARTNER_SUGGESTIONS_LIST_ERROR,
  GET_PARTNERTYPE_SUGGESTIONS_LIST_BEGIN,
  GET_PARTNERTYPE_SUGGESTIONS_LIST_SUCCESS,
  GET_PARTNERTYPE_SUGGESTIONS_LIST_ERROR,
  HANDLE_FILTER_CHANGE,
  HANDLE_FILTER_CHANGE_CLEAR,
  HANDLE_INPUT_CHANGE,
  GET_COCKPIT_PARTNER_LIST_BEGIN,
  GET_COCKPIT_PARTNER_LIST_SUCCESS,
  GET_COCKPIT_PARTNER_LIST_ERROR,
  GET_ONBOARDING_PRODUCTS_BEGIN,
  GET_ONBOARDING_PRODUCTS_SUCCESS,
  GET_ONBOARDING_PRODUCTS_ERROR,
  GET_ONBOARDING_PACKAGE_LIST_BEGIN,
  GET_ONBOARDING_PACKAGE_LIST_SUCCESS,
  GET_ONBOARDING_PACKAGE_LIST_ERROR,
  CREATE_NEW_ONBOARDING_REQUEST_BEGIN,
  CREATE_NEW_ONBOARDING_REQUEST_SUCCESS,
  CREATE_NEW_ONBOARDING_REQUEST_ERROR,
  GET_ONBOARDING_ID_DATA_BEGIN,
  GET_ONBOARDING_ID_DATA_SUCCESS,
  GET_ONBOARDING_ID_DATA_ERROR,
  GET_APCODE_PRD_DATA_BEGIN,
  GET_APCODE_PRD_DATA_SUCCESS,
  GET_APCODE_PRD_DATA_ERROR,
  GET_APCODE_UAT_DATA_BEGIN,
  GET_APCODE_UAT_DATA_SUCCESS,
  GET_APCODE_UAT_DATA_ERROR,
  CREATE_APCODE_BEGIN,
  CREATE_APCODE_SUCCESS,
  CREATE_APCODE_ERROR,
  GET_COCKPITCLIENT_PRD_DATA_BEGIN,
  GET_COCKPITCLIENT_PRD_DATA_SUCCESS,
  GET_COCKPITCLIENT_PRD_DATA_ERROR,
  GET_COCKPITCLIENT_UAT_DATA_BEGIN,
  GET_COCKPITCLIENT_UAT_DATA_SUCCESS,
  GET_COCKPITCLIENT_UAT_DATA_ERROR,
  CREATE_EXISTING_APCODE_BEGIN,
  CREATE_EXISTING_APCODE_SUCCESS,
  CREATE_EXISTING_APCODE_ERROR,
  CREATE_COCKPIT_CLIENT_BEGIN,
  CREATE_COCKPIT_CLIENT_SUCCESS,
  CREATE_COCKPIT_CLIENT_ERROR,
  CREATE_EXISTING_COCKPIT_CLIENT_BEGIN,
  CREATE_EXISTING_COCKPIT_CLIENT_SUCCESS,
  CREATE_EXISTING_COCKPIT_CLIENT_ERROR,
  GET_REQUESTED_PRODUCTS_DATA_BEGIN,
  GET_REQUESTED_PRODUCTS_DATA_SUCCESS,
  GET_REQUESTED_PRODUCTS_DATA_ERROR,
  GET_ONBOARD_MESSAGESETUP_BEGIN,
  GET_ONBOARD_MESSAGESETUP_SUCCESS,
  GET_ONBOARD_MESSAGESETUP_ERROR,
  GET_ONBOARD_MESSAGESETUP_FINAL,
  CREATE_ONBOARD_PARTNER_GROUPING_BEGIN,
  CREATE_ONBOARD_PARTNER_GROUPING_SUCCESS,
  CREATE_ONBOARD_PARTNER_GROUPING_ERROR,
  ONBOARD_PARTNER_SCOPE_BEGIN,
  ONBOARD_PARTNER_SCOPE_SUCCESS,
  ONBOARD_PARTNER_SCOPE_ERROR,
  GROUPING_PRODUCTS_EXISTING_LIST_BEGIN,
  GROUPING_PRODUCTS_EXISTING_LIST_SUCCESS,
  GROUPING_PRODUCTS_EXISTING_LIST_ERROR,
  GROUPING_MESSAGE_CODE_LIST_BEGIN,
  GROUPING_MESSAGE_CODE_LIST_SUCCESS,
  GROUPING_MESSAGE_CODE_LIST_ERROR,
  HANDLE_ALERT,
  GET_ONBOARDING_COMMENTS_BEGIN,
  GET_ONBOARDING_COMMENTS_SUCCESS,
  GET_ONBOARDING_COMMENTS_ERROR,
  ADD_ONBOARDING_COMMENTS_BEGIN,
  ADD_ONBOARDING_COMMENTS_SUCCESS,
  ADD_ONBOARDING_COMMENTS_ERROR,
  EDIT_ONBOARDING_COMMENTS_BEGIN,
  EDIT_ONBOARDING_COMMENTS_SUCCESS,
  EDIT_ONBOARDING_COMMENTS_ERROR,
  GET_EXISTING_PARTNER_SEARCH_BEGIN,
  GET_EXISTING_PARTNER_SEARCH_SUCCESS,
  GET_EXISTING_PARTNER_SEARCH_ERROR,
  GET_PRODUCT_GROUP_OPTION_SUCCESS,
  GET_PRODUCT_GROUP_OPTION_BEGIN,
  GET_PRODUCT_GROUP_OPTION_ERROR,
  DELETE_EXISTING_GROUPED_PARTNERS_BEGIN,
  DELETE_EXISTING_GROUPED_PARTNERS_SUCCESS,
  DELETE_EXISTING_GROUPED_PARTNERS_ERROR,
  SKIP_GROUPING_BEGIN,
  SKIP_GROUPING_SUCCESS,
  SKIP_GROUPING_ERROR,
  GET_REQUEST_REASON_OPTIONS_BEGIN,
  GET_REQUEST_REASON_OPTIONS_SUCCESS,
  GET_REQUEST_REASON_OPTIONS_ERROR,
  GET_ONBOARD_AUDIT_LOGS_BEGIN,
  GET_ONBOARD_AUDIT_LOGS_SUCCESS,
  GET_ONBOARD_AUDIT_LOGS_ERROR,
  GET_ONBOARD_EMAIL_LOGS_BEGIN,
  GET_ONBOARD_EMAIL_LOGS_SUCCESS,
  GET_ONBOARD_EMAIL_LOGS_ERROR,
  ONBOARD_PRODUCTS_BLOCK_BEGIN,
  ONBOARD_PRODUCTS_BLOCK_SUCCESS,
  ONBOARD_PRODUCTS_BLOCK_ERROR,
  ONBOARD_PRODUCTS_CANCEL_BEGIN,
  ONBOARD_PRODUCTS_CANCEL_SUCCESS,
  ONBOARD_PRODUCTS_CANCEL_ERROR,
  ONBOARD_PRODUCTS_UNBLOCK_BEGIN,
  ONBOARD_PRODUCTS_UNBLOCK_SUCCESS,
  ONBOARD_PRODUCTS_UNBLOCK_ERROR,
  PRODUCTS_UAT_COMPLETE_BEGIN,
  PRODUCTS_UAT_COMPLETE_SUCCESS,
  PRODUCTS_UAT_COMPLETE_ERROR,
  GET_ONBOARD_REPORTS_BEGIN,
  GET_ONBOARD_REPORTS_SUCCESS,
  GET_ONBOARD_REPORTS_ERROR,
  UPDATE_ONBOARDING_REQUEST_BEGIN,
  UPDATE_ONBOARDING_REQUEST_SUCCESS,
  UPDATE_ONBOARDING_REQUEST_ERROR,
  GET_REFRESH_PRODUCTS_SCOPE_BEGIN,
  GET_REFRESH_PRODUCTS_SCOPE_SUCCESS,
  GET_REFRESH_PRODUCTS_SCOPE_ERROR,
  SKIP_NOTIFY_ONBOARD_PRODUCTS_BEGIN,
  SKIP_NOTIFY_ONBOARD_PRODUCTS_SUCCESS,
  SKIP_NOTIFY_ONBOARD_PRODUCTS_ERROR,
  CREATE_ONBOARD_PARTNER_GROUPING_FINAL,
  GET_ONBOARD_NOTIFICATION_TEMPLATE_BEGIN,
  GET_ONBOARD_NOTIFICATION_TEMPLATE_SUCCESS,
  GET_ONBOARD_NOTIFICATION_TEMPLATE_ERROR,
  GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_BEGIN,
  GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_SUCCESS,
  GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_ERROR,
  UPLOAD_ATTACHMENT_BEGIN,
  UPLOAD_ATTACHMENT_PROGRESS,
  UPLOAD_ATTACHMENT_SUCCESS,
  UPLOAD_ATTACHMENT_ERROR,
  SEND_NOTIFY_DRAFT,
  SEND_NOTIFY_DRAFT_BEGIN,
  SEND_NOTIFY_DRAFT_ERROR,
  REDUCE_ELEMENT,
  CLEAR_VALUES,
  HANDLE_VALUE_CHANGE,
  HANDLE_VALUE_CHANGE_CLEAR,
  HANDLE_VALUE_CHANGE_REMOVE,
  UPDATE_COCKPIT_REQUEST_BEGIN,
  UPDATE_COCKPIT_REQUEST_SUCCESS,
  UPDATE_COCKPIT_REQUEST_ERROR,
  GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_SUCCESS,
  GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_BEGIN,
  GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_ERROR,
  SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_BEGIN,
  SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_SUCCESS,
  SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_ERROR,
  SEND_ACKNOWLEDGE_NOTIFY_DRAFT_BEGIN,
  SEND_ACKNOWLEDGE_NOTIFY_DRAFT_SUCCESS,
  SEND_ACKNOWLEDGE_NOTIFY_DRAFT_ERROR,


  GET_DYNAMIC_ONBOARDING_LIST_SUCCESS,
  GET_DYNAMIC_ONBOARDING_LIST_BEGIN,
  GET_DYNAMIC_ONBOARDING_LIST_ERROR,
  GET_SEARCH_OPTION_BEGIN,
  GET_SEARCH_OPTION_SUCCESS,
  GET_SEARCH_OPTION_ERROR,
  GET_SEARCH_OPTION_CLEAR,

  HANDLE_DYNAMIC_FILTER_CHANGE,
HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR,
HANDLE_DYNAMIC_INPUT_CHANGE,

DELETE_ONBOARDING_PRODUCT_SETUP_BEGIN,
DELETE_ONBOARDING_PRODUCT_SETUP_SUCCESS,
DELETE_ONBOARDING_PRODUCT_SETUP_ERROR,
} from "./onBoardingAction";

const onBoardingReducer = (state, action) => {
  if (action.type === HANDLE_FILTER_CHANGE) {
    const key = Object.keys(action.payload);
    let value = "";
    if (action.payload[key].value) {
      value = action.payload[key].value || "";
    } else {
      value =
        (action.payload[key].length >= 1 &&
          action.payload[key]?.map((id) => id.value).join(",")) ||
        action.payload[key].label;
    }
    //   const value = action.payload[key].value
    return {
      ...state,
      onboardingFilterQuery: {
        ...state.onboardingFilterQuery,
        [key]: value,
      },
    };
  }

  if (action.type === HANDLE_FILTER_CHANGE_CLEAR) {
    const key = Object.keys(action.payload)[0];
    let queryList = { ...state.onboardingFilterQuery };
    const { [key]: removedKey, ...updatedObj } = queryList;

    return {
      ...state,
      onboardingFilterQuery: updatedObj,
    };
  }

  if (action.type === HANDLE_INPUT_CHANGE) {
    const key = Object.keys(action.payload);
    return {
      ...state,
      onboardingFilterQuery: {
        ...state.onboardingFilterQuery,
        [key]: action.payload[key],
      },
    };
  }

  if (action.type === GET_PARTNER_SUGGESTIONS_LIST_BEGIN) {
    return {
      ...state,
      onboardingPartnerFilterSuggestionsList: [],
      isOnboardingPartnerLoading: true,
    };
  }
  if (action.type === GET_PARTNER_SUGGESTIONS_LIST_SUCCESS) {
    return {
      ...state,
      onboardingPartnerFilterSuggestionsList: action.payload.data,
      isOnboardingPartnerLoading: false,
    };
  }
  if (action.type === GET_PARTNER_SUGGESTIONS_LIST_ERROR) {
    return {
      ...state,
      onboardingPartnerFilterSuggestionsList: [],
      isOnboardingPartnerLoading: false,
    };
  }

  if (action.type === GET_PARTNERTYPE_SUGGESTIONS_LIST_BEGIN) {
    return {
      ...state,
      partnerTypeFilterSuggestionsList: [],
      isOnboardingFilterLoading: true,
    };
  }
  if (action.type === GET_PARTNERTYPE_SUGGESTIONS_LIST_SUCCESS) {
    return {
      ...state,
      partnerTypeFilterSuggestionsList: action.payload.data,
      isOnboardingFilterLoading: false,
    };
  }
  if (action.type === GET_PARTNERTYPE_SUGGESTIONS_LIST_ERROR) {
    return {
      ...state,
      partnerTypeFilterSuggestionsList: [],
      isOnboardingFilterLoading: false,
    };
  }

  if (action.type === GET_TYPE_FILTER_BEGIN) {
    return {
      ...state,
    };
  }
  if (action.type === GET_TYPE_FILTER_SUCCESS) {
    return {
      ...state,
    };
  }
  if (action.type === GET_TYPE_FILTER_ERROR) {
    return {
      ...state,
    };
  }

  // onboarding list
  if (action.type === GET_ONBOARDING_LIST_BEGIN) {
    return {
      ...state,
      isOnboardingListLoading: true,
      onboardingListData: [],
    };
  }
  if (action.type === GET_ONBOARDING_LIST_SUCCESS) {
    return {
      ...state,
      onboardingListData: action.payload.data.data,
      onboardingListDataCount: action.payload.data.count,
      isOnboardingListLoading: false,
    };
  }
  if (action.type === GET_ONBOARDING_LIST_ERROR) {
    return {
      ...state,
      isOnboardingListLoading: false,
    };
  }

  if (action.type === GET_DYNAMIC_ONBOARDING_LIST_BEGIN) {
  return {
    ...state,
    ...action.payload,
  };
}

if (action.type === GET_DYNAMIC_ONBOARDING_LIST_SUCCESS) {
  return {
    ...state,
    ...action.payload,
  };
}

if (action.type === GET_DYNAMIC_ONBOARDING_LIST_ERROR) {
  return {
    ...state,
    ...action.payload,
  };
}
// onboarding product filters
  if (action.type === GET_SEARCH_OPTION_BEGIN) {
    return {
      ...state,
      [`${action.payload.filterKey}Option`]: [],
      [`is${action.payload.filterKey}Loading`]: true,
    };
  }
  if (action.type === GET_SEARCH_OPTION_SUCCESS) {
    return {
      ...state,
      // [`${action.payload.filterKey}Option`]: action.payload.data?.map((e) => ({ value: e.id, label: e.value })) || [],
      [`${action.payload.filterKey}Option`]: action.payload.data?.map((e) => ({ value: e.value, label: e.name })) || [],
      [`is${action.payload.filterKey}Loading`]: false,
    };
  }
  if (action.type === GET_SEARCH_OPTION_ERROR) {
    return {
      ...state,
      [`${action.payload.filterKey}Option`]: [],
      [`is${action.payload.filterKey}Loading`]: false,
    };
  }
  if (action.type === GET_SEARCH_OPTION_CLEAR) {
    return {
      ...state,
      [`${action.payload.filterKey}Option`]: [],
      [`is${action.payload.filterKey}Loading`]: false,
    };
  }


  //onboarding countries filter
  if (action.type === GET_COUNTRY_FILTER_LIST_BEGIN) {
    return {
      ...state,
      countryFilterSuggestionsList: [],
      isOnboardingFilterLoading: true,
    };
  }
  if (action.type === GET_COUNTRY_FILTER_LIST_SUCCESS) {
    return {
      ...state,
      countryFilterSuggestionsList: action.payload.data,
      isOnboardingFilterLoading: false,
    };
  }
  if (action.type === GET_COUNTRY_FILTER_LIST_ERROR) {
    return {
      ...state,
      countryFilterSuggestionsList: [],
      isOnboardingFilterLoading: false,
    };
  }

  //onboarding ecomRo filter
  if (action.type === GET_ECOMRO_FILTER_LIST_BEGIN) {
    return {
      ...state,
      eComROFilterSuggestionsList: [],
      isOnboardingFilterLoading: true,
    };
  }
  if (action.type === GET_ECOMRO_FILTER_LIST_SUCCESS) {
    return {
      ...state,
      eComROFilterSuggestionsList: action.payload.data,
      isOnboardingFilterLoading: false,
    };
  }
  if (action.type === GET_ECOMRO_FILTER_LIST_ERROR) {
    return {
      ...state,
      eComROFilterSuggestionsList: [],
      isOnboardingFilterLoading: false,
    };
  }

  if (action.type === GET_ONBOARDING_STATUS_FILTER_LIST_BEGIN) {
    return {
      ...state,
      onboardingStatusFilterSuggestionsList: [],
      isOnboardingFilterLoading: true,
    };
  }
  if (action.type === GET_ONBOARDING_STATUS_FILTER_LIST_SUCCESS) {
    return {
      ...state,
      onboardingStatusFilterSuggestionsList: action.payload.data.data,
      isOnboardingFilterLoading: false,
    };
  }
  if (action.type === GET_ONBOARDING_STATUS_FILTER_LIST_ERROR) {
    return {
      ...state,
      onboardingStatusFilterSuggestionsList: [],
      isOnboardingFilterLoading: false,
    };
  }

  if (action.type === GET_COCKPIT_PARTNER_LIST_BEGIN) {
    return {
      ...state,
      cockpitPartnerDetailsLoading: true,
      cockpitPartnerDetailsPRODList: [],
      cockpitPartnerDetailsUATList: [],
      cockpitPartnerDetailsPRODListCount: 0,
      cockpitPartnerDetailsUATListCount: 0,
    };
  }

  if (action.type === GET_COCKPIT_PARTNER_LIST_SUCCESS) {
    return {
      ...state,
      cockpitPartnerDetailsLoading: false,
      cockpitPartnerDetailsPRODList:
        action.payload.data.onboardingPlatformDetails[0],
      cockpitPartnerDetailsUATList:
        action.payload.data.onboardingPlatformDetails[1],
      cockpitPartnerDetailsListCount: action.payload.data.count,
    };
  }

  if (action.type === GET_COCKPIT_PARTNER_LIST_ERROR) {
    return {
      ...state,
      cockpitPartnerDetailsLoading: false,
      cockpitPartnerDetailsPRODList: [],
      cockpitPartnerDetailsUATList: [],
      cockpitPartnerDetailsListCount: 0,
    };
  }

  if (action.type === GET_ONBOARDING_PRODUCTS_BEGIN) {
    return {
      ...state,
      isOnboardingProductsListLoading: true,
      onboardingProductsList: [],
    };
  }
  if (action.type === GET_ONBOARDING_PRODUCTS_SUCCESS) {
    return {
      ...state,
      isOnboardingProductsListLoading: false,
      onboardingProductsList: action.payload.data?.products,
    };
  }
  if (action.type === GET_ONBOARDING_PRODUCTS_ERROR) {
    return {
      ...state,
      isOnboardingProductsListLoading: false,
      onboardingProductsList: [],
    };
  }

  if (action.type === GET_ONBOARDING_PACKAGE_LIST_BEGIN) {
    return {
      ...state,
      isOnboardingProductsPackageListLoading: true,
      onboardingPackageList: [],
    };
  }
  if (action.type === GET_ONBOARDING_PACKAGE_LIST_SUCCESS) {
    return {
      ...state,
      isOnboardingProductsPackageListLoading: false,
      onboardingPackageList: action.payload.data,
    };
  }
  if (action.type === GET_ONBOARDING_PACKAGE_LIST_ERROR) {
    return {
      ...state,
      isOnboardingProductsPackageListLoading: false,
      onboardingPackageList: [],
    };
  }

  if (action.type === CREATE_NEW_ONBOARDING_REQUEST_BEGIN) {
    return {
      ...state,
      isNewOnboardingRequestLoading: true,
    };
  }
  if (action.type === CREATE_NEW_ONBOARDING_REQUEST_SUCCESS) {
    return {
      ...state,
      newOnboardingRequestId: action.payload.data.requestId,
      setColor: "green",
      isNewOnboardingRequestLoading: false,
    };
  }
  if (action.type === CREATE_NEW_ONBOARDING_REQUEST_ERROR) {
    return {
      ...state,
      isNewOnboardingRequestLoading: false,
      showAlert: true,
      alertMsg: action.payload.errorMsg,
      newOnboardingRequestId: null,
    };
  }

  if (action.type === GET_ONBOARDING_ID_DATA_BEGIN) {
    return {
      ...state,
      isOnboardingDataLoading: true,
      viewOnboardingData: [],
    };
  }
  if (action.type === GET_ONBOARDING_ID_DATA_SUCCESS) {
    return {
      ...state,
      isOnboardingDataLoading: false,
      viewOnboardingData: action.payload.data,
    };
  }
  if (action.type === GET_ONBOARDING_ID_DATA_ERROR) {
    return {
      ...state,
      isOnboardingDataLoading: false,
      viewOnboardingData: [],
    };
  }

  if (action.type === GET_APCODE_PRD_DATA_BEGIN) {
    return {
      ...state,
      apCodeDetailsPRDLoading: true,
      applicativeCodeDetailsPRD: [],
    };
  }
  if (action.type === GET_APCODE_PRD_DATA_SUCCESS) {
    return {
      ...state,
      apCodeDetailsPRDLoading: false,
      applicativeCodeDetailsPRD: action.payload.data[0],
    };
  }
  if (action.type === GET_APCODE_PRD_DATA_ERROR) {
    return {
      ...state,
      apCodeDetailsPRDLoading: false,
      applicativeCodeDetailsPRD: [],
    };
  }

  if (action.type === GET_APCODE_UAT_DATA_BEGIN) {
    return {
      ...state,
      applicativeCodeDetailsUAT: [],
      apCodeDetailsUATLoading: true,
    };
  }
  if (action.type === GET_APCODE_UAT_DATA_SUCCESS) {
    return {
      ...state,
      applicativeCodeDetailsUAT: action.payload.data[0],
      apCodeDetailsUATLoading: false,
    };
  }
  if (action.type === GET_APCODE_UAT_DATA_ERROR) {
    return {
      ...state,
      applicativeCodeDetailsUAT: [],
      apCodeDetailsUATLoading: false,
    };
  }

  if (action.type === GET_COCKPITCLIENT_PRD_DATA_BEGIN) {
    return {
      ...state,
      cockpitClientDetailsPRD: [],
      cockpitDetailsPRDLoading: true,
    };
  }
  if (action.type === GET_COCKPITCLIENT_PRD_DATA_SUCCESS) {
    return {
      ...state,
      cockpitClientDetailsPRD: action.payload.data[0],
      cockpitDetailsPRDLoading: false,
    };
  }
  if (action.type === GET_COCKPITCLIENT_PRD_DATA_ERROR) {
    return {
      ...state,
      cockpitClientDetailsPRD: [],
      showApCodeAlert: true,
      alertMsg: action?.payload?.errorMsg,
      setColor: "red",
      cockpitDetailsPRDLoading: false,
    };
  }

  if (action.type === GET_COCKPITCLIENT_UAT_DATA_BEGIN) {
    return {
      ...state,
      cockpitDetailsUATLoading: true,
      cockpitClientDetailsUAT: [],
    };
  }
  if (action.type === GET_COCKPITCLIENT_UAT_DATA_SUCCESS) {
    return {
      ...state,
      cockpitDetailsUATLoading: false,
      cockpitClientDetailsUAT: action.payload.data[0],
    };
  }
  if (action.type === GET_COCKPITCLIENT_UAT_DATA_ERROR) {
    return {
      ...state,
      cockpitDetailsUATLoading: false,
      cockpitClientDetailsUAT: [],
      showApCodeAlert: true,
      alertMsg: action?.payload?.errorMsg,
      setColor: "red",
    };
  }

  if (action.type === CREATE_APCODE_BEGIN) {
    return {
      ...state,
      isCreateApCodeLoading: true,
    };
  }
  if (action.type === CREATE_APCODE_SUCCESS) {
    return {
      ...state,
      isCreateApCodeLoading: false,
      showApCodeAlert: true,
      alertMsg: [action.payload.successMsg],
    };
  }
  if (action.type === CREATE_APCODE_ERROR) {
    return {
      ...state,
      isCreateApCodeLoading: false,
      showApCodeAlert: true,
      alertMsg: action.payload.errorMsg,
      setColor: "red",
    };
  }

  if (action.type === CREATE_EXISTING_APCODE_BEGIN) {
    return {
      ...state,
      isExistingApCodeLoading: true,
    };
  }
  if (action.type === CREATE_EXISTING_APCODE_SUCCESS) {
    return {
      ...state,
      isExistingApCodeLoading: false,
      showApCodeAlert: true,
      alertMsg: [action.payload.successMsg],
    };
  }
  if (action.type === CREATE_EXISTING_APCODE_ERROR) {
    return {
      ...state,
      isExistingApCodeLoading: false,
      showApCodeAlert: true,
      alertMsg: action.payload.errorMsg,
      setColor: "red",
    };
  }

  if (action.type === CREATE_COCKPIT_CLIENT_BEGIN) {
    return {
      ...state,
      isCockpitClientLoading: true,
    };
  }

  if (action.type === CREATE_COCKPIT_CLIENT_SUCCESS) {
    return {
      ...state,
      isCockpitClientLoading: false,
      showApCodeAlert: true,
      alertMsg: [action.payload.successMsg],
      setColor: "green",
    };
  }

  if (action.type === CREATE_COCKPIT_CLIENT_ERROR) {
    return {
      ...state,
      isCockpitClientLoading: false,
      showApCodeAlert: true,
      alertMsg: action.payload.errorMsg,
      setColor: "red",
    };
  }

  if (action.type === HANDLE_ALERT) {
    return {
      ...state,
      showAlert: false,
      alertMsg: [],
      setColor: "",
      showApCodeAlert: false,
      showOnboardCommentAlert: false,
      isProductControlColor: "",

      newOnboardingRequestId: false,
      isOnboardPartnerGroupingsetColor: "",
      // laraPartnerData: [],
    };
  }

  if (action.type === CREATE_EXISTING_COCKPIT_CLIENT_BEGIN) {
    return {
      ...state,
      isExistingCockpitClientLoading: true,
    };
  }

  if (action.type === CREATE_EXISTING_COCKPIT_CLIENT_SUCCESS) {
    return {
      ...state,
      isExistingCockpitClientLoading: false,
      showApCodeAlert: true,
      alertMsg: [action.payload.successMsg],
      setColor: "green",
    };
  }

  if (action.type === CREATE_EXISTING_COCKPIT_CLIENT_ERROR) {
    return {
      ...state,
      isExistingCockpitClientLoading: false,
      showApCodeAlert: true,
      alertMsg: action.payload.errorMsg,
      setColor: "red",
    };
  }

  if (action.type === UPDATE_COCKPIT_REQUEST_BEGIN) {
    return {
      ...state,
      isUpdateCockpitClientLoading: true,
    };
  }
  if (action.type === UPDATE_COCKPIT_REQUEST_SUCCESS) {
    return {
      ...state,
      isUpdateCockpitClientLoading: false,
    };
  }
  if (action.type === UPDATE_COCKPIT_REQUEST_ERROR) {
    return {
      ...state,
      isUpdateCockpitClientLoading: false,
    };
  }

  if (action.type === GET_REQUESTED_PRODUCTS_DATA_BEGIN) {
    return {
      ...state,
      isRequestedProductsLoading: true,
      onboardingProductsList: [],
      loadingMessageSetupRows: [],
      loadingScopeSetupRows: [],
    };
  }

  if (action.type === GET_REQUESTED_PRODUCTS_DATA_SUCCESS) {
    const requestId = Number(action.payload?.id) || 0;
    const matchedProduct =
      action.payload?.data?.filter(
        (product) => product.requestId === requestId
      ) || [];
    return {
      ...state,
      // onboardingProductsList: action.payload.data,
      onboardingProductsList: matchedProduct,
      isRequestedProductsLoading: false,
    };
  }

  if (action.type === GET_REQUESTED_PRODUCTS_DATA_ERROR) {
    return {
      ...state,
      onboardingProductsList: [],
      isRequestedProductsLoading: false,
      showApCodeAlert: true,
      alertMsg: action.payload.errorMsg,
      setColor: "red",
    };
  }

  if (action.type === GET_ONBOARD_MESSAGESETUP_BEGIN) {
    return {
      ...state,
      loadingMessageSetupRows: {
        ...state.loadingMessageSetupRows,
        [action.payload.messageRowId]: true, // Mark the row as loading
      },
    };
  }
  // if(action.type === GET_ONBOARD_MESSAGESETUP_SUCCESS){
  //   console.log("action.payload",action.payload)
  //   return{
  //     ...state,
  //     showApCodeAlert: true,
  //     alertMsg: action?.payload?.data?.[0],
  //     setColor: "green",
  //     viewOnboardingData: {
  //     ...state.viewOnboardingData,
  //       requestInformation: {
  //         ...state.viewOnboardingData?.requestInformation,
  //         status: "In-progress",
  //       },
  //     },
  //     loadingMessageSetupRows: {
  //       ...state.loadingMessageSetupRows,
  //       [action.payload.messageRowId]: "Done", // Reset loading after finalization
  //     },
  //     onboardingProductsList:{
  //       ...state.onboardingProductsList,

  //     }
  //   }
  // }
  if (action.type === GET_ONBOARD_MESSAGESETUP_SUCCESS) {
    const { data, env, messageRowId, parsedDate } = action.payload;

    return {
      ...state,
      showApCodeAlert: true,
      alertMsg: action?.payload?.data?.[0],
      setColor: "green",
      viewOnboardingData: {
        ...state.viewOnboardingData,
        requestInformation: {
          ...state.viewOnboardingData?.requestInformation,
          status: "In-progress",
        },
      },
      loadingMessageSetupRows: {
        ...state.loadingMessageSetupRows,
        [messageRowId]: "Done", // Reset loading after finalization
      },
      onboardingProductsList: state.onboardingProductsList.map((item) => {
        if (item.id === messageRowId) {
          // Determine keys and status based on the environment
          const isProdEnv = env === "PRD";
          const status = isProdEnv
            ? "Prod Setup In Progress"
            : "UAT setup In progress";
          const keyToUpdate = isProdEnv
            ? "prdMessageSetupAt"
            : "uatMessageSetupAt";

          return {
            ...item,
            status, // Update status
            [keyToUpdate]: parsedDate, // Update the respective setup date
          };
        }
        return item;
      }),
    };
  }

  if (action.type === GET_ONBOARD_MESSAGESETUP_ERROR) {
    return {
      ...state,
      loadingMessageSetupRows: {
        ...state.loadingMessageSetupRows,
        [action.payload.messageRowId]: false, // Reset loading on error
      },
      showApCodeAlert: true,
      alertMsg: action.payload.errorMessage[0],
      setColor: "red",
    };
  }
  // if(action.type === GET_ONBOARD_MESSAGESETUP_FINAL){
  //   return{
  //     ...state,
  //     loadingMessageSetupRows: {
  //         ...state.loadingMessageSetupRows,
  //         [action.payload.messageRowId]: false, // Reset loading after finalization
  //       },
  //   }
  // }
  if (action.type === CREATE_ONBOARD_PARTNER_GROUPING_BEGIN) {
    return {
      ...state,
      loadingGroupSetupRows: {
        ...state.loadingGroupSetupRows,
        [action.payload.groupRowId]: true,
      },
      isOnboardPartnerGrouping: true,
    };
  }
  if (action.type === CREATE_ONBOARD_PARTNER_GROUPING_SUCCESS) {
    const { updatedAt, status, message } = action.payload.data;
    const { successMsg, parsedDate, productId, env } = action.payload;

    const groupRequestedAtKey =
      env === "PRD" ? "prdPartnerGroupingAt" : "uatPartnerGroupingAt";

    const updatedProductsList = state.onboardingProductsList.map((product) => {
      if (product.productId === productId) {
        return {
          ...product,
          [groupRequestedAtKey]: parsedDate,
        };
      }
      return product;
    });
    return {
      ...state,
      loadingGroupSetupRows: {
        ...state.loadingGroupSetupRows,
        [action.payload.groupRowId]: "Done",
      },
      // isOnboardPartnerGroupingsetColor: action.payload.setColor,
      // showAlert: true,
      // alertMsg: [successMsg],
      isOnboardPartnerGrouping: true,
      laraPartnerData: [],
      onboardingProductsList: updatedProductsList?.map((product) =>
        product.productId === productId ? { ...product, status } : product
      ),
    };
  }
  if (action.type === CREATE_ONBOARD_PARTNER_GROUPING_ERROR) {
    return {
      ...state,
      isOnboardPartnerGrouping: true,
      loadingGroupSetupRows: {
        ...state.loadingGroupSetupRows,
        [action.payload.groupRowId]: false,
      },
      // isOnboardPartnerGroupingsetColor: "red",
      // showAlert: true,
      // alertMsg: action.payload.errorMessage[0],
    };
  }
  if (action.type === CREATE_ONBOARD_PARTNER_GROUPING_FINAL) {
    return {
      ...state,
      isOnboardPartnerGrouping: false,
      laraPartnerData: [],
    };
  }

  if (action.type === GROUPING_PRODUCTS_EXISTING_LIST_BEGIN) {
    return {
      ...state,
      isProductMessageLoading: true,
      onboardProductMessageList: [],
    };
  }
  if (action.type === GROUPING_PRODUCTS_EXISTING_LIST_SUCCESS) {
    return {
      ...state,
      onboardProductMessageList: action.payload?.data?.data,
      isProductMessageLoading: false,
    };
  }
  if (action.type === GROUPING_PRODUCTS_EXISTING_LIST_ERROR) {
    return {
      ...state,
      isProductMessageLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
    };
  }

  if (action.type === ONBOARD_PARTNER_SCOPE_BEGIN) {
    const { data, env, scopeRowId } = action.payload;
    return {
      ...state,
      isOnboardParterScopeLoading: true,
      loadingScopeSetupRows: {
        ...state.loadingScopeSetupRows,
        [action.payload.scopeRowId]: true, // Mark the row as loading
      },
    };
  }
  //  if(action.type === ONBOARD_PARTNER_SCOPE_SUCCESS){
  //   const { data, env, scopeRowId,body,parsedDate,updatedProductsList} = action.payload;
  //   console.log("scope setup data",data,env,body);

  //   return{
  //     ...state,
  //     isOnboardParterScopeLoading: false,
  //     onboardingProductsList:updatedProductsList,
  //     loadingScopeSetupRows: {
  //     ...state.loadingScopeSetupRows,
  //     [scopeRowId]: "Done", // Reset loading after finalization
  //   },
  //   //   onboardingProductsList: state.onboardingProductsList.map((item) => {
  //   //   // Find matching product
  //   //   if (item.requestId === body.requestId && item.productId === body.productId) {
  //   //     return {
  //   //       ...item,
  //   //       // Update the appropriate scope request date
  //   //       ...(env === 'PRD' ? { prdscopeRequestAt: parsedDate} : { uatscopeRequestAt: parsedDate }),
  //   //     };
  //   //   }
  //   //   return item;
  //   // }),
  //   }
  //  }

  if (action.type === ONBOARD_PARTNER_SCOPE_SUCCESS) {
    const { data, env, scopeRowId, body, parsedDate, updatedProductsList } =
      action.payload;

    const scopeCompletedAtKey =
      env === "PRD" ? "prdscopeCompletedAt" : "uatscopeCompletedAt";
    const status =
      env === "PRD" ? "Prod Setup In Progress" : "Uat Setup In Progress";
    const isScopeComplete = updatedProductsList.find(
      (p) => p.productId === body.productId
    )?.[scopeCompletedAtKey];

    return {
      ...state,
      isOnboardParterScopeLoading: false,
      loadingScopeSetupRows: {
        ...state.loadingScopeSetupRows,
        [scopeRowId]: isScopeComplete ? "Done" : false, // Keep hourglass if incomplete
      },
      onboardingProductsList: updatedProductsList.map((product) =>
        product.productId === body.productId ? { ...product, status } : product
      ),
    };
  }

  if (action.type === ONBOARD_PARTNER_SCOPE_ERROR) {
    return {
      ...state,
      isOnboardParterScopeLoading: false,
      loadingScopeSetupRows: {
        ...state.loadingScopeSetupRows,
        [action.payload.scopeRowId]: false, // Reset loading on error
      },
      showApCodeAlert: true,
      alertMsg: action.payload.errorMessage[0],
      setColor: "red",
    };
  }

  //  comments
  if (action.type === ADD_ONBOARDING_COMMENTS_BEGIN) {
    return {
      ...state,
      onboardCommentList: [],
      isOnboardCommentLoading: true,
    };
  }
  if (action.type === ADD_ONBOARDING_COMMENTS_SUCCESS) {
    return {
      ...state,
      isOnboardCommentLoading: false,
      showOnboardCommentAlert: true,
      showAlert: true,
      alertMsg: ["Comment added successfully"],
    };
  }
  if (action.type === ADD_ONBOARDING_COMMENTS_ERROR) {
    return {
      ...state,
      isOnboardCommentLoading: false,
    };
  }

  if (action.type === GET_ONBOARDING_COMMENTS_BEGIN) {
    return {
      ...state,
      isOnboardCommentLoading: true,
      onboardCommentList: [],
    };
  }
  if (action.type === GET_ONBOARDING_COMMENTS_SUCCESS) {
    return {
      ...state,
      isOnboardCommentLoading: false,
      onboardCommentList: action.payload.comments.data,
    };
  }
  if (action.type === GET_ONBOARDING_COMMENTS_ERROR) {
    return {
      ...state,
      isOnboardCommentLoading: true,
      onboardCommentList: [],
    };
  }

  if (action.type === EDIT_ONBOARDING_COMMENTS_BEGIN) {
    return {
      ...state,
      isOnboardCommentLoading: true,
      onboardCommentList: [],
    };
  }
  if (action.type === EDIT_ONBOARDING_COMMENTS_SUCCESS) {
    return {
      ...state,
      isOnboardCommentLoading: false,
      showOnboardCommentAlert: true,
      showAlert: true,
      alertMsg: ["Comment updated successfully"],
    };
  }
  if (action.type === EDIT_ONBOARDING_COMMENTS_ERROR) {
    return {
      ...state,
      isOnboardCommentLoading: false,
    };
  }

  if (action.type === GET_EXISTING_PARTNER_SEARCH_BEGIN) {
    return {
      ...state,
      isAddPartnerLoading: true,
      laraPartnerData: [],
    };
  }
  if (action.type === GET_EXISTING_PARTNER_SEARCH_SUCCESS) {
    return {
      ...state,
      isAddPartnerLoading: false,
      laraPartnerData: action.payload?.platformFilter?.data,
      laraPartnerIsNext: action.payload?.platformFilter?.next,
    };
  }
  if (action.type === GET_EXISTING_PARTNER_SEARCH_ERROR) {
    return {
      ...state,
      isAddPartnerLoading: false,
    };
  }

  if (action.type === GET_PRODUCT_GROUP_OPTION_BEGIN) {
    return {
      ...state,
      productGroupOptionList: [],
    };
  }

  if (action.type === GET_PRODUCT_GROUP_OPTION_SUCCESS) {
    return {
      ...state,
      productGroupOptionList: action.payload.productGroupOption.data,
    };
  }

  if (action.type === GET_PRODUCT_GROUP_OPTION_ERROR) {
    return {
      ...state,
      productGroupOptionList: [],
    };
  }

  if (action.type === DELETE_EXISTING_GROUPED_PARTNERS_BEGIN) {
    return {
      ...state,
      isDeleteOnboardExistingGrouping: true,
    };
  }
  if (action.type === DELETE_EXISTING_GROUPED_PARTNERS_SUCCESS) {
    return {
      ...state,
      isDeleteOnboardExistingGrouping: false,
      showAlert: true,
      isPlatformGroupLoading: false,
      alertMsg: "Grouped partner deleted successfully",
      setColor: "green",
    };
  }
  if (action.type === DELETE_EXISTING_GROUPED_PARTNERS_ERROR) {
    return {
      ...state,
      isProductMessageLoading: false,
      isDeleteOnboardExistingGrouping: false,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
    };
  }

  if (action.type === SKIP_GROUPING_BEGIN) {
    return {
      ...state,
      isPlatformMessageLoading: true,
    };
  }

  if (action.type === SKIP_GROUPING_SUCCESS) {
    return {
      ...state,
      isPlatformMessageLoading: false,
      showAlert: true,
      setColor: "green",
      alertMsg: [action.payload.successMsg],
      // isCompleted: false,
      viewOnboardingData: {
        ...state.viewOnboardingData,
        requestInformation: {
          ...state.viewOnboardingData?.requestInformation,
          status: "in-progress",
          statusId: "10",
        },
      },
    };
  }

  if (action.type === SKIP_GROUPING_ERROR) {
    return {
      ...state,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
      setCustomerLoader: false,
      isPlatformMessageLoading: false,
    };
  }

  if (action.type === GET_REQUEST_REASON_OPTIONS_BEGIN) {
    return {
      ...state,
      loadBlockCancelLoading: true,
      loadBlockCancelOptions: [],
    };
  }
  if (action.type === GET_REQUEST_REASON_OPTIONS_SUCCESS) {
    return {
      ...state,
      loadBlockCancelOptions: action.payload.optionListData,
      loadBlockCancelLoading: false,
    };
  }
  if (action.type === GET_REQUEST_REASON_OPTIONS_ERROR) {
    return {
      ...state,
      loadBlockCancelOptions: [],
      loadBlockCancelLoading: false,
      alertMsg: ["unable to fetch options"],
    };
  }

  if (action.type === GET_ONBOARD_AUDIT_LOGS_BEGIN) {
    return {
      ...state,
      isLogLoading: true,
      onboardingAuditLogsList: [],
    };
  }
  if (action.type === GET_ONBOARD_AUDIT_LOGS_SUCCESS) {
    return {
      ...state,
      onboardingAuditLogsList: action.payload?.auditData || [],
      isLogLoading: false,
    };
  }
  if (action.type === GET_ONBOARD_AUDIT_LOGS_ERROR) {
    return {
      ...state,
      isLogLoading: false,
      onboardingAuditLogsList: [],
    };
  }

  if (action.type === GET_ONBOARD_EMAIL_LOGS_BEGIN) {
    return {
      ...state,
      isLogLoading: true,
      onboardingEmailLogsList: [],
    };
  }
  if (action.type === GET_ONBOARD_EMAIL_LOGS_SUCCESS) {
    return {
      ...state,
      isLogLoading: false,
      onboardingEmailLogsList: action.payload.emailData,
    };
  }
  if (action.type === GET_ONBOARD_EMAIL_LOGS_ERROR) {
    return {
      ...state,
      isLogLoading: false,
      onboardingEmailLogsList: [],
    };
  }

  if (action.type === ONBOARD_PRODUCTS_BLOCK_BEGIN) {
    return {
      ...state,
      isProductBlockLoading: true,
    };
  }
  if (action.type === ONBOARD_PRODUCTS_BLOCK_SUCCESS) {
    return {
      ...state,
      isProductBlockLoading: false,
      // alertMsg: action.payload.successMsg,
      // showAlert: true,
      // isProductControlColor: "green",
    };
  }
  if (action.type === ONBOARD_PRODUCTS_BLOCK_ERROR) {
    return {
      ...state,
      isProductBlockLoading: false,
      // alertMsg: action.payload.errorMsg[0],
      // showAlert: true,
      // isProductControlColor: "red",
    };
  }

  if (action.type === ONBOARD_PRODUCTS_UNBLOCK_BEGIN) {
    return {
      ...state,
      isProductUnBlockLoading: true,
    };
  }
  if (action.type === ONBOARD_PRODUCTS_UNBLOCK_SUCCESS) {
    return {
      ...state,
      alertMsg: action.payload.successMsg,
      showAlert: true,
      isProductControlColor: "green",
      isProductUnBlockLoading: false,
    };
  }
  if (action.type === ONBOARD_PRODUCTS_UNBLOCK_ERROR) {
    return {
      ...state,
      alertMsg: action.payload.errorMsg[0],
      showAlert: true,
      isProductControlColor: "red",
      isProductUnBlockLoading: false,
    };
  }

  if (action.type === ONBOARD_PRODUCTS_CANCEL_BEGIN) {
    return {
      ...state,
      isProductCancelLoading: true,
    };
  }
  if (action.type === ONBOARD_PRODUCTS_CANCEL_SUCCESS) {
    return {
      ...state,
      isProductCancelLoading: false,
      // alertMsg: "Onboard Product Cancelled",
      // showAlert: true,
      // isProductControlColor: "green",
    };
  }
  if (action.type === ONBOARD_PRODUCTS_CANCEL_ERROR) {
    return {
      ...state,
      isProductCancelLoading: false,
      // alertMsg: action.payload.errorMsg[0],
      // showAlert: true,
      // isProductControlColor: "red",
    };
  }

  if (action.type === PRODUCTS_UAT_COMPLETE_BEGIN) {
    return {
      ...state,
      loadingUatRows: {
        ...state.loadingUatRows,
        [action.payload.uatRowId]: true, // Reset loading on error
      },
    };
  }
  if (action.type === PRODUCTS_UAT_COMPLETE_SUCCESS) {
    return {
      ...state,
      loadingUatRows: {
        ...state.loadingUatRows,
        [action.payload.uatRowId]: "Done", // Reset loading on error
      },
      showApCodeAlert: true,
      alertMsg: ["UAT Completed Successfully"],
      setColor: "green",
    };
  }
  if (action.type === PRODUCTS_UAT_COMPLETE_ERROR) {
    return {
      ...state,
      loadingUatRows: {
        ...state.loadingUatRows,
        [action.payload.uatRowId]: false, // Reset loading on error
      },
      showApCodeAlert: true,
      alertMsg: action.payload.errorMessage,
      setColor: "red",
    };
  }

  if (action.type === GET_ONBOARD_REPORTS_BEGIN) {
    return {
      ...state,
    };
  }
  if (action.type === GET_ONBOARD_REPORTS_SUCCESS) {
    return {
      ...state,
    };
  }
  if (action.type === GET_ONBOARD_REPORTS_ERROR) {
    return {
      ...state,
    };
  }

  if (action.type === UPDATE_ONBOARDING_REQUEST_BEGIN) {
    return {
      ...state,
      isUpdateOnboardingRequestLoading: true,
    };
  }
  if (action.type === UPDATE_ONBOARDING_REQUEST_SUCCESS) {
    return {
      ...state,
      isUpdateOnboardingRequestLoading: false,
      showAlert: true,
      alertMsg: ["Onboarding Request Updated Successfully"],
      setColor: "green",
    };
  }
  if (action.type === UPDATE_ONBOARDING_REQUEST_ERROR) {
    return {
      ...state,
      isUpdateOnboardingRequestLoading: false,
      alertMsg: action.payload.errorMsg[0],
      showAlert: true,
      setColor: "red",
    };
  }

  if (action.type === GET_REFRESH_PRODUCTS_SCOPE_BEGIN) {
    return {
      ...state,
      isRefreshScopeLoading: true,
      loadingScopeSetupRows: {
        ...state.loadingScopeSetupRows,
        [action.payload.scopeRowId]: true, // Mark the row as loading
      },
    };
  }
  if (action.type === GET_REFRESH_PRODUCTS_SCOPE_SUCCESS) {
    return {
      ...state,
      isRefreshScopeLoading: false,
      successMsg: ["Product scope updated successfully!"],
      showAlert: true,
      setColor: "green",
      loadingScopeSetupRows: {
        ...state.loadingScopeSetupRows,
        [action.payload.scopeRowId]: action.payload.scopeCompleted
          ? "Done"
          : false, // Mark the row as loading
      },
      // onboardingProductsList: action?.payload?.updatedProductsList,
    };
  }
  if (action.type === GET_REFRESH_PRODUCTS_SCOPE_ERROR) {
    return {
      ...state,
      isRefreshScopeLoading: false,
      loadingScopeSetupRows: {
        ...state.loadingScopeSetupRows,
        [action.payload.scopeRowId]: false, // Mark the row as loading
      },
    };
  }

  if (action.type === SKIP_NOTIFY_ONBOARD_PRODUCTS_BEGIN) {
    return {
      ...state,
      isSkipNotifyLoading: true,
    };
  }
  if (action.type === SKIP_NOTIFY_ONBOARD_PRODUCTS_SUCCESS) {
    return {
      ...state,
      isSkipNotifyLoading: false,
      // alertMsg: ["Onboard Product Notification Skipped"],
      // showAlert: true,
      // setColor: "green",
      onboardingProductsList: action?.payload?.updatedProductsList,
    };
  }
  if (action.type === SKIP_NOTIFY_ONBOARD_PRODUCTS_ERROR) {
    return {
      ...state,
      isSkipNotifyLoading: false,
      alertMsg: action.payload.errorMsg,
      showAlert: true,
      setColor: "red",
    };
  }

  if (action.type === GET_ONBOARD_NOTIFICATION_TEMPLATE_BEGIN) {
    return {
      ...state,
      isTemplateLoading: true,
      loadEmailTemplate: "",
    };
  }
  if (action.type === GET_ONBOARD_NOTIFICATION_TEMPLATE_SUCCESS) {
    return {
      ...state,
      isTemplateLoading: false,
      loadEmailTemplate: action.payload.data,
      isNotificationTemplateProductsLoading: false,
    };
  }
  if (action.type === GET_ONBOARD_NOTIFICATION_TEMPLATE_ERROR) {
    return {
      ...state,
      isTemplateLoading: false,
      loadEmailTemplate: "",
      showAlert: true,
      setColor: "red",
    };
  }

  if (action.type === GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_BEGIN) {
    return {
      ...state,
      isNotificationTemplateProductsLoading: true,
      onboardNotificationTemplateProductsList: [],
    };
  }
  if (action.type === GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_SUCCESS) {
    return {
      ...state,
      onboardNotificationTemplateProductsList: action.payload.data,
      // isNotificationTemplateProductsLoading: false,
    };
  }
  if (action.type === GET_ONBOARD_NOTIFICATION_TEMPLATE_PRODUCTS_ERROR) {
    return {
      ...state,
      onboardNotificationTemplateProductsList: [],
      isNotificationTemplateProductsLoading: false,
      showAlert: true,
    };
  }

  if (action.type === UPLOAD_ATTACHMENT_BEGIN) {
    return {
      ...state,
      isAttachmentProgressLoading: true,
    };
  }
  if (action.type === UPLOAD_ATTACHMENT_PROGRESS) {
    return {
      ...state,
      // progress: action.payload.progress
      isAttachmentProgressLoading: true,
      progress: { ...state.progress, started: true, pc: action.payload.pc },
    };
  }

  if (action.type === UPLOAD_ATTACHMENT_SUCCESS) {
    return {
      ...state,
      isAttachmentProgressLoading: false,
      attachmentedFileCollectionData: [...action.payload.data],
      progress: { ...state.progress, started: false, pc: 100 },
    };
  }

  if (action.type === UPLOAD_ATTACHMENT_ERROR) {
    return {
      ...state,
      isAttachmentProgressLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: [action.payload.errorMsg],
      progress: { ...state.progress, started: false, pc: 0 },
    };
  }

  if (action.type === REDUCE_ELEMENT) {
    const updatedFileCollection =
      action.payload.attachmentedFileCollectionData.filter(
        (_, index) => index !== action.payload.arrayData
      );
    return {
      ...state,
      attachmentedFileCollectionData: updatedFileCollection,
    };
  }

  if (action.type === CLEAR_VALUES) {
    return {
      ...state,
      [action.payload.target]: [],
    };
  }

  if (action.type === SEND_NOTIFY_DRAFT_BEGIN) {
    return {
      ...state,
      isSendNotifyLoading: true,
      isInProgress: false,
    };
  }
  if (action.type === SEND_NOTIFY_DRAFT) {
    const data = action.payload.data;
    return {
      ...state,
      showAlert: true,
      setColor: "green",
      emailNotifyQuery: {},
      emailNotifyQueryOption: { To: [], Cc: [], Bcc: [] },
      viewOnboardingData: {
        ...state.viewOnboardingData,
        isAllProductsCompleted: data?.allproductscompleted,
        requestInformation: {
          ...state.viewOnboardingData?.requestInformation,
          status: data?.onboardingStatus,
          statusId: data?.onboardingStatusId,
        },
      },
      isSendNotifyLoading: false,
    };
  }
  if (action.type === SEND_NOTIFY_DRAFT_ERROR) {
    return {
      ...state,
      isSendNotifyLoading: false,
      showAlert: true,
      setColor: "red",
      alertMsg: action.payload.errorMsg,
    };
  }

  if (action.type === HANDLE_VALUE_CHANGE) {
    const key = Object.keys(action.payload)[0];
    const isValueExist = action.payload[key]?.value !== undefined;
    const value = isValueExist ? action.payload[key]?.value : null;
    const label = action.payload[key]?.label;

    // return{
    //   ...state,
    //   emailNotifyQuery:{
    //     ...state.emailNotifyQuery,
    //     [key]:[...(Array.isArray(state.emailNotifyQuery[key])? state.emailNotifyQuery[key]: []),value]
    //   },
    //   emailNotifyQueryOption:{
    //     ...state.emailNotifyQueryOption,
    //     [key]:[
    //       ...(Array.isArray(state.emailNotifyQueryOption[key]) ? state.emailNotifyQueryOption[key] : []),
    //       { label, value }
    //     ]
    //   }
    // }
    // Check if the value already exists in emailNotifyQuery
    const existingEmails = Array.isArray(state.emailNotifyQuery[key])
      ? state.emailNotifyQuery[key]
      : [];

    if (!existingEmails.includes(value)) {
      return {
        ...state,
        // Update emailNotifyQuery with the new value if it's not a duplicate
        emailNotifyQuery: {
          ...state.emailNotifyQuery,
          [key]: [...existingEmails, value],
        },
        // Update emailNotifyQueryOption with the new object if it's not a duplicate
        emailNotifyQueryOption: {
          ...state.emailNotifyQueryOption,
          [key]: [
            ...(Array.isArray(state.emailNotifyQueryOption[key])
              ? state.emailNotifyQueryOption[key]
              : []),
            { label, value },
          ],
        },
      };
    } else {
      // If the value already exists, return the unchanged state
      return state;
    }
  }

  if (action.type === HANDLE_VALUE_CHANGE_REMOVE) {

    const key = Object.keys(action.payload)[0];
    const removedValue = action.payload[key];

    return {
      ...state,
      // Remove the value from emailNotifyQuery
      emailNotifyQuery: {
        ...state.emailNotifyQuery,
        [key]: Array.isArray(state.emailNotifyQuery[key])
          ? state.emailNotifyQuery[key].filter(
              (item) => item !== removedValue?.value
            )
          : [],
      },
      // Remove the corresponding object from emailNotifyQueryOption
      emailNotifyQueryOption: {
        ...state.emailNotifyQueryOption,
        [key]: Array.isArray(state.emailNotifyQueryOption[key])
          ? state.emailNotifyQueryOption[key].filter(
              (item) => item !== removedValue
            )
          : [],
      },
    };
  }

  if (action.type === HANDLE_VALUE_CHANGE_CLEAR) {
    const key = Object.keys(action.payload)[0];

    return {
      ...state,
      emailNotifyQuery: {
        ...state.emailNotifyQuery,
        [key]: [],
      },
      emailNotifyQueryOption: { ...state.emailNotifyQueryOption, [key]: [] },
    };
  }

  if (action.type === GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_BEGIN) {
    return {
      ...state,
      isAcknowledgeTemplateLoading: true,
      loadAcknowledgeEmailTemplate: "",
    };
  }
  if (action.type === GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_SUCCESS) {
    return {
      ...state,
      loadAcknowledgeEmailTemplate: action.payload.data,
      isAcknowledgeTemplateLoading: false,
      // isNotificationTemplateProductsLoading: false,
    };
  }
  if (action.type === GET_ONBOARD_ACKNOWELEDGEMENT_TEMPLATE_ERROR) {
    return {
      ...state,
      loadAcknowledgeEmailTemplate: "",
      isAcknowledgeTemplateLoading: false,
      // showAlert: true,
      // setColor: "red",
    };
  }

  if (action.type === SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_BEGIN) {
    return {
      ...state,
      isSkipNotifyLoading: true,
    };
  }
  if (action.type === SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_SUCCESS) {
    return {
      ...state,
      emailNotifyQuery: {},
      emailNotifyQueryOption: { To: [], Cc: [], Bcc: [] },
      isSkipNotifyLoading: false,
    };
  }
  if (action.type === SKIP_ACKNOWLEDGE_NOTIFY_ONBOARD_ERROR) {
    return {
      ...state,
      isSkipNotifyLoading: false,
    };
  }

  if (action.type === SEND_ACKNOWLEDGE_NOTIFY_DRAFT_BEGIN) {
    return {
      ...state,
      isSendNotifyLoading: true,
    };
  }
  if (action.type === SEND_ACKNOWLEDGE_NOTIFY_DRAFT_SUCCESS) {
    return {
      ...state,
      isSendNotifyLoading: false,
      emailNotifyQuery: {},
      emailNotifyQueryOption: { To: [], Cc: [], Bcc: [] },
    };
  }
  if (action.type === SEND_ACKNOWLEDGE_NOTIFY_DRAFT_ERROR) {
    return {
      ...state,
      isSendNotifyLoading: false,
    };
  }

if (action.type === HANDLE_DYNAMIC_FILTER_CHANGE) {
  const { key, name, value } = action.payload;
  // console.log("HANDLE_DYNAMIC_FILTER_CHANGE →", key, name, value);

  return {
    ...state,
    [key]: {
      ...(state[key] || {}),
      // join all values into a single comma-separated string
      [name]: Array.isArray(value)
        ? value.map((v) => v.value ?? v).join(",")
        : value?.value ?? value,
    },
  };
}

if (action.type === HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR) {
  const { key, name } = action.payload;
  // console.log("HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR →", key, name);

  const updatedQuery = { ...(state[key] || {}) };
  delete updatedQuery[name];

  return {
    ...state,
    [key]: updatedQuery,
  };
}

if (action.type === HANDLE_DYNAMIC_INPUT_CHANGE) {
  const { key, name, value } = action.payload;
  // console.log("HANDLE_DYNAMIC_INPUT_CHANGE →", key, name, value);

  return {
    ...state,
    [key]: {
      ...(state[key] || {}),
      [name]: value,
    },
  };
}

if(action.type === DELETE_ONBOARDING_PRODUCT_SETUP_BEGIN){
  return{
    ...state,
    isDeleteOnboardingProductSetupLoading: true,
  }
}
if(action.type === DELETE_ONBOARDING_PRODUCT_SETUP_SUCCESS){
  return{
    ...state,
    isDeleteOnboardingProductSetupLoading: false,
  }
}
if(action.type === DELETE_ONBOARDING_PRODUCT_SETUP_ERROR){
  return{
    ...state,
    isDeleteOnboardingProductSetupLoading: false,
  }
}



// if (action.type === HANDLE_DYNAMIC_FILTER_CHANGE) {
//   const { key, name, value } = action.payload;
//   console.log("key, name, value",key, name, value);
//   return {
//     ...state,
//     [key]: {
//       ...(state[key] || {}),
//       [name]: value?.value,
//     },
//   };
// }

// if (action.type === HANDLE_DYNAMIC_FILTER_CHANGE_CLEAR) {
//   const { key, name } = action.payload;
//   const updatedQuery = { ...(state[key] || {}) };
//   delete updatedQuery[name];
//   return {
//     ...state,
//     [key]: updatedQuery,
//   };
// }

// if (action.type === HANDLE_DYNAMIC_INPUT_CHANGE) {
//   const { key, name, value } = action.payload;
//   return {
//     ...state,
//     [key]: {
//       ...(state[key] || {}),
//       [name]: value?.value,
//     },
//   };
// }

};

export default onBoardingReducer;
