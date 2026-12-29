import Modal from "@aio/components/Modal";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createForm } from "../../actions/formBuilder.action";
import Input from "@aio/components/Input";
import ActionButton from "@aio/components/ActionButton";
import { AiOutlinePlusCircle } from "react-icons/ai";
import HeaderSection from "@aio/components/HeaderSection";
import { Toaster, toast } from "sonner";
import Hr from "../ui/Hr";

const CreateForm = () => {
  const [formTitle, setFormTitle] = useState(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const dispatch = useDispatch();

  const handleClose = () => {
    setIsModalOpen(false);
    setFormTitle("");
  };

  function handleSubmit() {
    if (!formTitle || formTitle.trim() === "") {
      toast.warning("Please pick a title for the form");
      return;
    }
    dispatch(createForm(formTitle)).then((data) => {
      setFormTitle("");
      setIsModalOpen(false);
      toast.success("New form is created.");
    });
  }

  return (
    <>
      <HeaderSection
        heading={`Airly Forms`}
        subHeading={`You can create forms here`}
        rightItem={() => (
          <ActionButton
            onClick={() => {
              setIsModalOpen(true);
            }}
            Icon={AiOutlinePlusCircle}
            label="Create Form"
          />
        )}
      />
      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        heading={"Create New Form"}
        positiveText={"Confrim Form"}
        onSubmit={handleSubmit}
      >
        <Input
          label="Enter a title for the form"
          value={formTitle}
          placeholder="Enter form title"
          onChange={(e) => {
            setFormTitle(e.target.value);
          }}
          inputContainerStyle={{
            margin: "24px",
          }}
        />
      </Modal>
      <Hr />
      <Toaster />
    </>
  );
};

export default CreateForm;
