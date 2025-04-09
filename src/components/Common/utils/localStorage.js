export const getLocalStorageItems = (str)=>{
    const localUser = localStorage.getItem(str);

    return localUser;
}

export const getUserId = ()=>{
    const user = getLocalStorageItems("userDetails")
    // check the user exists if not return throw notify- retry to login
    return JSON.parse(user)?.id
}

export const getTeamId = ()=>{
    const user = getLocalStorageItems("userDetails")
    return JSON.parse(user)?.team
}

export const getLeadName = ()=>{
    const user = getLocalStorageItems("userDetails")
    return JSON.parse(user)?.userName
}
export const isSuperManager = ()=>{
    const user = getLocalStorageItems("userDetails")
    console.log("user isSuperManager",JSON.parse(user)?.roles.includes("SUPER_MANAGER"))
    return JSON.parse(user)?.roles.includes("SUPER_MANAGER")
}
export const findListPageRole = ()=>{
    const userRoles = getLocalStorageItems("userDetails");
    const hasProjectManagementRole = JSON.parse(userRoles)?.roles.includes("PROJECT_MANAGER");
    console.log("findListPageRole ?",isSuperManager() ? {"View All": "View All"} : hasProjectManagementRole ? getTeamId() : getUserId())
    return isSuperManager() ? {view: "View All"} : hasProjectManagementRole ? getTeamId() : getUserId()
}

export const getTeamListFromLocalStorage = ()=>{
    const teamList = getLocalStorageItems("dashboardTeamFilter");
    // console.log("teamList",teamList);

    // const teamListOptions = teamListArray.map((item)=>item.name);

    return JSON.parse(teamList);
}

export const getTeamLabelFromLocalStorage = ()=>{
    const teamListArray = JSON.parse(getLocalStorageItems("dashboardTeamFilter"));
    // const teamListOptions = teamListArray.map((item)=>item.label);
    const getRoles = findListPageRole()
    const getTeamId = teamListArray.find((item)=>item?.value === getRoles);
    if(getRoles === getTeamId?.value){
        return "My Team"
    }
    return getRoles?.view === "View All" ? "All Projects" : "My Projects";
}

export const getProjectListRole = ()=>{
    const userRoles = getLocalStorageItems("userDetails");
    const hasProjectManagementRole = JSON.parse(userRoles)?.roles.includes("PROJECT_MANAGER");
    return isSuperManager() ? {view: "All Projects"} : hasProjectManagementRole ? {team:getTeamId()} : {lead:getUserId()}
}