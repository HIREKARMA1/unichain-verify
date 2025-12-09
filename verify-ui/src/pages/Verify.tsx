import React from "react";
import VerificationProgressTracker from "../components/Home/VerificationProgressTracker";
import SelectionPanel from "../components/Home/VerificationSection/commons/SelectionPanel";
import { useTranslation } from "react-i18next";

export function Verify() {
  const { t } = useTranslation("Verify");

  return (
    <div className="grid grid-cols-13 gap-y-8 lg:gap-0">
      <div className="col-start-1 col-end-13 lg:col-end-6 lg:bg-pageBackGroundColor w-full lg:max-w-[50vw] lg:pb-[100px] flex flex-col items-center">
        <VerificationProgressTracker />
        <SelectionPanel />
      </div>
      <div className="col-start-1 col-end-13 lg:col-start-7 xs:w-[100vw] lg:max-w-[50vw]">
        {/* VPVerification removed */}
      </div>
    </div>
  );
}