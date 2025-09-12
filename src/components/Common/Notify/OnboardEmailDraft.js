import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Col, Form, Modal, Row, Spinner } from "react-bootstrap";
import CustomModalTitle from "../Modal/CustomModalTitle";
import CustomModalBody from "../Modal/CustomModalBody";
import { EmailWrapper, FileUploadWrapper } from "./Wrapper";
import {
  IconDownload,
  IconPaperclip,
  IconSend2,
  IconSquareRoundedXFilled,
} from "@tabler/icons-react";
import MultiSelectCreatable from "../FormFields/MultiSelectCreatable";
import CustomTextArea from "../FormFields/CustomTextArea";
import SkeletonLoading from "../SkeletonLoading";
import { CustomSelectButton } from "../FormFields";
import { getUserId } from "../utils/localStorage";
import { errorNotify } from "../../../helpers/notifyMessage";
import FileUploader from "./FileUploader";
import handleFileExtensionIcon from "../utils/handleFileExtensionIcon";
import { useBoardingContext } from "../../../context/customerOnboardingContext/onBoardingContext";
import axios from "axios";
import { saveAs } from "file-saver";
import { getArrayToString } from "../utils";
import SkipNotificationModal from "./SkipNotificationModal";
import AttachmentFeature from "../../Projects/InformationCard/AttachementFeature";
import { useAttachmentFeature } from "../../../CustomHooks/Attachment/useAttachmentFeature";
const OnboardEmailDraft = ({
  onClose,
  notifyProducts,
  notifyProductsLoading,
  isTemplateLoading,
  loadEmailTemplate,
  apiURL,
  meta,
  productId,
  isAllProductEnable,
  productName,
}) => {
  const {
    isAttachmentProgressLoading,
    attachmentedFileCollectionData,
    uploadOnboardNotifyAttachment,
    progress,
    handleReduceElement,
    emailNotifyQuery,
    viewOnboardingData,
    isSendNotifyLoading,
    showAlert,
    setColor,
    notifySkipOnboardProducts,
    isSkipNotifyLoading,
    sendNotifyEmailDraft,
    handleValueChange,
    emailNotifyQueryOption,
  } = useBoardingContext();

  const { requestInformation, partnerInformation, contacts, ecommerceRo } =
    viewOnboardingData || {};

//     const {
//   attachments, uploadedFiles, dragActive, error, uploading, uploadProgress,
//   fileInputRef, handleDrag, handleDrop, handleChanges, openFileDialog,
//   removeFile, removeUploadedFile, handleFileDownload, handleFiles,
//   formatFileSize, formatFileName,
//   isProjectAttachmentDeleteLoading, isProjectAttachmentDownloading
// } = useAttachmentFeature({ loader:false, attachedFiles:attachmentedFileCollectionData, apiURL });

 const attachmentFeature = useAttachmentFeature({
    loader: false,
    attachedFiles: [], // Already uploaded from API
    apiURL: ()=>{},
    uploadAPIURL: "/api/onboarding/notify/upload",
    deleteAttachmentAPIURL: ()=>{},
    getAttachmentDownloadAPIURL: "api/apienrichment/notify/download",
    isDeleteAttachmentLoading: false,
    isAttachmentDownloadLoading: false,
  });

  // console.log("getUploaded",attachmentFeature?.uploadedFiles);


//   const onCloseRef = useRef(() => {}); // default to no-op

// useEffect(() => {
//   if (typeof onClose === "function") {
//     onCloseRef.current = onClose;
//   }
// }, [onClose]);

  const parseContacts = (contactsString) => {
    if (!contactsString) return [];

    return contactsString
      .split("\n")
      .map((contact) => {
        const match = contact.match(/(.*?) - (.*?) \((.*?)\)/);
        if (match) {
          const [, contactName, contactEmail, contactType] = match;
          return {
            contactName: contactName.trim(),
            contactEmail: contactEmail.trim(),
            contactType: contactType.trim(),
          };
        }
        return null;
      })
      .filter(Boolean); // Remove null values
  };
 

  const emailRegex = new RegExp(
    `^(?!-)[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$`
  );

  const [notifyProductsList, setNotifyProductsList] = React.useState(
    notifyProducts || []
  );
  const [handleAttachmentModal, setHandleAttachmentModal] =
    React.useState(false);
  const [commonSkipNotifyModal, setCommonSkipNotifyModal] =
    React.useState(false);
  const [selectedProducts, setSelectedProducts] = React.useState(
    isAllProductEnable
      ? notifyProducts?.map((id) => id.id).join()
      : meta?.productId
  );
  const [selectedProductName, setSelectedProductsName] = React.useState([]);

   // notification send query
  const [sendNotificationQuery, setSendNotificationQuery] = useState({
    mappedId: meta?.requestId,
    emailTo: getArrayToString(emailNotifyQuery?.To),
    emailCc: getArrayToString(emailNotifyQuery?.Cc),
    emailBcc: getArrayToString(emailNotifyQuery?.Bcc),
    subject: isAllProductEnable && selectedProductName?.length > 1 ? `CMA CGM APIs Onboarded for ${partnerInformation?.partner}!` : `CMA CGM ${productName || selectedProductName[0] || "Fetching..."} API Onboarding for ${partnerInformation?.partner}`,
    attachments: null,
    userId: getUserId(),
  });



  // file uploading state
  const [selectedFile, setSelectedFile] = React.useState(null);

  const productChangeTimeoutRef = useRef(null);
  
  const handleProductsChange = (name, productId, isClick) => {
    if (productId.length === 1) {
      errorNotify("At least one product must be selected for notification");
      return;
    }

    const updatedProducts = notifyProductsList.map((product) => {
      if (product.id === productId) {
        return { ...product, isDeSelected: !isClick };
      }
      return product;
    });
    setNotifyProductsList(updatedProducts);

    const enableProducts = updatedProducts.filter(
      (id) => id.isDeSelected === false || !id.isDeSelected
    );

    const getProductsIds = enableProducts.map((id) => id.id);
    const getProductsName = enableProducts.map((id) => enableProducts?.length === 1 && id.name);
    const productIds = getProductsIds.join(",");

    setSelectedProductsName(enableProducts?.length === 1 ? getProductsName : getProductsName);
    setSendNotificationQuery((prevState) => ({
      ...prevState,
      subject: isAllProductEnable && getProductsName?.length > 1 ? `CMA CGM APIs Onboarded for ${partnerInformation?.partner}!` : `CMA CGM ${getProductsName[0] || productName} API Onboarded for ${partnerInformation?.partner}`
    }))
    setSelectedProducts(productIds);

    // Clear previous timeout
    if (productChangeTimeoutRef.current) {
      clearTimeout(productChangeTimeoutRef.current);
    }
    if (productIds.length === 0) {
      errorNotify("Please select at least one product to notify.");
      return;
    } else {
      // api call after 3 seconds once products are selected.
      productChangeTimeoutRef.current = setTimeout(() => {
        apiURL({
          productId: productIds,
          requestId: meta?.requestId,
          userId: meta?.userId,
          // onClose: onCloseRef.current ||  typeof onClose === "function" ? onClose : () => {},
          onClose: ()=>{}

        });
      }, 2000);
    }
  };

  const handleUploadAttachment = () => {
    setHandleAttachmentModal((prevValue) => !prevValue);
  };



  function truncateText(text, maxLength) {
    if (text.length > maxLength) {
      return text.substring(0, maxLength) + ".."; // Truncate and add ellipsis
    }
    return text;
  }

  function getFileExtension(filePath) {
    // Use the split method to get the part after the last dot
    return filePath.split(".").pop();
  }
  const handleUploadModalClose = () => {
    setHandleAttachmentModal(false);
    attachmentFeature?.handleUploadModalClose();
    setSelectedFile(null);
  };

  const handleSentEmail = () => {
    if (!emailNotifyQuery?.To) {
      errorNotify("A recipient address is required");
      return;
    } else {
      // console.log("sendNotificationQuery", {...sendNotificationQuery,productIds: selectedProducts, attachments: attachmentFeature?.uploadedFileNotify?.map((file) => file.filepath).join(",") || null});
      // console.log("load subject",sendNotificationQuery?.subject, sendNotificationQuery?.subject?.includes("undefined"));
      if(sendNotificationQuery?.subject?.includes("undefined") || sendNotificationQuery?.subject?.includes("Fetching...")){
        errorNotify("Subject is not valid, please select products properly");
        return;
      }else{
        // console.log("send notify api called");
        sendNotifyEmailDraft({
          ...sendNotificationQuery,
          productIds: selectedProducts,
          attachments: attachmentFeature?.uploadedFileNotify?.map((file) => file.filepath).join(",") || null,
        },meta,()=>{onClose()});
      }
    }
  };

  const handleChange = (e, action) => {
    const name = action?.name;
    let value = e;
    if (action?.action === "select-option") {
      if (value?.length > 1) {
        value?.forEach((obj) => {
          handleValueChange(obj, { ...action, name: name });
        });
      } else {
        // console.log("handleChange:",e,action,sendNotificationQuery);
        const getValue =
          Array.isArray(e) && value.length > 0 ? value[0] : value;
        if (Array.isArray(getValue) && value.length === 0) {
          // handleValueChange(null, { ...action, name: name });
          return;
        } else {
          handleValueChange(getValue, { ...action, name: name });
        }
      }
    } else {
      handleValueChange(value, { ...action, name: name });
    }
  };

  useEffect(() => {
    // if (attachmentedFileCollectionData) {
    //   setSelectedFile(null);
    //   setHandleAttachmentModal(false);
    //   const filePathString = attachmentedFileCollectionData
    //     .map((obj) => obj.filepath)
    //     .join(",");
    //   setSendNotificationQuery((prevState) => ({
    //     ...prevState,
    //     attachments: filePathString,
    //   }));
    // }
    if (emailNotifyQuery) {
      setSendNotificationQuery((prevState) => ({
        ...prevState,
        emailTo: getArrayToString(emailNotifyQuery?.To),
        emailCc: getArrayToString(emailNotifyQuery?.Cc),
        emailBcc: getArrayToString(emailNotifyQuery?.Bcc),
      }));
    }

    // if (!isTemplateLoading && showAlert) {
    //   if (setColor === "red") {
    //     // onClose();
    //   }
    // }
    // if(isTemplateLoading === false && showAlert){
    //   // close modal using
    //   onClose();
    // }
  }, [attachmentedFileCollectionData, emailNotifyQuery]);
// console.log("attachmentFeature?.uploadedFiles",attachmentFeature);
  useEffect(() => {
    if (Object.keys(emailNotifyQuery).length === 0) {
      const getTechnicalEmailId = parseContacts(contacts)
        .filter((contact) => contact.contactType === "Technical")
        ?.map((id) => id?.contactEmail);
      if (!emailNotifyQuery?.To && getTechnicalEmailId?.length > 0) {
        getTechnicalEmailId?.forEach((email) => {
          handleValueChange(
            { label: email, value: email },
            { action: "select-option", name: "To" }
          );
        });
      }
      if (ecommerceRo?.roContactEmail) {
        handleValueChange(
          {
            label: ecommerceRo?.roContactEmail,
            value: ecommerceRo?.roContactEmail,
          },
          { action: "select-option", name: "Cc" }
        );
      }
      handleChange(
        {
          label: `ho.api-ecommerce@cma-cgm.com`,
          value: `ho.api-ecommerce@cma-cgm.com`,
        },
        { action: "select-option", name: "Cc" }
      );
    }
  }, []);

  const handleSkipNotifyAPI = () => {
    // console.log("skip notify api called",{...meta,productId:productId});
    notifySkipOnboardProducts({...meta,productId: productId},onClose);
  };

  useEffect(() => {
    setNotifyProductsList(notifyProducts);
    if (isAllProductEnable) {
      setSelectedProducts(notifyProducts?.map((id) => id.id).join());
      const names = notifyProducts?.map((id) => id.name);
      setSelectedProductsName(names);
      if(notifyProducts?.length === 1){
        setSendNotificationQuery((prevState) => ({
          ...prevState,
          subject: `CMA CGM ${notifyProducts[0]?.name} API Onboarded for ${partnerInformation?.partner}`
        }));
      }else{
        setSendNotificationQuery((prevState) => ({
          ...prevState,
          subject: `CMA CGM APIs Onboarded for ${partnerInformation?.partner}`
        }));
      }
    } else {
      setSelectedProducts(meta?.productId);
    }
    handleReduceElement("setColor","")
    handleReduceElement("showAlert",false)

  }, [notifyProducts]);
  return (
    <>
      {commonSkipNotifyModal && (
        <SkipNotificationModal
          show={commonSkipNotifyModal}
          onHide={() => setCommonSkipNotifyModal(false)}
          productName={partnerInformation?.partner}
          onConfirm={() => {
            handleSkipNotifyAPI();
          }}
          isLoading={isSkipNotifyLoading}
        />
      )}
      {handleAttachmentModal && (
        <Modal
          onClose={handleUploadModalClose}
          show
          className="modal-small"
          centered
        >
          <CustomModalTitle
            title={"UPLOAD FILE"}
            redirectFun={handleUploadModalClose}
          />
          <CustomModalBody>
            {/* <FileUploader
              selectedFile={attachments}
              handleFileChange={handleFiles}
              handleAttachments={handleAttachments}
              removeUpload={removeFile}
              getFileExtension={getFileExtension}
              handleFileExtensionIcon={handleFileExtensionIcon}
              truncateText={truncateText}
              progress={progress}
              isAttachmentProgressLoading={isAttachmentProgressLoading}
            /> */}
             <FileUploader {...attachmentFeature} handleUploadModalClose={handleUploadModalClose}  />
          </CustomModalBody>
        </Modal>
      )}
      <Modal show onHide={onClose} className="modal-lg">
        <CustomModalTitle title={"NOTIFY DRAFT"} redirectFun={onClose} />
        <CustomModalBody>
          <EmailWrapper>
            <Row>
              <Col xs={1}></Col>
              <Col xs={1}>
                <div className="send-icon-wrapper">
                  <Button
                    variant="primary"
                    className="send-icon"
                    onClick={() => handleSentEmail()}
                    disabled={
                      notifyProductsLoading ||
                      isTemplateLoading ||
                      isSendNotifyLoading
                    }
                  >
                  <div>
                      {isSendNotifyLoading ? 
                      <div className="px-1">
                        <Spinner size="lg" />
                       </div>
                      :
                      <IconSend2 size={28} />
                      }
                  </div>
                    <h1>SEND</h1>
                  </Button>
                </div>
              </Col>
              <Col xs={9} style={{ marginLeft: "3%" }}>
                <Row>
                  <Col xs={1}>
                    <div className="mt-3">
                      <h6>To</h6>
                    </div>
                  </Col>
                  <Col xs={10}>
                    <MultiSelectCreatable
                      defaultValue={
                        emailNotifyQueryOption?.To.length > 0
                          ? emailNotifyQueryOption?.To
                          : null
                      }
                      validated={
                        emailRegex.test(
                          getArrayToString(emailNotifyQuery?.To)
                        ) && emailNotifyQuery?.To?.length > 0
                      }
                      handleChange={handleChange}
                      name={"To"}
                    />
                  </Col>
                </Row>
                <Row>
                  <Col xs={1}>
                    <div className="mt-3">
                      <h6>Cc</h6>
                    </div>
                  </Col>
                  <Col xs={10}>
                    <MultiSelectCreatable
                      defaultValue={
                        emailNotifyQueryOption?.Cc.length > 0
                          ? emailNotifyQueryOption?.Cc
                          : null
                      }
                      validated={
                        emailRegex.test(
                          getArrayToString(emailNotifyQuery?.Cc)
                        ) && emailNotifyQuery?.Cc?.length > 0
                      }
                      handleChange={handleChange}
                      name={"Cc"}
                    />
                  </Col>
                </Row>
                <Row>
                  <Col xs={1}>
                    <div className="mt-3">
                      <h6>Bcc</h6>
                    </div>
                  </Col>
                  <Col xs={10}>
                    <MultiSelectCreatable
                      defaultValue={
                        emailNotifyQueryOption?.Bcc.length > 0
                          ? emailNotifyQueryOption?.Bcc
                          : null
                      }
                      validated={
                        emailRegex.test(
                          getArrayToString(emailNotifyQuery?.Bcc)
                        ) && emailNotifyQuery?.Bcc?.length > 0
                      }
                      handleChange={handleChange}
                      name={"Bcc"}
                    />
                  </Col>
                </Row>
              </Col>
            </Row>
            <Row>
              <Col xs={1}></Col>
              <Col xs={1} className="mt-0">
                <div
                  className="skip-icon"
                  style={{
                    visibility: isAllProductEnable ? "hidden" : "visible",
                  }}
                >
                  <Button
                    variant="warning"
                    size="md"
                    disabled={
                      notifyProductsLoading ||
                      isTemplateLoading ||
                      isSendNotifyLoading
                    }
                    data-bs-toggle="tooltip"
                    onClick={() => setCommonSkipNotifyModal(true)}
                    data-bs-placement="bottom"
                    title={"Skip Notify"}
                  >
                    <span className="mx-1">SKIP</span>
                  </Button>
                </div>

                <div className="attach-icon">
                  <Button
                    variant="primary"
                    size="md"
                    disabled={
                      notifyProductsLoading ||
                      isTemplateLoading ||
                      isSendNotifyLoading
                    }
                    data-bs-toggle="tooltip"
                    onClick={handleUploadAttachment}
                    data-bs-placement="bottom"
                    title={"Add Attachments"}
                  >
                    <span>
                      <IconPaperclip
                        size={28}
                        className="paper-clip-rotate mx-1"
                      />
                    </span>
                  </Button>
                </div>
              </Col>
              <Col xs={9} className="subject-header">
                <CustomTextArea
                  name={"Subject"}
                  handleChange={handleChange}
                  readOnly={true}
                  actAs={"textarea"}
                  data={isAllProductEnable && selectedProductName?.length > 1 ? `CMA CGM APIs Onboarded for ${partnerInformation?.partner}!` : `CMA CGM ${productName || selectedProductName[0]} API Onboarded for ${partnerInformation?.partner}`}
                  // data={`Onboarding Completed for !`}
                  validated={null}
                />
              </Col>
            </Row>
            <Row className="mt-3">
              <Col xs={1}></Col>
              {/* {attachmentedFileCollectionData?.map((file, index) => {
                return (
                  <>
                    <Col xs={4}>
                      {/* {`${handleFileExtensionIcon(file.fileExtension)} ${file.fileName}.${file.fileExtension}`}
                      <Card
                        className="px-3 pb-2 pt-2"
                        style={{
                          backgroundColor: "#CCCCCC",
                          border: "2px solid lightgrey",
                          cursor: "pointer",
                        }}
                        key={index}
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${file.fileName}`}
                      >
                        <div
                          className="row d-flex justify-content-between"
                          style={{ alignItems: "center" }}
                        >
                          <div className="col-auto">
                            {handleFileExtensionIcon(file.fileExtension)}
                            <div
                              className="top-0 end-0 me-1"
                              style={{
                                cursor: "pointer",
                                position: "absolute",
                              }}
                              onClick={() => handleDelete(index)}
                            >
                              <IconSquareRoundedXFilled size={15} fill="red" />
                            </div>
                          </div>
                          <div className="col">
                            <span key={file.filepath}>
                              <i>
                                {truncateText(file.fileName, 3)}.
                                {file.fileExtension}
                              </i>
                            </span>
                          </div>
                          <div
                            className="col-auto"
                            style={{ marginRight: "10px" }}
                            onClick={() => handleDownload(file.filepath)}
                          >
                            <IconDownload
                              color="#04246A"
                              className="icon-eye"
                              size={18}
                            />
                          </div>
                        </div>
                      </Card>
                    </Col>
                  </>
                );
              })} */}
                    <Col xs={10}>
                     <Row>

              {attachmentFeature?.uploadedFileNotify.map((file, index) => {
                 return (
                  <>
                   <Col key={index} xs={4}>
                      {/* {`${handleFileExtensionIcon(file.fileExtension)} ${file.fileName}.${file.fileExtension}`} */}
                      <Card
                        className="px-3 pb-2 pt-2"
                        style={{
                          backgroundColor: "#CCCCCC",
                          border: "2px solid lightgrey",
                          cursor: "pointer",
                        }}
                        key={index}
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title={`${file.fileName}`}
                      >
                        <div
                          className="row d-flex justify-content-between"
                          style={{ alignItems: "center" }}
                        >
                          <div className="col-auto">
                            {handleFileExtensionIcon(file.fileExtension)}
                            <div
                              className="top-0 end-0 me-1"
                              style={{
                                cursor: "pointer",
                                position: "absolute",
                              }}
                              onClick={() => attachmentFeature?.removeNotifyFile(file)}
                            >
                              <IconSquareRoundedXFilled size={15} fill="red" />
                            </div>
                          </div>
                          <div className="col">
                            <span key={file.filepath}>
                              <i>
                                {truncateText(file.fileName, 3)}.
                                {file.fileExtension}
                              </i>
                            </span>
                          </div>
                          <div
                            className="col-auto"
                            style={{ marginRight: "10px" }}
                            onClick={() => attachmentFeature?.handleFileDownload(file.filepath)}
                          >
                            <IconDownload
                              color="#04246A"
                              className="icon-eye"
                              size={18}
                            />
                          </div>
                        </div>
                      </Card>
                   </Col>
                  </>
                )
              })}
                     </Row>
                    </Col>
              <Col xs={1}></Col>
            </Row>
            {isAllProductEnable && (
              <Row className="d-flex mt-3">
                <Col xs={1}></Col>
                <Col xs={10}>
                  <h6 className="mt-2">PRODUCTS</h6>
                  {notifyProductsLoading ? (
                    <>
                      <SkeletonLoading
                        count={2}
                        height={17}
                        width={"80%"}
                        style={{ marginTop: "10px" }}
                        baseColor={"#f1f0f0"}
                        highlightColor={"#e1e0e0"}
                      />
                    </>
                  ) : (
                    <>
                      <Col className={`d-flex gap-3 flex-wrap mt-2 ${[1,2,4,5,7,8].includes(notifyProducts) ? "justify-content-center": 'justify-content-start'}`}>
                        {notifyProducts?.map((product, index) => {
                          return (
                            <>
                              <span
                                key={product?.id || index}
                                className="d-flex"
                                // style={{ flex: "0 0 33.33%", maxWidth: "33.33%" }}
                              >
                                <CustomSelectButton
                                  item={product}
                                  name={index}
                                  handleChange={handleProductsChange}
                                  isLastElement={notifyProducts?.length === 1 || selectedProducts?.split(",").length === 1}
                                  errorMsg={()=>{
                                    errorNotify("At least need one product to notify")
                                  }}
                                />
                              </span>
                            </>
                          );
                        })}
                      </Col>
                    </>
                  )}
                </Col>
              </Row>
            )}
            <Row className="mt-5">
              <Col xs={1}></Col>
              <Col xs={4}>
                {isTemplateLoading || notifyProductsLoading ? (
                  <div style={{ marginLeft: "-14px" }}>
                    <SkeletonLoading count={1} height={700} width={638} />
                  </div>
                ) : (
                  <div style={{ marginLeft: "-14px" }}>
                    <div
                      style={{ width: "100%" }}
                      dangerouslySetInnerHTML={{ __html: loadEmailTemplate }}
                    ></div>
                  </div>
                )}
              </Col>
              <Col xs={3}></Col>
            </Row>
          </EmailWrapper>
        </CustomModalBody>
      </Modal>
    </>
  );
};

export default OnboardEmailDraft;
