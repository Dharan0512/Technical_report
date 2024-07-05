export const getLocalStorageItems = (str)=>{
    const localUser = localStorage.getItem(str);

    return localUser;
}

export const getUserId = ()=>{
    const user = getLocalStorageItems("userDetails")
    // check the user exists if not return throw notify- retry to login
    return JSON.parse(user)?.id
}

