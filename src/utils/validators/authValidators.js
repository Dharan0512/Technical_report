import { getLocalStorageItems } from "../../components/Common/utils";

export const useAuthValidator = (permissions) => {

    const localStorePermissions = getLocalStorageItems("userDetails");

  const hasPermission = (permission) => {
    if (!localStorePermissions) {
      return false;
    }
    return JSON.parse(localStorePermissions)?.permissions.includes(permission);
  };

  const hasAnyPermission = (permissionArray) => {
    return permissionArray.some((permission) => hasPermission(permission));
  };
return {
    hasPermission,
    hasAnyPermission,
  };
  };