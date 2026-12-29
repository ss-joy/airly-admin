import HeaderSection from "@aio/components/HeaderSection";
import SectionLarge from "@aio/components/SectionLarge";
import React, { useEffect, useMemo, useState } from "react";
import ActionButton from "@aio/components/ActionButton";
import { AiOutlinePlusCircle } from "react-icons/ai";
import Input from "@aio/components/Input";
import Modal from "@aio/components/Modal";
import Select from "react-select";
import PopupAlert from "@aio/components/PopupAlert";
import { useDispatch } from "react-redux";
import { addCareer, addNewSkill, getSkills } from "src/actions";
import { useSelector } from "react-redux";

const SkillList = ({ skillsList }) => {
  const [addedSkill, setAddedSkill] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const dispatch = useDispatch();

  const handleClose = () => {
    setIsModalOpen(false);
  };

  const handleShowAlert = () => {
    setShowAlert(true);
  };

  const handleCloseAlert = () => {
    setShowAlert(false);
  };

  const handleSubmit = (e) => {
    if (!addedSkill) {
      setSubmitError("Fill the from properly");
      handleShowAlert();
    } else {
      e.preventDefault();
      dispatch(addNewSkill(addedSkill));
      setAddedSkill("")
    }
  };

  return (
    <>
      <HeaderSection
        heading={`Skills`}
        subHeading={`View available skills`}
        rightItem={() => (
          <ActionButton
            onClick={() => {
              setIsModalOpen(true);
            }}
            Icon={AiOutlinePlusCircle}
            label="Add a new skill"
          />
        )}
      />
      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        heading={"Create New Portfolio"}
        positiveText={"Save Changes"}
        onSubmit={handleSubmit}
      >
        <div>
          <Input
            inputContainerStyle={{ padding: "15px 30px" }}
            type="text"
            placeholder="Add new Skill"
            onChange={(e) => setAddedSkill(e.target.value)}
            name="Add new Skill"
            label={"Name of the skill"}
            value={addedSkill}
          />
          <div
            style={{
              padding: "20px 30px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <p>Current available skills</p>
            <div
              style={{
                display: "flex",
                gap: "4px",
                flexWrap: "wrap",
              }}
            >
              {skillsList.map((skill, id) => {
                return (
                  <div
                    key={id}
                    style={{
                      border: "2px solid #7b7be6",
                      padding: "4px",
                      borderRadius: "4px",
                    }}
                  >
                    {skill.skill_name}
                  </div>
                );
              })}
            </div>
          </div>

          {showAlert && (
            <PopupAlert
              message={submitError}
              onClose={handleCloseAlert}
              color="red"
            />
          )}
        </div>
      </Modal>
    </>
  );
};

export default SkillList;
