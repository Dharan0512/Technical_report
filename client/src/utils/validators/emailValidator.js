// export const useEmailValidator = (email) => {
//   const validateEmail = () => {
//     // Regular expression for validating an email address ending with @cma-cgm.com (case-insensitive)
//     const regex = /^[a-zA-Z0-9._%+-]+@(?:[cC][mM][aA]-[cC][gG][mM]\.[cC][oO][mM])$/;
//     return regex.test(email);
//   };

//   return { validateEmail };
// };
import { useState,useEffect } from "react";

export const useEmailValidator = (email) => {
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    // Regular expression for validating an email address ending with @cma-cgm.com
    const regex = /^[a-zA-Z0-9._%+-]+@(?:[cC][mM][aA]-[cC][gG][mM]\.[cC][oO][mM])$/;
    setIsValid(regex.test(email));
  }, [email]);

  return { isValid };
};

