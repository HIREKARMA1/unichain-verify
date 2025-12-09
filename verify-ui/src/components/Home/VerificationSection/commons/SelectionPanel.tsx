import React from "react";
import MobileStepper from "../../VerificationProgressTracker/MobileStepper";
import {isMobileDevice} from "../../../../utils/config";

const DesktopModal: React.FC<{ children: React.ReactNode }> = ({children}) => (
  <div className="fixed z-10 inset-0 flex items-center justify-center">
    <div className="absolute inset-0 bg-black opacity-50"></div>
    <div className="relative bg-white max-w-[80vw] p-6 rounded-lg shadow-xl">
      {children}
    </div>
  </div>
);

const SlideModal: React.FC<{ children: React.ReactNode }> = ({children}) => (
  <div className="fixed inset-0 z-50 overflow-hidden">
    <div className="absolute inset-0 bg-black opacity-50"></div>
    <div className="absolute bottom-0 w-full h-[60vh]">
      <div className="slide-up-container">{children}</div>
    </div>
  </div>
);

const SelectionPanel: React.FC = () => {
  return (
    <div>
      {isMobileDevice() ? (
        <div className="block">
          <SlideModal>
            <div className="pt-2">
              <MobileStepper/>
            </div>
          </SlideModal>
        </div>
      ) : (
        <div className="lg:block">
          <DesktopModal>
            <MobileStepper/>
          </DesktopModal>
        </div>
      )}
    </div>
  );
};

export default SelectionPanel;
