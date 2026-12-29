import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import Select from "react-select";
import { AiOutlinePlusCircle } from "react-icons/ai";
import dynamic from "next/dynamic";
const ReactQuillComponent = dynamic(
  () => import("../../components/rich-text-editor/ReactQuillComponent"),
  {
    ssr: false,
  }
);
import { format, parse, isBefore } from "date-fns";

import HeaderSection from "@aio/components/HeaderSection";
import ActionButton from "@aio/components/ActionButton";
import Input from "@aio/components/Input";
import Modal from "@aio/components/Modal";
import PopupAlert from "@aio/components/PopupAlert";
import {
  addCareer,
  getCareers,
  getCareersForAdminView,
  getSkills,
} from "src/actions";
import SkillList from "src/components/careers/SkillList";
import CareerList from "src/components/careers/CareerList";
import Label from "@aio/components/Label";

const CareerPage = () => {
  const [title, setTitle] = useState("");
  const [experienceTime, setExperienceTime] = useState("");
  const [selectedExperienceTimeType, setSelectedExperienceTimeType] = useState({
    value: "years",
    label: "years",
  });
  const [desc, setDesc] = useState("");
  const [jobResponsibilities, setJobResponsibilities] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [selectedSkills, setSelectedSkills] = useState(null);
  const [applicationDeadline, setApplicationDeadline] = useState(null);
  const [education, setEducation] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const dispatch = useDispatch();
  const {
    skills: skillsList,
    expiredCareers,
    notExpiredCareers,
  } = useSelector((state) => state.careers);

  useEffect(() => {
    dispatch(getSkills());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getCareersForAdminView());
  }, [dispatch]);

  const skillsOptions = useMemo(() => {
    return skillsList.map((e) => {
      return { id: e.id, value: e.skill_name, label: e.skill_name };
    });
  }, [skillsList]);

  const handleClose = () => {
    setIsModalOpen(false);
    setIsModalOpen(false);
    // setTitle("");
    setSelectedExperienceTimeType("years");
    // setExperienceTime("");
    // setDesc("");
    // setJobResponsibilities("");
    setSelectedSkills(null);
    setApplicationDeadline(null);
    // setRequiredSkills("");
  };

  const handleSelectChange = (selectedOption) => {
    setSelectedSkills(selectedOption);
  };

  const handleExpTimeSelectChange = (selectedOption) => {
    setSelectedExperienceTimeType(selectedOption);
  };

  const handleCloseAlert = () => {
    setShowAlert(false);
  };

  const handleShowAlert = () => {
    setShowAlert(true);
  };

  const handleSubmit = (e) => {
    const pickedDeadline = new Date(applicationDeadline);
    const currentDate = new Date();
    const isDeadLineBeforeToday =
      isBefore(pickedDeadline, currentDate) ||
      pickedDeadline.getTime() === currentDate.getTime();
    console.log(isDeadLineBeforeToday);
    if (
      !title ||
      !experienceTime ||
      !desc ||
      !jobResponsibilities ||
      !selectedSkills ||
      !selectedExperienceTimeType.value ||
      isDeadLineBeforeToday ||
      !applicationDeadline ||
      selectedSkills?.length == 0 ||
      !education
    ) {
      switch (true) {
        case !title:
          setSubmitError("Title cannot be empty...");
          break;
        case !desc:
          setSubmitError("Description is empty...");
          break;
        case !experienceTime:
          setSubmitError("Experience time is empty...");
          break;
        case !jobResponsibilities:
          setSubmitError("Job responsibility is empty...");
          break;
        case !selectedExperienceTimeType.value:
          setSubmitError("Please select experience in (month/year)");
          break;
        case !applicationDeadline:
          setSubmitError("Please select a deadline");
          break;
        case isDeadLineBeforeToday:
          setSubmitError("Please pick a deadline before today");
          break;
        case !selectedSkills || selectedSkills?.length == 0:
          setSubmitError("Please select a skill to continue...");
          break;

        case !education:
          setSubmitError("Please select education...");
          break;
        default:
          setSubmitError("Fill the from properly");
          break;
      }
      handleShowAlert();
    } else {
      e.preventDefault();

      const date = parse(applicationDeadline, "yyyy-MM-dd'T'HH:mm", new Date());
      const formattedDateForDatabase = format(date, "yyyy-MM-dd HH:mm:ss");

      const data = {
        title,
        desc,
        experienceTime,
        selectedExperienceTimeType: selectedExperienceTimeType.value,
        jobResponsibilities,
        requiredSkills,
        deadline: formattedDateForDatabase,
        education,
        skillIndexes: selectedSkills.map((skill) => {
          return skill.id;
        }),
      };
      dispatch(addCareer(data)).then(() => {
        handleClose();
      });
    }
  };

  return (
    <>
      <HeaderSection
        heading={`Create a new Career post`}
        subHeading={`Add New Job Post`}
        rightItem={() => (
          <ActionButton
            onClick={() => {
              setIsModalOpen(true);
            }}
            Icon={AiOutlinePlusCircle}
            label="Career"
          />
        )}
      />
      <hr
        style={{
          margin: "20px 0px",
        }}
      />
      <SkillList skillsList={skillsList} />
      <hr
        style={{
          margin: "20px 0px",
        }}
      />
      <HeaderSection heading={`Active Hiring`} />

      <CareerList careers={notExpiredCareers} />
      <HeaderSection heading={`Expired deadline`} />
      <hr
        style={{
          margin: "20px 0px",
        }}
      />
      <CareerList careers={expiredCareers} />

      {/* add career modal  */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleClose}
        heading={"Create New Career"}
        positiveText={"Save Changes"}
        onSubmit={handleSubmit}
      >
        <div>
          <Input
            inputContainerStyle={{ padding: "15px 30px" }}
            type="text"
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
            name="title"
            label={"Title of the Career"}
            value={title}
          />
          <Input
            inputContainerStyle={{ padding: "15px 30px" }}
            type="text"
            placeholder="Experience"
            min={0}
            onChange={(e) => setExperienceTime(e.target.value)}
            label={"Experience time"}
            value={experienceTime}
          />
          <div
            style={{
              padding: "20px 30px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <Label type="text" label={"Experience (Years/months)?"} />
            <Select
              defaultValue={selectedExperienceTimeType}
              isSearchable
              name="tags"
              options={[
                { value: "years", label: "years" },
                { value: "months", label: "months" },
              ]}
              className="basic-multi-select"
              classNamePrefix="select"
              onChange={handleExpTimeSelectChange}
            />
          </div>

          <Input
            inputContainerStyle={{ padding: "15px 30px" }}
            type="datetime-local"
            placeholder="Application Deadline"
            min={0}
            onChange={(e) => setApplicationDeadline(e.target.value)}
            label={"Application Deadline"}
            value={applicationDeadline}
          />

          <Label
            inputContainerStyle={{ padding: "15px 30px" }}
            type="text"
            label={"Job Description"}
          />
          <div
            style={{
              margin: "15px 30px",
            }}
          >
            <ReactQuillComponent
              value={desc}
              setValue={setDesc}
              placeholder={"Enter Job Description"}
            />
          </div>
          <Label
            inputContainerStyle={{ padding: "15px 30px" }}
            type="text"
            label={"Education"}
          />
          <div
            style={{
              margin: "15px 30px",
            }}
          >
            <ReactQuillComponent
              value={education}
              setValue={setEducation}
              placeholder={"Education"}
            />
          </div>

          <Label
            inputContainerStyle={{ padding: "15px 30px" }}
            type="text"
            label={"Job Responsibilities"}
          />
          <div
            style={{
              margin: "15px 30px",
            }}
          >
            <ReactQuillComponent
              value={jobResponsibilities}
              setValue={setJobResponsibilities}
              placeholder={"Enter the Job Responsibilities"}
            />
          </div>

          <Label
            inputContainerStyle={{ padding: "15px 30px" }}
            type="text"
            label={"Required Skills"}
          />
          <div
            style={{
              margin: "15px 30px",
            }}
          >
            <ReactQuillComponent
              value={requiredSkills}
              setValue={setRequiredSkills}
              placeholder={"Enter the required skills for the role"}
            />
          </div>

          <div
            style={{
              padding: "20px 30px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <Label
              inputContainerStyle={{ padding: "" }}
              type="text"
              label={"Skills"}
            />
            <Select
              defaultValue={selectedSkills}
              isMulti
              isSearchable
              name="tags"
              options={skillsOptions}
              className="basic-multi-select"
              classNamePrefix="select"
              onChange={handleSelectChange}
            />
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

export default CareerPage;
