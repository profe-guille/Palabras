
import React, { ReactNode } from 'react';

interface ModalProps {
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ children }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-gray-900 border-2 border-gray-700 rounded-2xl shadow-2xl max-w-4xl w-full relative transform animate-slideUp">
        <div className="bg-grid-cyan-500/[0.1] absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_80%)]"></div>
        <div className="relative">
            {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
