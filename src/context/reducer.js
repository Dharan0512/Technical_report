import { DISPLAY_STATUS, DISPLAY_PARTNER_INFORMATION, DISPLAY_PARTNER_INFORMATION_BEGIN, DISPLAY_ROAMDMAPCOMMENTS_INFORMATION, DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN, EDIT_ROADMAPCOMMENTS_BEGIN, EDIT_ROADMAPCOMMENTS } from "./action";

// In this function how the state should be updated based on diffect action types and
// The state parameter represents the current state, and action represents the action being dispatched.
const reducer = (state, action) => {
  if (action.type === DISPLAY_STATUS) {
    return {
      ...state,
      showAlert: true,
      alertType: "danger",
      alertText: "hold-On Roadmap",
    };
  }

  if(action.type === DISPLAY_PARTNER_INFORMATION_BEGIN){
    return {...state, isLoading: true, showAlert: false}
  }
  // throw new Error("no such item exist:",action.type)
  if (action.type === DISPLAY_PARTNER_INFORMATION) {
    let icon = action.payload.carrierIcon.split(',')
    return {
      ...state,
      isLoading: false,
      partnerInformation: action.payload.partner,
      roadmapTitle: action.payload.title,
      roadmapInformation: action.payload.roadmapInfo,
      carrierIcon: icon
    };
  }
  // Display partner information error

  if(action.type === DISPLAY_ROAMDMAPCOMMENTS_INFORMATION_BEGIN){
    return {...state, isLoading: true, showAlert: false}
  }
  if(action.type === DISPLAY_ROAMDMAPCOMMENTS_INFORMATION){
    return{
      ...state,
      roadmapComments: [...action.payload.data],
      isLoading:false,
    }
  }
  // Display roadmap comments error

  // Edit roadmap comments
  if(action.type === EDIT_ROADMAPCOMMENTS_BEGIN){
    return {...state,isLoading: true}
  }

  if(action.type === EDIT_ROADMAPCOMMENTS){
  return {
    ...state,
    isLoading: false, 
    showAlert: true,
    alertText: "comment updated sucessfully"
  }
  }
  // Edit roadmap comments error


  //  if (action.type === CLEAR_VALUES) {
  //   const initialState = {
  //   };
  //   return {
  //     ...state,
  //     ...initialState,
  //   };
  // }
};

export default reducer;
