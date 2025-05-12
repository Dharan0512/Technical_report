import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import axios from 'axios';
import {
  Alert,
  Button,
  ListGroup,
  OverlayTrigger,
  Tooltip,
  ProgressBar,
  Spinner
} from 'react-bootstrap';
import {
  IconFile,
  IconTrash,
  IconUpload,
  IconX,
  IconExclamationMark,
  IconPdf,
  IconFileText,
  IconFileSpreadsheet,
  IconFileTypePpt,
  IconImage,
  IconImageInPicture,
  IconCheck,
  IconFileCv,
  IconFileTypeDoc,
  IconMail,
  IconFileTypeTxt,
  IconFileTypePdf,
  IconArrowDown,
} from '@tabler/icons-react'; // Replace with your actual icon library

import { CustomCard, CustomCardTitle, CustomCardBody } from '../../Common/BootStrap/Card';
import { axiosInstance } from '../../../api/common/common';
import { size } from 'lodash';
import { getUserId } from '../../Common/utils/localStorage';
import { useParams } from 'react-router-dom';
import { useProjectContext } from '../../../context/projectContext/projectContext';
import { toast } from 'react-toastify';

const AUTOCLOSE = 3000;
const notifyError = (str) => { 
 toast.error(str, { theme: "colored", autoClose: AUTOCLOSE });
};
const notifySuccess = (str) => { 
 toast.success(str, { theme: "colored", autoClose: AUTOCLOSE });
};

const AttachmentFeatures = ({loader,attachedFiles,apiURL}) => {
    const {deleteProjectsAttachment,projectAttachmentList,isProjectAttachmentDeleteLoading,getAttachmentDownload,isProjectAttachmentDownloading} = useProjectContext()
  const [attachments, setAttachments] = useState([]);
  const {id} = useParams();
  const [uploadedFiles, setUploadedFiles] = useState([projectAttachmentList || []]);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);
  
  // Configuration
  const maxFileSize = 6 * 1024 * 1024; // 6MB
  const maxTotalSize = 25 * 1024 * 1024; // 25MB
  const maxFileCount = 20;

  const allowedFileTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'text/csv',
    'text/plain',
    'application/vnd.ms-outlook',
    'message/rfc822',
    'application/edi-x12',
    'application/edifact',
  ];

  // Fetch already uploaded files on component mount
  useEffect(() => {

// if (attachedFiles && attachedFiles?.length > 0) {
    // const mappedFiles = attachedFiles.map(file => ({
    //   id: file.id,
    //   originalName: file.file_name,
    //   displayName: file.display_name,
    //   filePath: file.file_path,
    //   mimetype: file.mimetype || '', // You can derive from file_name if needed
    //   size: 0, // No size in API response, or you can keep undefined
    // //   uploadedAt: new Date(file.created_at)
    // }));
    setUploadedFiles(attachedFiles);
//   }
  }, [attachedFiles]);

  // File validation
  const validateFile = (file) => {
    // Check file type
    if (!allowedFileTypes.includes(file.type)) {
      notifyError(`File type ${file.type} not allowed`);
      return;
    }
    
    // Check file size
    if (file.size > maxFileSize) {
      notifyError(`File size exceeds maximum allowed size (${formatFileSize(maxFileSize)})`);
      return 
    }
    
    // Check if file with same name already exists in attachments
    if (attachments.some(attachment => attachment.name === file.name)) {
      notifyError(`File with name ${file.name} already exists in queue`);
      return;
    }
    
    // Check if file with same name already exists in uploaded files
    if (uploadedFiles.some(uploadedFile => uploadedFile.originalName === file.name)) {
      notifyError( `File with name ${file.name} already uploaded`);
      return
    }
    
    return null;
  };

  // Calculate total size of all attachments
  const calculateTotalSize = (newFiles) => {
    return [...attachments, ...newFiles].reduce((total, file) => total + file.size, 0);
  };

  // Format file size for display
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Format file name to truncate if too long
  const formatFileName = (name) => {
    if (name?.length > 25) {
      return name.substring(0, 10) + '...';
    }
    return name;
  };

  // Handle file drop
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  }, [attachments, uploadedFiles]);

  // Handle file input change
  const handleChange = (e) => {
    console.log("handleChange files",e.target.files);
    console.log("upload files",attachments,"attached files",attachedFiles);
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  // Process files
  const handleFiles = (files) => {
    setError('');
    
    // Check max file count (including already uploaded files)
    if (attachments?.length + uploadedFiles?.length + files?.length > maxFileCount) {
      setError(`Cannot upload more than ${maxFileCount} files in total`);
      return;
    }
    
    // Check total size
    if (calculateTotalSize(files) > maxTotalSize) {
      setError(`Total attachment size exceeds maximum allowed (${formatFileSize(maxTotalSize)})`);
      return;
    }
    
    // Validate each file
    let validFiles = [];
    for (const file of files) {
        console.log("validate files",file);
      const validationError = validateFile(file);
      if (validationError) {
        setError(`${file.name}: ${validationError}`);
        return;
      }
      
      // Add file with additional metadata
      validFiles.push({
        rawFile: file,
        id: `${file.name}-${new Date().getTime()}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        uploadedAt: new Date(),
        status: 'pending'
      });
    }
    
    // Update state with valid files
    setAttachments(prev => [...prev, ...validFiles]);
  };

  // Handle file removal from queue
  const removeFile = (id) => {
    console.log("id",id,attachments);
    setAttachments(prev => prev.filter(file => file.id !== id?.id));
    setError('');
    
    // Also remove from progress tracking if present
    setUploadProgress(prev => {
      const newProgress = {...prev};
      delete newProgress[id];
      return newProgress;
    });
  };

  // Handle uploaded file removal
//   const removeUploadedFile = (e,fileId) => {
//     e.preventDefault();
//     try {
//       // Replace with your actual API endpoint to delete a file
//       deleteProjectsAttachment({requestId:id,userId:getUserId(),attachmentId:fileId?.id,fileName:fileId?.originalName})
      
//     //   setUploadedFiles(prev => prev.filter(file => file.id !== fileId?.id));
//     } catch (error) {
//       setError(`Failed to remove file: ${error.message}`);
//     }
//   };
const removeUploadedFile = async (e, fileId) => {
  e.preventDefault();
  try {
    await deleteProjectsAttachment({
      requestId: id,
      userId: getUserId(),
      attachmentId: fileId?.id,
      fileName: fileId?.originalName
    });

    // Remove from uploadedFiles state as well
    console.log("delete upload",fileId,uploadedFiles,attachedFiles);
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId?.id));
    setAttachments([]);

    notifySuccess(`File ${fileId?.originalName} deleted`);
  } catch (error) {
    notifyError(`Failed to remove file: ${error.message}`);
  }
};


  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // Open file dialog
  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Upload files
  const uploadFiles = async () => {
    if (attachments.length === 0) {
      setError('No files to upload');
      return;
    }
    
    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append("requestId", id);
        formData.append("userId", getUserId());
      // Add all files to form data
      attachments.forEach(file => {
        console.log("fileCheck",file);
        formData.append('files', file.rawFile);
        
        // Initialize progress for this file
        setUploadProgress(prev => ({
          ...prev,
          [file.id]: 0
        }));
      });
      
      // Upload files with progress tracking
      const response = await axiosInstance.post('/api/projects/attachment/upload', formData, {
        // headers: {
        //   'Content-Type': 'multipart/form-data'
        // },
         headers: { "Content-Type": "multipart/form-data" },
        crossdomain: true,
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          
          // Update progress for all files equally
          let newProgress = {};
          attachments.forEach(file => {
            newProgress[file.id] = percentCompleted;
          });
          
          setUploadProgress(newProgress);
        }
      });
      
      // Update uploaded files list
      if (response.status === 200) {
        notifySuccess("File uploaded successfully")
        apiURL({requestId:id,userId:getUserId()})
        // await getProjectsAttachment(id);
        const newUploadedFiles = response.data.uploaded.map(file => ({
          id: file.apiResponse.id || `${file.originalName}-${new Date().getTime()}`,
          originalName: file.originalName,
          size: file.size,
          mimeType: file.mimeType,
          uploadedAt: new Date()
        }));
        
        setUploadedFiles(prev => [...prev, ...newUploadedFiles]);
        
      }
      
      // Clear attachments after successful upload
      setAttachments([]);
      setUploadProgress({});
      
      // Show error for any failed uploads
      if (response.data.failed && response.data.failed.length > 0) {
        setError(`${response.data.failed.length} files failed to upload`);
      }
    } catch (error) {
      setError(`Upload failed: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };




const getFileIcon = (fileNameOrType) => {
  const type = fileNameOrType?.toLowerCase();

  if (!type) return <IconFile size={20} color="#5C6BC0" />; // Default Blue

  if (type.includes('jpeg') || type.includes('jpg') || type.includes('png')) {
    return <IconImageInPicture size={20} color="#FF9800" />; // Orange for images
  }

  if (type.includes('pdf')) {
    return <IconFileTypePdf size={20} color="#D32F2F" />; // Red for PDF
  }

  if (type.includes('csv')) {
    return <IconFileCv size={20} color="#388E3C" />; // Dark green for CSV
  }

  if (type.includes('xlsx') || type.includes('xls')) {
    return <IconFileSpreadsheet size={20} color="#2E7D32" />; // Excel green
  }

  if (type.includes('ppt') || type.includes('pptx')) {
    return <IconFileTypePpt size={20} color="#F57C00" />; // PowerPoint orange
  }

  if (type.includes('doc') || type.includes('docx')) {
    return <IconFileTypeDoc size={20} color="#1565C0" />; // Word blue
  }

  if (type.includes('msg') || type.includes('eml')) {
    return <IconMail size={20} color="#6D4C41" />; // Brown for mail
  }

  if (type.includes('txt') || type.includes('edi')) {
    return <IconFileTypeTxt size={20} color="#546E7A" />; // Cool grey for text
  }

  return <IconFile size={20} color="#5C6BC0" />; // Default fallback
};

const handleFileDownload = (file)=>{
    console.log("file",file);
    getAttachmentDownload({requestId:id,userId:getUserId(),fileName:file?.originalName,attachmentId:file?.id})
}

  return (
    <CustomCard>
      <CustomCardTitle className="d-flex justify-content-start">
        <h3 className="titles">ATTACHMENT</h3>
      </CustomCardTitle>
      <CustomCardBody>
        {/* Error display */}
        {error && (
          <Alert variant="danger" className="d-flex align-items-center">
            <IconExclamationMark className="me-2" size={20} />
            <span>{error}</span>
            <Button 
              variant="outline-danger" 
              size="sm" 
              className="ms-auto" 
              onClick={() => setError('')}
            >
              <IconX size={16} />
            </Button>
          </Alert>
        )}
        

        {uploadedFiles.length > 0 && (
  <>
    <h6 className="mb-2">Uploaded Files</h6>
    <ListGroup className="mb-3">
      {uploadedFiles.map((file) => (
        <ListGroup.Item 
          key={file.id}
          className="d-flex justify-content-between align-items-center"
          style={{ paddingLeft: "10px" }}
        >
          {/* Left side: File Icon + Name */}
          <div className="d-flex align-items-center flex-grow-1">
            {getFileIcon(file?.mimeType)}
            <OverlayTrigger
              placement="top"
              overlay={<Tooltip>{file?.originalName}</Tooltip>}
            >
              <span className="ms-2">{formatFileName(file?.originalName)}</span>
            </OverlayTrigger>
          </div>

          {/* Right side: Actions */}
          <div className="d-flex align-items-center">
            { isProjectAttachmentDownloading[file?.id] ? (
              <Spinner
                animation="border"
                className="me-2"
                style={{ width: '1rem', height: '1rem' }}
                size="sm"
              />
            ) : (
              <IconArrowDown
                size={20}
                className="me-2 icon-eye"
                onClick={() => handleFileDownload(file)}
                style={{ cursor: "pointer" }}
              />
            )}
            {isProjectAttachmentDeleteLoading[file?.id] ? (
              <Spinner
                animation="border"
                className="me-2"
                style={{ width: '1rem', height: '1rem' }}
                size="sm"
              />
            ):(
            <Button 
              variant="outline-danger"
              size="sm"
              onClick={(e) => removeUploadedFile(e, file)}
              aria-label="Remove file"
            >
              <IconTrash size={20} className="icon-highlight" />
            </Button>
            )}
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  </>
)}

        
        {/* Files in queue */}
        {attachments.length > 0 && (
          <>
            <h6 className="mb-2">Files to Upload</h6>
            <ListGroup className="mb-3">
              {attachments.map((file) => (
                <ListGroup.Item 
                  key={file.id}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div className="d-flex align-items-center flex-grow-1">
                    {getFileIcon(file.mimeType)}
                    <OverlayTrigger
                      placement="top"
                      overlay={<Tooltip>{file.id}</Tooltip>}
                    >
                      <span className="ms-2">{formatFileName(file?.originalName || file?.id)}</span>
                    </OverlayTrigger>
                  </div>
                  
                  {/* Progress bar */}
                  {uploadProgress[file.id] && (
                    <>
                      <ProgressBar now={uploadProgress[file.id]} label={`${uploadProgress[file.id]}%`} />
                    </>
                  )}
                  
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={() => removeFile(file)}
                    aria-label="Remove file"
                    disabled={uploading}
                  >
                    <IconTrash size={16} />
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
            
            {/* Upload button */}
            <div className="d-flex justify-content-center mb-3">
              <Button 
                variant="primary" 
                onClick={uploadFiles}
                disabled={uploading || attachments.length === 0}
              >
                {uploading ? 'Uploading...' : 'Upload Files'}
              </Button>
            </div>
          </>
        )}
        
        {/* File upload area */}
        <div
          className={`border rounded p-4 text-center ${dragActive ? 'border-primary bg-light' : 'border-dashed'}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleChange}
            style={{ display: 'none' }}
            accept={allowedFileTypes.join(',')}
          />
          
          <IconUpload size={36} className="text-primary mb-2" />
          <p className="mb-1">Drop files here to upload</p>
          <p className="text-muted small mb-2">or</p>
          <Button 
            variant="outline-primary" 
            onClick={openFileDialog}
            disabled={uploading || (attachments.length + uploadedFiles.length) >= maxFileCount}
          >
            Browse Files
          </Button>
        </div>
        
      </CustomCardBody>
    </CustomCard>
  );
};
const AttachmentFeatureOld = ({loader, attachedFiles, apiURL}) => {
  const {deleteProjectsAttachment, projectAttachmentList, isProjectAttachmentDeleteLoading, getAttachmentDownload, isProjectAttachmentDownloading} = useProjectContext();
  const [attachments, setAttachments] = useState([]);
  const {id} = useParams();
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);
  
  // Configuration
  const maxFileSize = 6 * 1024 * 1024; // 6MB
  const maxTotalSize = 25 * 1024 * 1024; // 25MB
  const maxFileCount = 20;

  const allowedFileTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'text/csv',
    'text/plain',
    'application/vnd.ms-outlook',
    'message/rfc822',
    'application/edi-x12',
    'application/edifact',
  ];

  // Fetch already uploaded files on component mount
  useEffect(() => {
    if (attachedFiles && Array.isArray(attachedFiles)) {
      setUploadedFiles(attachedFiles);
    }
  }, [attachedFiles]);

  // File validation
  const validateFile = (file) => {
    // Check file type
    if (!allowedFileTypes.includes(file.type)) {
      return `File type ${file.type} not allowed`;
    }
    
    // Check file size
    if (file.size > maxFileSize) {
      return `File size exceeds maximum allowed size (${formatFileSize(maxFileSize)})`;
    }
    
    // Check if file with same name already exists in attachments
    if (attachments.some(attachment => attachment.name === file.name)) {
      return `File with name ${file.name} already exists in queue`;
    }
    
    // Check if file with same name already exists in uploaded files
    if (uploadedFiles.some(uploadedFile => uploadedFile.originalName === file.name)) {
      return `File with name ${file.name} already uploaded`;
    }
    
    return null;
  };

  // Calculate total size of all attachments
  const calculateTotalSize = (newFiles) => {
    return [...attachments, ...newFiles].reduce((total, file) => total + file.size, 0);
  };

  // Format file size for display
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Format file name to truncate if too long
  const formatFileName = (name) => {
    if (name?.length > 25) {
      return name.substring(0, 10) + '...';
    }
    return name;
  };

  // Handle file drop
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      handleFiles(droppedFiles);
    }
  }, []);

  // Handle file input change
  const handleChange = (e) => {
    e.preventDefault();
    
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
    
    // Reset file input to allow same file selection later
    e.target.value = '';
    e.stopPropagation();
  };

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // Open file dialog
  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Process files
  const handleFiles = (files) => {
    setError('');
    
    // Check max file count (including already uploaded files)
    if (attachments.length + uploadedFiles.length + files.length > maxFileCount) {
      setError(`Cannot upload more than ${maxFileCount} files in total`);
      return;
    }
    
    // Check total size
    if (calculateTotalSize(files) > maxTotalSize) {
      setError(`Total attachment size exceeds maximum allowed (${formatFileSize(maxTotalSize)})`);
      return;
    }
    
    // Validate each file
    let validFiles = [];
    for (const file of files) {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      
      // Add file with additional metadata
      validFiles.push({
        rawFile: file,
        id: `${file.name}-${new Date().getTime()}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        uploadedAt: new Date(),
        status: 'pending'
      });
    }
    
    // Update state with valid files
    setAttachments(prevAttachments => {
      const newAttachments = [...prevAttachments, ...validFiles];
      return newAttachments;
    });
  };

  // Handle file removal from queue
  const removeFile = (fileToRemove) => {
    setAttachments(prevAttachments => prevAttachments.filter(file => file.id !== fileToRemove.id));
    setError('');
    
    // Also remove from progress tracking if present
    setUploadProgress(prev => {
      const newProgress = {...prev};
      delete newProgress[fileToRemove.id];
      return newProgress;
    });
  };

  // Handle uploaded file removal
  const removeUploadedFile = async (e, fileId) => {
    e.preventDefault();
    try {
      await deleteProjectsAttachment({
        requestId: id,
        userId: getUserId(),
        attachmentId: fileId?.id,
        fileName: fileId?.originalName
      });

      // Remove from uploadedFiles state
      setUploadedFiles(prev => prev.filter(file => file.id !== fileId?.id));
      notifySuccess(`File ${fileId?.originalName} deleted`);
    } catch (error) {
      notifyError(`Failed to remove file: ${error.message}`);
    }
  };

  // Upload files
  const uploadFiles = async () => {
    if (attachments.length === 0) {
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("requestId", id);
      formData.append("userId", getUserId());

      attachments.forEach(file => {
        formData.append('files', file.rawFile);
        setUploadProgress(prev => ({
          ...prev,
          [file.id]: 0
        }));
      });

      const response = await axiosInstance.post('/api/projects/attachment/upload', formData, {
        headers: { "Content-Type": "multipart/form-data" },
        crossdomain: true,
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          let newProgress = {};
          attachments.forEach(file => {
            newProgress[file.id] = percentCompleted;
          });
          setUploadProgress(newProgress);
        }
      });

      if (response.status === 200) {
        notifySuccess("File uploaded successfully");
        apiURL({ requestId: id, userId: getUserId() });

        if (response.data.uploaded && Array.isArray(response.data.uploaded)) {
          const newUploadedFiles = response.data.uploaded.map(file => ({
            id: file.apiResponse.id || `${file.originalName}-${new Date().getTime()}`,
            originalName: file.originalName,
            size: file.size,
            mimeType: file.mimeType,
            uploadedAt: new Date()
          }));

          setUploadedFiles(prev => [...prev, ...newUploadedFiles]);
        }
      }

      // Clear queue after upload completed
      setAttachments([]);
      setUploadProgress({});
      
      if (response.data.failed && response.data.failed.length > 0) {
        setError(`${response.data.failed.length} files failed to upload`);
      }
    } catch (error) {
      setError(`Upload failed: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const getFileIcon = (fileNameOrType) => {
    const type = fileNameOrType?.toLowerCase();

    if (!type) return <IconFile size={20} color="#5C6BC0" />; // Default Blue

    if (type.includes('jpeg') || type.includes('jpg') || type.includes('png')) {
      return <IconImageInPicture size={20} color="#FF9800" />; // Orange for images
    }

    if (type.includes('pdf')) {
      return <IconFileTypePdf size={20} color="#D32F2F" />; // Red for PDF
    }

    if (type.includes('csv')) {
      return <IconFileCv size={20} color="#388E3C" />; // Dark green for CSV
    }

    if (type.includes('xlsx') || type.includes('xls')) {
      return <IconFileSpreadsheet size={20} color="#2E7D32" />; // Excel green
    }

    if (type.includes('ppt') || type.includes('pptx')) {
      return <IconFileTypePpt size={20} color="#F57C00" />; // PowerPoint orange
    }

    if (type.includes('doc') || type.includes('docx')) {
      return <IconFileTypeDoc size={20} color="#1565C0" />; // Word blue
    }

    if (type.includes('msg') || type.includes('eml')) {
      return <IconMail size={20} color="#6D4C41" />; // Brown for mail
    }

    if (type.includes('txt') || type.includes('edi')) {
      return <IconFileTypeTxt size={20} color="#546E7A" />; // Cool grey for text
    }

    return <IconFile size={20} color="#5C6BC0" />; // Default fallback
  };

  const handleFileDownload = (file) => {
    getAttachmentDownload({
      requestId: id, 
      userId: getUserId(), 
      fileName: file?.originalName, 
      attachmentId: file?.id
    });
  };

  return (
    <CustomCard>
      <CustomCardTitle className="d-flex justify-content-start">
        <h3 className="titles">ATTACHMENT</h3>
      </CustomCardTitle>
      <CustomCardBody>
        {/* Error display */}
        {error && (
          <Alert variant="danger" className="d-flex align-items-center">
            <IconExclamationMark className="me-2" size={20} />
            <span>{error}</span>
            <Button 
              variant="outline-danger" 
              size="sm" 
              className="ms-auto" 
              onClick={() => setError('')}
            >
              <IconX size={16} />
            </Button>
          </Alert>
        )}
        
        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <>
            <h6 className="mb-2">Uploaded Files</h6>
            <ListGroup className="mb-3">
              {uploadedFiles.map((file) => (
                <ListGroup.Item 
                  key={file.id}
                  className="d-flex justify-content-between align-items-center"
                  style={{ paddingLeft: "10px" }}
                >
                  {/* Left side: File Icon + Name */}
                  <div className="d-flex align-items-center flex-grow-1">
                    {getFileIcon(file?.mimeType)}
                    <OverlayTrigger
                      placement="top"
                      overlay={<Tooltip>{file?.originalName}</Tooltip>}
                    >
                      <span className="ms-2">{formatFileName(file?.originalName)}</span>
                    </OverlayTrigger>
                  </div>

                  {/* Right side: Actions */}
                  <div className="d-flex align-items-center">
                    {isProjectAttachmentDownloading[file?.id] ? (
                      <Spinner
                        animation="border"
                        className="me-2"
                        style={{ width: '1rem', height: '1rem' }}
                        size="sm"
                      />
                    ) : (
                      <IconArrowDown
                        size={20}
                        className="me-2 icon-eye"
                        onClick={() => handleFileDownload(file)}
                        style={{ cursor: "pointer" }}
                      />
                    )}
                    {isProjectAttachmentDeleteLoading[file?.id] ? (
                      <Spinner
                        animation="border"
                        className="me-2"
                        style={{ width: '1rem', height: '1rem' }}
                        size="sm"
                      />
                    ) : (
                      <Button 
                        variant="outline-danger"
                        size="sm"
                        onClick={(e) => removeUploadedFile(e, file)}
                        aria-label="Remove file"
                      >
                        <IconTrash size={20} className="icon-highlight" />
                      </Button>
                    )}
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </>
        )}
        
        {/* Files in queue */}
        {attachments.length > 0 && (
          <>
            <h6 className="mb-2">Files to Upload</h6>
            <ListGroup className="mb-3">
              {attachments.map((file) => (
                <ListGroup.Item 
                  key={file.id}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div className="d-flex align-items-center flex-grow-1">
                    {getFileIcon(file.mimeType)}
                    <OverlayTrigger
                      placement="top"
                      overlay={<Tooltip>{file.name}</Tooltip>}
                    >
                      <span className="ms-2">{formatFileName(file.name)}</span>
                    </OverlayTrigger>
                  </div>
                  
                  {/* Progress bar */}
                  {uploadProgress[file.id] && (
                    <ProgressBar 
                      now={uploadProgress[file.id]} 
                      label={`${uploadProgress[file.id]}%`} 
                      className="mx-2 flex-grow-1"
                    />
                  )}
                  
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={() => removeFile(file)}
                    aria-label="Remove file"
                    disabled={uploading}
                  >
                    <IconTrash size={16} />
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
            
            {/* Upload button */}
            <div className="d-flex justify-content-center mb-3">
              <Button 
                variant="primary" 
                onClick={uploadFiles}
                disabled={uploading || attachments.length === 0}
              >
                {uploading ? 'Uploading...' : 'Upload Files'}
              </Button>
            </div>
          </>
        )}
        
        {/* File upload area */}
        <div
          className={`border rounded p-4 text-center ${dragActive ? 'border-primary bg-light' : 'border-dashed'}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleChange}
            style={{ display: 'none' }}
            accept={allowedFileTypes.join(',')}
          />
          
          <IconUpload size={36} className="text-primary mb-2" />
          <p className="mb-1">Drop files here to upload</p>
          <p className="text-muted small mb-2">or</p>
          <Button 
            variant="outline-primary" 
            onClick={openFileDialog}
            disabled={uploading || (attachments.length + uploadedFiles.length) >= maxFileCount}
          >
            Browse Files
          </Button>
        </div>
      </CustomCardBody>
    </CustomCard>
  );
};

const AttachmentFeature = ({loader, attachedFiles, apiURL}) => {
  const {deleteProjectsAttachment, isProjectAttachmentDeleteLoading, getAttachmentDownload, isProjectAttachmentDownloading} = useProjectContext();
  const [attachments, setAttachments] = useState([]);
  const {id} = useParams();
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);
  
  // Configuration
  const maxFileSize = 6 * 1024 * 1024; // 6MB
  const maxTotalSize = 25 * 1024 * 1024; // 25MB
  const maxFileCount = 20;

  const allowedFileTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'image/jpeg',
    'image/png',
    'text/csv',
    'text/plain',
    'application/vnd.ms-outlook',
    'message/rfc822',
    'application/edi-x12',
    'application/edifact',
  ];

  // Fetch already uploaded files on component mount
  useEffect(() => {
    if (attachedFiles && Array.isArray(attachedFiles)) {
      setUploadedFiles(attachedFiles);
    }
  }, [attachedFiles]);

  // File validation
  const validateFile = (file) => {
    // Check file type
    if (!allowedFileTypes.includes(file.type)) {
      return `File type ${file.type} not allowed`;
    }
    
    // Check file size
    if (file.size > maxFileSize) {
      return `File size exceeds maximum allowed size (${formatFileSize(maxFileSize)})`;
    }
    
    // Check if file with same name already exists in attachments
    if (attachments.some(attachment => attachment.name === file.name)) {
      return `File with name ${file.name} already exists in queue`;
    }
    
    // Check if file with same name already exists in uploaded files
    if (uploadedFiles.some(uploadedFile => uploadedFile.originalName === file.name)) {
      return `File with name ${file.name} already uploaded`;
    }
    
    return null;
  };

  // Calculate total size of all attachments
  const calculateTotalSize = (newFiles) => {
    return [...attachments, ...newFiles].reduce((total, file) => total + file.size, 0);
  };

  // Format file size for display
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Format file name to truncate if too long
  const formatFileName = (name) => {
  if (!name) return "";

  const width = window.innerWidth;

  let maxLength;
  if (width >= 1200) {
    maxLength = 18; // For desktops
  } else if (width >= 768) {
    maxLength = 15; // For tablets
  } else {
    maxLength = 10; // For mobile devices
  }

  if (name.length > maxLength) {
    return name.substring(0, maxLength) + '...';
  }

  return name;
};


  // Handle file drop
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      handleFiles(droppedFiles);
    }
  }, []);

  // Handle file input change
  const handleChange = (e) => {
    e.preventDefault();
    
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
    
    // Reset file input to allow same file selection later
    e.target.value = '';
    e.stopPropagation();
  };

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // Open file dialog
  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Process files and immediately upload them
  const handleFiles = (files) => {
    setError('');
    
    // Check max file count (including already uploaded files)
    if (uploadedFiles.length + files.length > maxFileCount) {
      setError(`Cannot upload more than ${maxFileCount} files in total`);
      return;
    }
    
    // Check total size
    const newFilesSize = files.reduce((total, file) => total + file.size, 0);
    if (newFilesSize > maxTotalSize) {
      setError(`Total attachment size exceeds maximum allowed (${formatFileSize(maxTotalSize)})`);
      return;
    }
    
    // Validate each file
    let validFiles = [];
    for (const file of files) {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      
      // Add file with additional metadata
      validFiles.push({
        rawFile: file,
        id: `${file.name}-${new Date().getTime()}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        uploadedAt: new Date(),
        status: 'pending'
      });
    }
    
    // Set files and immediately trigger upload
    setAttachments(validFiles);
    
    // Use setTimeout to ensure state update completes before upload
    setTimeout(() => {
      uploadFilesDirectly(validFiles);
    }, 0);
  };

  // Handle file removal from queue
  const removeFile = (fileToRemove) => {
    setAttachments(prevAttachments => prevAttachments.filter(file => file.id !== fileToRemove.id));
    setError('');
    
    // Also remove from progress tracking if present
    setUploadProgress(prev => {
      const newProgress = {...prev};
      delete newProgress[fileToRemove.id];
      return newProgress;
    });
  };

  // Handle uploaded file removal
  const removeUploadedFile = async (e, fileId) => {
    e.preventDefault();
    try {
      await deleteProjectsAttachment({
        requestId: id,
        userId: getUserId(),
        attachmentId: fileId?.id,
        fileName: fileId?.originalName
      });

      // Remove from uploadedFiles state
      setUploadedFiles(prev => prev.filter(file => file.id !== fileId?.id));
      notifySuccess(`File ${fileId?.originalName} deleted`);
    } catch (error) {
      notifyError(`Failed to remove file: ${error.message}`);
    }
  };

  // Upload files directly without requiring a button click
  const uploadFilesDirectly = async (filesToUpload) => {
    if (!filesToUpload || filesToUpload.length === 0) {
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("requestId", id);
      formData.append("userId", getUserId());

      // Initialize progress tracking for each file
      let initialProgress = {};
      filesToUpload.forEach(file => {
        formData.append('files', file.rawFile);
        initialProgress[file.id] = 0;
      });
      setUploadProgress(initialProgress);

      const response = await axiosInstance.post('/api/projects/attachment/upload', formData, {
        headers: { "Content-Type": "multipart/form-data" },
        crossdomain: true,
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          let newProgress = {};
          filesToUpload.forEach(file => {
            newProgress[file.id] = percentCompleted;
          });
          setUploadProgress(newProgress);
        }
      });

      if (response.status === 200) {
        const successMsg = filesToUpload.length > 1 
          ? `${filesToUpload.length} files uploaded successfully` 
          : "File uploaded successfully";
        notifySuccess(successMsg);
        
        // Refresh attachment list
        apiURL({ requestId: id, userId: getUserId() });

        if (response.data.uploaded && Array.isArray(response.data.uploaded)) {
          const newUploadedFiles = response.data.uploaded.map(file => ({
            id: file.apiResponse.id || `${file.originalName}-${new Date().getTime()}`,
            originalName: file.originalName,
            size: file.size,
            mimeType: file.mimeType,
            uploadedAt: new Date()
          }));

          setUploadedFiles(prev => [...prev, ...newUploadedFiles]);
        }
      }

      // Clear queue after upload is complete
      setAttachments([]);
      setUploadProgress({});
      
      if (response.data.failed && response.data.failed.length > 0) {
        setError(`${response.data.failed.length} files failed to upload`);
      }
    } catch (error) {
      setError(`Upload failed: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const getFileIcon = (fileNameOrType) => {
    const type = fileNameOrType?.toLowerCase();

    if (!type) return <IconFile size={20} color="#5C6BC0" />; // Default Blue

    if (type.includes('jpeg') || type.includes('jpg') || type.includes('png')) {
      return <IconImageInPicture size={20} color="#FF9800" />; // Orange for images
    }

    if (type.includes('pdf')) {
      return <IconFileTypePdf size={20} color="#D32F2F" />; // Red for PDF
    }

    if (type.includes('csv')) {
      return <IconFileCv size={20} color="#388E3C" />; // Dark green for CSV
    }

    if (type.includes('xlsx') || type.includes('xls')) {
      return <IconFileSpreadsheet size={20} color="#2E7D32" />; // Excel green
    }

    if (type.includes('ppt') || type.includes('pptx')) {
      return <IconFileTypePpt size={20} color="#F57C00" />; // PowerPoint orange
    }

    if (type.includes('doc') || type.includes('docx')) {
      return <IconFileTypeDoc size={20} color="#1565C0" />; // Word blue
    }

    if (type.includes('msg') || type.includes('eml')) {
      return <IconMail size={20} color="#6D4C41" />; // Brown for mail
    }

    if (type.includes('txt') || type.includes('edi')) {
      return <IconFileTypeTxt size={20} color="#546E7A" />; // Cool grey for text
    }

    return <IconFile size={20} color="#5C6BC0" />; // Default fallback
  };

  const handleFileDownload = (file) => {
    getAttachmentDownload({
      requestId: id, 
      userId: getUserId(), 
      fileName: file?.originalName, 
      attachmentId: file?.id
    });
  };

  return (
    <CustomCard className={"mt-2"}>
      <CustomCardTitle className="d-flex justify-content-start">
        <h3 className="titles">ATTACHMENT</h3>
      </CustomCardTitle>
      <CustomCardBody>
        {/* Error display */}
        {error && (
          <Alert variant="danger" className="d-flex align-items-center">
            <IconExclamationMark className="me-2" size={20} />
            <span>{error}</span>
            <Button 
              variant="outline-danger" 
              size="sm" 
              className="ms-auto" 
              onClick={() => setError('')}
            >
              <IconX size={16} />
            </Button>
          </Alert>
        )}
        
        {/* Uploaded Files */}
        {uploadedFiles.length > 0 && (
          <>
            <h6 className="mb-2">Uploaded Files</h6>
            <ListGroup className="mb-3">
              {uploadedFiles.map((file) => (
                <ListGroup.Item 
                  key={file.id}
                  className="d-flex justify-content-between align-items-center"
                  style={{ paddingLeft: "10px" }}
                >
                  {/* Left side: File Icon + Name */}
                  <div className="d-flex align-items-center flex-grow-1">
                    {getFileIcon(file?.mimeType)}
                    <OverlayTrigger
                      placement="top"
                      overlay={<Tooltip>{file?.originalName}</Tooltip>}
                    >
                      <span className="ms-2">{formatFileName(file?.originalName)}</span>
                    </OverlayTrigger>
                  </div>

                  {/* Right side: Actions */}
                  <div className="d-flex align-items-center">
                    {isProjectAttachmentDownloading[file?.id] ? (
                      <Spinner
                        animation="border"
                        className="me-2"
                        style={{ width: '1rem', height: '1rem' }}
                        size="sm"
                      />
                    ) : (
                      <IconArrowDown
                        size={20}
                        className="me-2 icon-eye"
                        onClick={() => handleFileDownload(file)}
                        style={{ cursor: "pointer" }}
                      />
                    )}
                    {isProjectAttachmentDeleteLoading[file?.id] ? (
                      <Spinner
                        animation="border"
                        className="me-2"
                        style={{ width: '1rem', height: '1rem' }}
                        size="sm"
                      />
                    ) : (
                      <Button 
                        variant="outline-danger"
                        size="sm"
                        onClick={(e) => removeUploadedFile(e, file)}
                        aria-label="Remove file"
                      >
                        <IconTrash size={20} className="icon-highlight" />
                      </Button>
                    )}
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </>
        )}
        
        {/* Files currently uploading */}
        {attachments.length > 0 && (
          <>
            <h6 className="mb-2">Files Uploading</h6>
            <ListGroup className="mb-3">
              {attachments.map((file) => (
                <ListGroup.Item 
                  key={file.id}
                  className="d-flex justify-content-between align-items-center"
                >
                  <div className="d-flex align-items-center flex-grow-1">
                    {getFileIcon(file.mimeType)}
                    <OverlayTrigger
                      placement="top"
                      overlay={<Tooltip>{file.name}</Tooltip>}
                    >
                      <span className="ms-2">{formatFileName(file.name)}</span>
                    </OverlayTrigger>
                  </div>
                  
                  {/* Progress bar */}
                  {uploadProgress[file.id] !== undefined && (
                    <div className="d-flex align-items-center">
                      <Spinner
                        animation="border"
                        className="me-2"
                        style={{ width: '1rem', height: '1rem' }}
                        size="sm"
                      />
                    </div>
                  )}
                  
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={() => removeFile(file)}
                    aria-label="Remove file"
                    disabled={uploading}
                  >
                    <IconTrash size={16} />
                  </Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </>
        )}
        
        {/* File upload area */}
        <div
          className={`border rounded p-4 text-center ${dragActive ? 'border-primary bg-light' : 'border-dashed'}`}
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleChange}
            style={{ display: 'none' }}
            accept={allowedFileTypes.join(',')}
          />
          
          <IconUpload size={36} className="text-primary mb-2" />
          <p className="mb-1">Drop files here to upload</p>
          <p className="text-muted small mb-2">or</p>
          <Button 
            variant="outline-primary" 
            onClick={openFileDialog}
            disabled={uploading || (attachments.length + uploadedFiles.length) >= maxFileCount}
          >
            Browse Files
          </Button>
        </div>
      </CustomCardBody>
    </CustomCard>
  );
};

export default AttachmentFeature;