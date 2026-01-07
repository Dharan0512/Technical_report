import { toast } from "react-toastify";

const AUTOCLOSE = 3000;

export const errorNotify = (str) => {
  toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};

export const successNotify = (str) => {
  toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};