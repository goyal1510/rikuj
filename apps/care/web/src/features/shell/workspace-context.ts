"use client";
import { createContext, useContext } from "react";
export const PreviewContext = createContext({
  business: "Savera Health",
  facility: "Jaipur Hospital",
  facilityId: "jaipur-hospital",
});
export const usePreviewContext = () => useContext(PreviewContext);
