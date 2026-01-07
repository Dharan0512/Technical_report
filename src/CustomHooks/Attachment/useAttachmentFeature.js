import { useState, useRef, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import { errorNotify, successNotify } from "../../helpers/notifyMessage";
import { getUserId } from "../../components/Common/utils/localStorage";
import { axiosInstance } from "../../api/common/common";
import axios from "axios";
import { saveAs } from "file-saver";

export const useAttachmentFeature = ({ loader=false, attachedFiles, apiURL, uploadAPIURL, deleteAttachmentAPIURL, isDeleteAttachmentLoading,getAttachmentDownloadAPIURL,isAttachmentDownloadLoading, }) => {

  const [attachments, setAttachments] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadedFileNotify, setUploadedFileNotify] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);
  const { id } = useParams();

  // Config
  const maxFileSize = 100 * 1024 * 1024; // 6MB
  const maxTotalSize = 25 * 1024 * 1024; // 25MB
  const maxFileCount = 10;
  const allowedFileTypes = [
    "application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "image/jpeg", "image/png", "text/csv", "text/plain",
    "application/vnd.ms-outlook", "message/rfc822", "application/edi-x12", "application/edifact", "application/json", "msg", "application/x-zip-compressed", "application/zip", "application/x-yaml","text/yaml","yaml"
  ];

  // // Fetch already uploaded files
  // useEffect(() => {
  //   if (attachedFiles && Array.isArray(attachedFiles)) {
  //     setUploadedFiles(attachedFiles);
  //   }
  // }, [attachedFiles]);

  // ✅ Validation
  const validateFile = (file) => {
    const extension = file.name.split('.').pop().toLowerCase();
    // console.log("extension",extension);
    if (!allowedFileTypes.includes(file?.type || extension)) return `File type ${file.type} not allowed`;
    if (file.size > maxFileSize) return `File size exceeds ${formatFileSize(maxFileSize)}`;
    if (attachments.some(att => att.name === file.name)) return `File ${file.name} already in queue`;
    if (uploadedFiles.some(up => up.originalName === file.name)) return `File ${file.name} already uploaded`;
    return null;
  };

  // Helpers
  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatFileName = (name) => {
    if (!name) return "";
    const maxLength = 9;
    return name.length > maxLength ? name.substring(0, maxLength) + "..." : name;
  };

  // ✅ Drag & Drop
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  }, []);

  const handleChanges = (e) => {
    e.preventDefault();
    if (e.target.files?.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
    e.target.value = "";
    e.stopPropagation();
  };

  const openFileDialog = () => fileInputRef.current?.click();

  // ✅ File Processing
  const handleFiles = (files) => {
    // console.log("handleFiles",files);
    setError("");
    if (uploadedFiles.length + files.length > maxFileCount) {
      setError(`Cannot upload more than ${maxFileCount} files`);
      return;
    }
    const totalSize = files.reduce((sum, f) => sum + f.size, 0);
    if (totalSize > maxTotalSize) {
      setError(`Total size exceeds ${formatFileSize(maxTotalSize)}`);
      return;
    }

    let validFiles = [];
    for (const file of files) {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      validFiles.push({
        rawFile: file,
        id: `${file.name}-${Date.now()}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        uploadedAt: new Date(),
        status: "pending"
      });
    }

    setAttachments(validFiles);
    setTimeout(() => uploadFilesDirectly(validFiles), 0);
    // console.log("handleFiles close",validFiles);
  };

  // ✅ File Actions
  const removeFile = (file) => {
    // console.log("removeFile",file);
    setAttachments(prev => prev.filter(f => f.fileName !== file.fileName));
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[file.fileName];
      return newProgress;
    });
    setUploadedFiles(prev => prev.filter(f => f.fileName !== file?.fileName));
    setError("");
  };

  const removeNotifyFile = (file) => {
    setAttachments(prev => prev.filter(f => f.fileName !== file.fileName));
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[file.fileName];
      return newProgress;
    });
    // setUploadedFileNotify(prev => {
    //   const newProgress = { ...prev };
    //   delete newProgress[file.fileName];
    //   return newProgress;
    // });
    setUploadedFileNotify(prev => prev.filter(f => f.fileName !== file?.fileName));
    setUploadedFiles(prev => prev.filter(f => f.fileName !== file?.fileName));
    setError("");
  };

  const removeUploadedFile = async (e, file) => {
    e.preventDefault();
    try {
      await deleteAttachmentAPIURL({
        requestId: id,
        userId: getUserId(),
        attachmentId: file?.id,
        fileName: file?.originalName
      });
      setUploadedFiles(prev => prev.filter(f => f.fileName !== file?.fileName));

      successNotify(`File ${file?.fileName} deleted`);
    } catch (err) {
      errorNotify(`Failed to remove file: ${err.message}`);
    }
  };

  // const handleFileDownload = (file) => {
  //   getAttachmentDownloadAPIURL({
  //     requestId: id,
  //     userId: getUserId(),
  //     fileName: file?.fileName,
  //     // attachmentId: file?.id
  //   });
  // };

    const handleFileDownload = async (filePath) => {
    try {
      const response = await 
        axiosInstance.get(getAttachmentDownloadAPIURL,
        {
          responseType: "blob",
          params: {
            fileName: filePath,
          },
        }
      );

      const contentType = response.headers["content-type"];
      const fileName = filePath.split("/")[filePath.split("/").length - 1];
      saveAs(response.data, fileName);
    } catch (error) {
      console.error("Error downloading POL-POD Excel file:", error);
      // Assuming error.response.data is a blob
      const reader = new FileReader();
      reader.onload = function () {
        const text = reader.result; // This will be the blob data as a string

        const jsonError = JSON.parse(text);
        errorNotify(jsonError.errors[0]);
      };
      reader.readAsText(error.response.data);
    }
  };

  // ✅ Upload
  const uploadFilesDirectly = async (files) => {
    if (!files?.length) return;
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("requestId", id);
      formData.append("userId", getUserId());

      let initialProgress = {};
      files.forEach(file => {
        formData.append("files", file.rawFile);
        initialProgress[file.id] = 0;
      });
      setUploadProgress(initialProgress);

      const response = await axiosInstance.post(
        uploadAPIURL,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
          crossdomain: true,
          onUploadProgress: (e) => {
            const percent = Math.round((e.loaded * 100) / e.total);
            let newProgress = {};
            files.forEach(file => newProgress[file.id] = percent);
            setUploadProgress(newProgress);
          }
        }
      );

      if (response?.status === 200) {
        setAttachments([]);
        successNotify(`${files.length} file(s) uploaded successfully`);
        // apiURL({ requestId: id, userId: getUserId() });

        if (response.data) {
          // const newUploaded = response.data.map(f => ({
          //   id: f.apiResponse?.id || `${f.originalName}-${Date.now()}`,
          //   originalName: f.originalName,
          //   size: f.size,
          //   mimeType: f.mimeType,
          //   uploadedAt: new Date()
          // }));
          const newUploaded = response.data;
          // console.log("newUploaded",newUploaded);
          // setAttachments(prev => [...prev, ...newUploaded]);
          setUploadedFiles(prev => [...prev, ...newUploaded]);
        }
      }

      setAttachments([]);
      setUploadProgress({});
      if (response.data.failed?.length) {
        setError(`${response.data.failed.length} files failed to upload`);
      }
    } catch (err) {
      setError(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  const uploadFilesToNotify = ()=>{
    // setUploadedFiles(prev => [...prev,...attachments]);
    setUploadedFileNotify(prev => [...prev,...uploadedFiles]);
  }

  const handleUploadModalClose = ()=>{
    setAttachments([]);
    setError("");
    setUploadProgress({});
    setUploadedFiles([]);

  }

  return {
    // States
    attachments, uploadedFiles, uploadedFileNotify, dragActive, error, uploading, uploadProgress,
    fileInputRef,

    // Handlers
    handleDrag, handleDrop, handleChanges, openFileDialog,
    handleFiles, removeFile, removeUploadedFile, handleFileDownload,uploadFilesToNotify,handleUploadModalClose,
    // Helpers
    formatFileSize, formatFileName, removeNotifyFile,

    // Context flags
    isDeleteAttachmentLoading, isAttachmentDownloadLoading
  };
};
