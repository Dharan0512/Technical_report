// export const useEmailValidator = (email) => {
//   const validateEmail = () => {
//     // Regular expression for validating an email address ending with @cma-cgm.com (case-insensitive)
//     const regex = /^[a-zA-Z0-9._%+-]+@(?:[cC][mM][aA]-[cC][gG][mM]\.[cC][oO][mM])$/;
//     return regex.test(email);
//   };

//   return { validateEmail };
// };
import { useState,useEffect } from "react";

/*
  useEmailValidator is a custom React hook that takes an email as input and returns an object
  with a single boolean property, isValid. This property indicates whether the email is valid.

  The hook uses the useState and useEffect hooks from React to manage state and side effects.

  The initial state of isValid is set to false.

  The useEffect hook is triggered whenever the email prop changes. It uses a regular expression
  to test if the email is valid. The regular expression must match the following criteria:
  - The email must start with one or more alphanumeric characters, dots, underscores, plus, or hyphens.
  - The email must be followed by an @ symbol.
  - The email must be followed by one of the following strings, which are case-insensitive: 'cma-cgm.com'.

  If the email is valid, isValid is set to true. Otherwise, it is set to false.

  The hook returns the isValid property as a boolean.
*/
export const useEmailValidator = (email) => {
  // Initialize the state of isValid to false
  const [isValid, setIsValid] = useState(false);

  // This effect is triggered whenever the email prop changes
  useEffect(() => {
    // Regular expression to validate email addresses
    const regex = /^[a-zA-Z0-9._%+-]+@(?:[cC][mM][aA]-[cC][gG][mM]\.[cC][oO][mM])$/;

    // Test the email with the regular expression and update the state accordingly
    setIsValid(regex.test(email));
  }, [email]);

  // Return the isValid property, which indicates if the email is valid
  return { isValid };
};

