import { createContext } from "react";

/** Tells a FormSubmit whether the form around it is still being submitted. */
export const SubmittingContext = createContext(false);
