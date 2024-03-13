export const getLocalStorageItems = (str)=>{
    const localUser = localStorage.getItem(str);

    return localUser;
}