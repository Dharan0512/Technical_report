export const getLocalStorageItems = (str)=>{
    const localUser = localStorage.getItem(str);

    return localUser;
}

export const getUserId = ()=>{
    const user = getLocalStorageItems("userDetails")
    console.log("user ID via localstorage",JSON.parse(user)?.id, typeof JSON.parse(user)?.id);
    return JSON.parse(user)?.id
}

