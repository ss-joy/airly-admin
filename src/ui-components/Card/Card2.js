import { useMemo, useState } from "react";
import styles from "./card.module.css";
import Modal from "../Modal";
import ActionButton from "../ActionButton";
import Tag from "../Tag";
import FormattedDate from "src/components/FormattedDate";
import { useDispatch } from "react-redux";
import PopupAlert from "../PopupAlert";
import Select from "react-select";
import Input from "../Input";
import { BsClock } from "react-icons/bs";
import { deleteCareer, updateCareerById } from "src/actions";
import Label from "../Label";
import dynamic from "next/dynamic";
import { useSelector } from "react-redux";
import { format, parseISO, parse, isBefore } from "date-fns";

const ReactQuillComponent = dynamic(
  () => import("../../components/rich-text-editor/ReactQuillComponent"),
  {
    ssr: false,
  }
);

const Card2 = ({
  heading = "",
  children,
  topRight = "true",
  showView = false,
  footerLeft = null,
  footerRight = "true",
  career,
}) => {
  const dispatch = useDispatch();
  const { skills: skillsList } = useSelector((state) => state.careers);

  const [title, setTitle] = useState(career.jobTitle);
  const [experienceTime, setExperienceTime] = useState(
    career.jobExperienceTime
  );
  const [selectedExperienceTimeType, setSelectedExperienceTimeType] = useState({
    value: career.jobExperienceTimeType,
    label: career.jobExperienceTimeType,
  });
  const [desc, setDesc] = useState(career.jobDescription);
  const [jobResponsibilities, setJobResponsibilities] = useState(
    career.jobResponsibilities
  );
  const [education, setEducation] = useState(
    career?.education ? career?.education : ""
  );

  const initiallySelectedSkillsWithIds = career.skills.map((skill1) => {
    const matchedSkill = skillsList.find((sk) => {
      return skill1 === sk.skill_name;
    });

    return { value: skill1, label: skill1, id: matchedSkill?.id };
  });
  const [selectedSkills, setSelectedSkills] = useState(
    initiallySelectedSkillsWithIds
  );
  const [requiredSkills, setRequiredSkills] = useState(career.requiredSkills);

  // Parse the ISO string to a Date object
  const parsedDate = parseISO(career.deadline);

  // Format the Date object to 'yyyy-MM-dd\'T\'HH:mm' (required for datetime-local)
  const formattedDate = format(parsedDate, "yyyy-MM-dd'T'HH:mm");
  const [applicationDeadline, setApplicationDeadline] = useState(formattedDate);

  // modals
  const [viewModal, setViewModal] = useState(false);
  const [deleteConfirmModal, setDeleteConfirmModal] = useState(false);

  //edit modals
  const [editConfirmModal, setEditConfirmModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const skillsOptions = useMemo(() => {
    return skillsList.map((e) => {
      return { id: e.id, value: e.skill_name, label: e.skill_name };
    });
  }, [skillsList]);

  const ConfrimHeading = "Are you sure you want to delete ";

  const handleSelectChange = (selectedOption) => {
    setSelectedSkills(selectedOption);
  };

  const handleExpTimeSelectChange = (selectedOption) => {
    setSelectedExperienceTimeType(selectedOption);
  };
  // modal

  const handleCloseViewModal = () => {
    setViewModal(false);
  };

  const openViewModal = () => {
    setViewModal(true);
  };

  // DELETE MODALS
  const handleDeleteCareer = async () => {
    dispatch(deleteCareer(career.jobId)).then(() => {
      handleCloseDeleteModal();
    });
  };

  const openDeleteConfirmModal = () => {
    setDeleteConfirmModal(true);
  };

  const handleCloseDeleteModal = () => {
    setDeleteConfirmModal(false);
  };

  // edit modals

  const handleCloseEditModal = () => {
    setEditConfirmModal(false);
  };
  const openEditConfirmModal = () => {
    setEditConfirmModal(true);
  };

  const handleCloseAlert = () => {
    setShowAlert(false);
  };

  const handleShowAlert = () => {
    setShowAlert(true);
  };

  const handleEditCareer = (e) => {
    const pickedDeadline = new Date(applicationDeadline);
    const currentDate = new Date();
    const isDeadLineBeforeToday =
      isBefore(pickedDeadline, currentDate) ||
      pickedDeadline.getTime() === currentDate.getTime();

    if (isDeadLineBeforeToday) {
      switch (true) {
        case isDeadLineBeforeToday:
          setSubmitError("Please pick a deadline before today");
          break;
        default:
          setSubmitError("Fill the from properly");
          break;
      }
      handleShowAlert();
    } else {
      const date = parse(applicationDeadline, "yyyy-MM-dd'T'HH:mm", new Date());
      const formattedDateForDatabase = format(date, "yyyy-MM-dd HH:mm:ss");
      const data = {
        jobId: career.jobId,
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
      dispatch(updateCareerById(data)).then(() => {
        handleCloseEditModal();
      });
    }
  };

  return (
    <>
      <div className={styles["card"]}>
        <div className="card-right">
          <div className={styles["card-right-collection"]}>
            <div>
              {topRight == "true" && (
                <ActionButton
                  inverse={true}
                  label="View"
                  style={{ padding: "4px 10px", fontSize: 14 }}
                  onClick={openViewModal}
                />
              )}
            </div>
            {showView && (
              <div className={styles["viewsContainer"]}>
                <div className={styles["ViewsCounterAlign"]}>
                  <BsClock />
                  <p className="ml-5" style={{ fontWeight: "500" }}>
                    DeadLine:{" "}
                    <FormattedDate mysqlDateTimeString={career?.deadline} />
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className={styles["card-header"]}>
          <div className={styles["card-left"]}>
            <h2 className="s-16">{heading}</h2>
          </div>
        </div>
        <div className={styles["card-body"]}>{children}</div>
        {(footerLeft || footerRight) && (
          <div className={styles["card-footer"]}>
            {footerLeft && footerLeft()}
            {footerRight == "true" && (
              <div style={{ display: "flex", gap: "10px" }}>
                <ActionButton
                  inverse={true}
                  label="Edit"
                  style={{ padding: "4px 10px", fontSize: 14 }}
                  onClick={openEditConfirmModal}
                />
                <ActionButton
                  inverse={false}
                  label="Delete"
                  style={{ padding: "4px 10px", fontSize: 14 }}
                  onClick={openDeleteConfirmModal}
                />
              </div>
            )}
          </div>
        )}
      </div>
      {/* modal for viewing each job post  */}
      <Modal
        isOpen={viewModal}
        heading={heading}
        onClose={handleCloseViewModal}
      >
        <div
          style={{
            margin: "10px",
            display: "flex",
            flexDirection: "column",
            gap: "0px",
          }}
        >
          <div
            className={styles["card-header"]}
            style={{
              paddingLeft: 0,
            }}
          >
            <div className={styles["card-left"]}>
              <h2 className="s-16">{heading}</h2>
            </div>
          </div>
          <p
            style={{
              paddingTop: "10px",
              fontSize: "16px",
              maxWidth: "1200px",
            }}
            dangerouslySetInnerHTML={{ __html: career.jobDescription }}
          ></p>
          <div
            className={styles["card-header"]}
            style={{
              paddingLeft: 0,
            }}
          >
            <div className={styles["card-left"]}>
              <h2 className="s-16">Skills</h2>
            </div>
          </div>
          <div
            className={styles["tagContainer"]}
            style={{
              padding: 0,
            }}
          >
            {career.skills?.map((skill, i) => (
              <div className={styles["tagAllign"]} key={i}>
                <Tag label={skill} inverse={true} />
              </div>
            ))}
          </div>
          <div
            className={styles["card-header"]}
            style={{
              paddingLeft: 0,
            }}
          >
            <div className={styles["card-left"]}>
              <h2 className="s-16">Experience</h2>
            </div>
          </div>
          <div
            style={{
              paddingTop: "10px",
              fontSize: "16px",
              maxWidth: "1200px",
            }}
            dangerouslySetInnerHTML={{
              __html:
                career.jobExperienceTime + " " + career.jobExperienceTimeType,
            }}
          ></div>
          <div
            className={styles["card-header"]}
            style={{
              paddingLeft: 0,
            }}
          >
            <div className={styles["card-left"]}>
              <h2 className="s-16">Job Responsibilities</h2>
            </div>
          </div>
          <div
            className="rich-text-preview"
            style={{
              paddingTop: "10px",
              fontSize: "16px",
              maxWidth: "1200px",
            }}
            dangerouslySetInnerHTML={{ __html: career.jobResponsibilities }}
          ></div>

          {career.education ? (
            <>
              <div
                className={styles["card-header"]}
                style={{
                  paddingLeft: 0,
                }}
              >
                <div className={styles["card-left"]}>
                  <h2 className="s-16">Education</h2>
                </div>
              </div>
              <div
                className="rich-text-preview"
                style={{
                  paddingTop: "10px",
                  fontSize: "16px",
                  maxWidth: "1200px",
                }}
                dangerouslySetInnerHTML={{ __html: career.education }}
              ></div>
            </>
          ) : null}
          <div
            className={styles["card-header"]}
            style={{
              paddingLeft: 0,
            }}
          >
            <div className={styles["card-left"]}>
              <h2 className="s-16">Required Skills</h2>
            </div>
          </div>
          <div
            style={{
              paddingTop: "10px",
              fontSize: "16px",
              maxWidth: "1200px",
            }}
            className="rich-text-preview"
            dangerouslySetInnerHTML={{ __html: career.requiredSkills }}
          ></div>
        </div>
      </Modal>
      {/* DELETE CAREER MODAL  */}
      <Modal
        isOpen={deleteConfirmModal}
        heading={ConfrimHeading + "this job post?"}
        onClose={handleCloseDeleteModal}
        positiveText={"Yes"}
        negativeText2={"Cancel"}
        onDelete={handleCloseDeleteModal}
        onSubmit={handleDeleteCareer}
      ></Modal>

      {/* EDIT CAREER MODAL  */}
      <Modal
        isOpen={editConfirmModal}
        onClose={handleCloseEditModal}
        heading={"Edit Career"}
        positiveText={"Update"}
        onSubmit={handleEditCareer}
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
              placeholder={"Enter education"}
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

export default Card2;
