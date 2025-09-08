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
      typology: [],
      // status: "",
      environment: meta?.env,
      userId: meta.userId,
    },
  });
  const clientType = watch("typology");
  // const clientStatus = watch("status");

  const onSubmit = (formData) => {
    const { status, ...rest } = formData;

    const typologyString = Array.isArray(formData?.typology)
      ? formData.typology
      : formData.typology.split(",") || [];

    apiURL(meta?.requestId, { ...rest, typology: typologyString }, () =>
      setCockpitEditForm(false)
    );
  };

  // Set default values once data and options are available
  const handleSelectChange = (field, selectedOption) => {
    if (field === "typology") {
      console.log("selectedOption", selectedOption?.value);
      if (selectedOption?.value?.toLowerCase() === "b2b") {
        // normalize all to lowercase before filtering
        const typologies = data?.typologies || [];

        // remove "community" regardless of case
        // const filtered = without(typologies, "Community");
        // add b2b back
        // const removeCommunityType = [...filtered, "B2b"];
        // filter out "community" regardless of case
        const filtered = typologies?.filter(
          (t) => t.toLowerCase() !== "community"
        );

        // add back "B2b" only if b2b was selected
        const removeCommunityType =
          selectedOption?.value?.toLowerCase() === "b2b"
            ? [...filtered, "B2b"]
            : filtered;
        console.log("filtered", filtered, removeCommunityType);

        setValue(field, removeCommunityType);
      }
    } else {
      setValue(field, selectedOption?.value || "");
    }
  };

  useEffect(() => {
    if (data) {
      reset({
        businessPartnerCode: bpCode || "",
        applicativePartnerCode: apCode || "",
        // typology: [...data.typologies || ""],
        typology: data.typologies,
        environment: meta?.env,
        userId: meta.userId,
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
              <label>Business Partner Code</label>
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
              <label>Applicative Partner Code</label>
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
                // value={
                //   data?.typologies?.includes("community")
                //     ? { value: "community", label: "Community" }
                //     : data?.typologies?.includes("b2b") ||
                //       data?.typologies?.includes("B2b")
                //     ? { value: "b2b", label: "B2b" }
                //     : clientTypeOptions.find((opt) => opt.value === clientType)
                // }
                value={(() => {
                  const typologies = watch("typology") || [];
                  if (typologies.some((t) => t.toLowerCase() === "community")) {
                    return { value: "community", label: "Community" };
                  }
                  if (typologies.some((t) => t.toLowerCase() === "b2b")) {
                    return { value: "b2b", label: "B2b" };
                  }
                  return null;
                })()}
                // defaultValue={
                //   data?.typologies?.includes("community") ||
                //   data?.typologies?.includes("Community")
                //     ? { value: "community", label: "Community" }
                //     : data?.typologies?.includes("b2b") ||
                //       data?.typologies?.includes("B2b")
                //     ? { value: "b2b", label: "B2b" }
                //     : clientTypeOptions.find((opt) => opt.value === clientType)
                // }
                
                // value={watch("typology")}

                isMulti={false}
                onChange={(selected) =>
                  handleSelectChange("typology", selected)
                }
                isDisabled={
                  data?.typologies.includes("B2b") ||
                  data?.typologies.includes("b2b")
                }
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
                Update
                {isLoading && (
                  <div className="mx-2">
                    <Spinner animation="border" size="sm" />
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
