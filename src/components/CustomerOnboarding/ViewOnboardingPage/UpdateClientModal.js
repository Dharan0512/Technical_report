import { useForm } from "react-hook-form";
import { Controller } from "react-hook-form";
import Select from "react-select";
import { useEffect } from "react";

import { Button, Form, Spinner } from "react-bootstrap";
import CustomModal from "../../Common/Modal/CustomModal";
import CustomModalBody from "../../Common/Modal/CustomModalBody";
import CustomModalTitle from "../../Common/Modal/CustomModalTitle";
import { without } from "lodash";
import { customStyles } from "../../Common/Filters/CustomStyles";

const UpdateClientModal = ({
  cockpitEditForm,
  setCockpitEditForm,
  handleCockpitModalPRD,
  clientTypeOptions,
  data,
  meta,
  bpCode,
  apCode,
  clientStatusOptions,
  apiURL,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      businessPartnerCode: "",
      applicativePartnerCode: "",
      typology: "",
      // status: "",
      environment:meta?.env,
      userId:meta.userId
    },
  });
  const clientType = watch("typology");
  // const clientStatus = watch("status");


  const onSubmit = (formData) => {

 
    console.log("Form Submitted:", formData);


    apiURL(meta?.requestId,{...formData,typology:formData?.typology?.split(",")},() => setCockpitEditForm(false))
  };

  // Set default values once data and options are available
  const handleSelectChange = (field, selectedOption) => {
    console.log("field",field,selectedOption);
    if(field === "typology"){
      if(selectedOption?.value === "b2b"){
        const removeCommunityType = without(data?.typologies,"community")
        setValue(field,[selectedOption?.value,...removeCommunityType] || [])
      }
    }else{
      setValue(field, selectedOption?.value || "");
    }
  };

  useEffect(() => {
    if (data) {
      reset({
        businessPartnerCode: bpCode || "",
        applicativePartnerCode: apCode || "",
        // typology: [...data.typologies || ""],
        typology: data.typologies[0],
        status: data.status || "",
        environment:meta?.env,
        userId:meta.userId
      });
    }
  }, [data, reset]);

  return (
    cockpitEditForm && (
      <CustomModal
        show
        onHide={handleCockpitModalPRD}
        style={{ margin: "auto 0" }}
        centered
        className="modal-sm"
      >
        <CustomModalTitle
          title={"Update Client"}
          redirectFun={() => setCockpitEditForm(false)}
        />
        <CustomModalBody>
          <Form onSubmit={handleSubmit(onSubmit)}>
            {/* BP Code */}
            <div className="mb-3">
              <label>
                Business Partner Code 
              </label>
              <input
                type="text"
                
                disabled
                className="form-control"
                defaultValue={bpCode}
                value={bpCode}
                {...register("businessPartnerCode", { required: false })}
              />
            </div>

            {/* AP Code */}
            <div className="mb-3">
              <label>
                Applicative Partner Code
              </label>
              <input
                type="text"
                disabled
                className="form-control"
                defaultValue={apCode}
                value={apCode}
                {...register("applicativePartnerCode", { required: false })}
              />
            </div>

            {/* Client Type */}
            <div className="mb-3">
              <label>
                Client Type <span style={{ color: "red" }}>*</span>
              </label>
              <Select
                options={clientTypeOptions}
                value={clientTypeOptions.find(
                  (opt) => opt.value === clientType
                )}
                onChange={(selected) =>
                  handleSelectChange("typology", selected)
                }
                isDisabled={clientTypeOptions.find(
                  (opt) => opt.value === "b2b" || opt.value === "B2b"
                )}
                placeholder="Select Client Type"
                styles={customStyles}
              />
              {errors.clientType && (
                <small className="text-danger">Required</small>
              )}
            </div>

            {/* Client Status */}
            {/* <div className="mb-3">
              <label>
                Client Status <span style={{ color: "red" }}>*</span>
              </label>
              <Select
                options={clientStatusOptions}
                value={clientStatusOptions.find(
                  (opt) => opt.value === clientStatus
                )}
                isDisabled={data?.status === "Active"}
                onChange={(selected) =>
                  handleSelectChange("status", selected)
                }
                placeholder="Select Client Status"
              />
              {errors.clientStatus && (
                <small className="text-danger">Required</small>
              )}
            </div> */}
            <div className="text-center">
            <Button type="submit" className="btn btn-primar">
              Submit
              {isLoading && (
                <div className="mx-2">
                <Spinner animation="border" size="sm"/>
                </div>
              )}
            </Button>
            </div>
          </Form>
        </CustomModalBody>
      </CustomModal>
    )
  );
};

export default UpdateClientModal;
