import React, { useState } from 'react';
import CustomModal from '../../Common/Modal/CustomModal';
import CustomModalTitle from '../../Common/Modal/CustomModalTitle';
import CustomModalBody from '../../Common/Modal/CustomModalBody';
// import { Upload } from 'lucide-react';

const NotifyEmailAttachment = ({onClose,env}) => {
   const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    // Handle file upload logic here
  };

  return (
    <>
    <CustomModal    
        show
        onHide={onClose}
        style={{ margin: "auto 0" }}
        centered
        className="modal-lg"
      >
    <CustomModalTitle title={"Email Notification - Attachements"} redirectFun={onClose}/>
    <CustomModalBody>
    <div className="w-full max-w-lg mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-500 text-white p-4">
          <h2 className="text-lg">Email Notification - Attachments</h2>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl text-gray-700 mb-4">Add Attachments</h3>
          
          {/* Drop Zone */}
          <div
            onDragEnter={handleDragEnter}
            onDragOver={(e) => e.preventDefault()}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-lg p-8 mb-6 text-center
              ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
          >
            {/* <div className="flex flex-col items-center justify-center">
              <Upload className="w-12 h-12 text-gray-400 mb-2" />
              <p className="text-gray-500">Drop files here to upload</p>
            </div> */}
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-2">
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
              Cancel
            </button>
            <button className="px-4 py-2 border border-yellow-400 rounded-md text-yellow-600 hover:bg-yellow-50">
              Skip Email
            </button>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
              Send Email
            </button>
          </div>
        </div>
      </div>
    </div>
    </CustomModalBody>
    </CustomModal>
    </>
  );
}


export default NotifyEmailAttachment;