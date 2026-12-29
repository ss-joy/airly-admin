import { forwardRef } from "react";
import styles from "./InputField.module.css";
import Select from "react-select";
import Input from "@aio/components/Input";
import { BsFillTrash3Fill, BsFileEarmark, BsArrowsMove } from "react-icons/bs";
import ToggleSwitch from "./ToggleSwitch";
import RadioButton from "./RadioButton";
import CheckBoxes from "./CheckBoxes";
import { CiSettings } from "react-icons/ci";

const allOptions = [
  { value: "", label: "None" },
  { value: "text", label: "Short Answer" },
  { value: "textarea", label: "Paragraph" },
  { value: "number", label: "number" },
  { value: "email", label: "email" },
  { value: "radio", label: "Multiple Choice" },
  { value: "checkbox", label: "CheckBoxes" },
  { value: "date", label: "Date" },
  { value: "time", label: "Time" },
  { value: "file", label: "File" },
];

const optionsOnlyWithRadios = [{ value: "radio", label: "Multiple Choice" }];

const optionsOnlyWithCheckboxes = [{ value: "checkbox", label: "CheckBoxes" }];

const optionsWithoutCheckboxesAndRadios = [
  { value: "text", label: "Short Answer" },
  { value: "textarea", label: "Paragraph" },
  { value: "number", label: "number" },
  { value: "email", label: "email" },
];

const optionsWithOnlyDate = [{ value: "date", label: "Date" }];

const optionsWithOnlyTime = [{ value: "time", label: "Time" }];

const optionsWithOnlyFile = [{ value: "file", label: "File" }];

const InputField = (
  {
    inputField,
    toggleRequiredStatus,
    handleInputFieldChanges,
    changeInputFieldType,
    deleteInputField,
    copyInputField,
    provided,
    handleMouseEnter,
    handleMouseLeave,
    isDndIconHovered,
    setInputFieldList,
    setRadioOrCheckBoxListTextwasChanged,
    radioOrCheckBoxListTextwasChanged,
    setRadioOrCheckboxListWasSorted,
    radioOrCheckboxListWasSorted,
    formId,
  },
  ref
) => {
  const {
    id,
    dropDownValues,
    fieldName,
    required,
    optionalTextForLabel,
    fieldType,
    placeholder,
  } = inputField;
  let options = [];
  switch (inputField.fieldType) {
    case "checkbox":
      options = optionsOnlyWithRadios;
      break;
    case "radio":
      options = optionsOnlyWithCheckboxes;
      break;

    case "date":
      options = optionsWithOnlyDate;
      break;

    case "time":
      options = optionsWithOnlyTime;
      break;

    case "file":
      options = optionsWithOnlyFile;
      break;

    default:
      if (
        ["text", "textarea", "number", "email"].includes(inputField.fieldType)
      ) {
        options = optionsWithoutCheckboxesAndRadios;
      } else {
        options = allOptions;
      }
      break;
  }

  return (
    <div
      className={styles.inputFieldContainer}
      {...provided?.draggableProps}
      {...provided?.dragHandleProps}
      ref={ref}
    >
      <BsArrowsMove
        className={styles.inputFieldDndIcon}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />
      <div className={styles.inputFieldContainerBody}>
        {/* main input fields */}
        <section>
          <Input
            value={fieldName}
            onChange={(e) => handleInputFieldChanges(id, e, "fieldName")}
            label="Please enter the name of the field"
            placeholder="Enter name for the field"
          />

          <Input
            value={optionalTextForLabel}
            onChange={(e) =>
              handleInputFieldChanges(id, e, "optionalTextForLabel")
            }
            label="Enter optional info here..."
            placeholder="Enter name for the field"
          />
          <Input
            value={placeholder}
            onChange={(e) => handleInputFieldChanges(id, e, "placeholder")}
            label="Please enter placeholder for the field"
            placeholder="Enter a placeholder text"
          />
        </section>

        {/* configure input fields  */}
        <section>
          <div
            className={`${styles.singleFormConfigContainer} ${styles.introContainer}`}
          >
            <CiSettings /> Form Configurations
          </div>
          <Select
            defaultValue={dropDownValues}
            isSearchable
            name="tags"
            options={options}
            className="basic-multi-select"
            classNamePrefix="select"
            onChange={(selectedValue) =>
              changeInputFieldType(id, selectedValue)
            }
          />

          <div
            className={`${styles.singleFormConfigContainer} ${styles.requiredButtonConfigContainer}`}
            onClick={() => toggleRequiredStatus(id)}
          >
            <p>Required</p>
            <ToggleSwitch isActive={required} />
          </div>

          <div
            className={`${styles.singleFormConfigContainer} ${styles.deleteButtonConfigContainer}`}
            onClick={() => deleteInputField(id)}
          >
            <p>Delete </p>
            <BsFillTrash3Fill className={styles.deleteButton} />
          </div>
          {/* <div className={styles.singleFormConfigContainer}>
            <p>Copy Field</p>
            <BsFileEarmark
              className={styles.copyButton}
              onClick={() => copyInputField(id)}
            />
          </div> */}
        </section>
      </div>

      {fieldType === "radio" ? (
        <RadioButton
          setInputFieldList={setInputFieldList}
          setRadioOrCheckBoxListTextwasChanged={
            setRadioOrCheckBoxListTextwasChanged
          }
          radioOrCheckBoxListTextwasChanged={radioOrCheckBoxListTextwasChanged}
          setRadioOrCheckboxListWasSorted={setRadioOrCheckboxListWasSorted}
          radioOrCheckboxListWasSorted={radioOrCheckboxListWasSorted}
          inputField={inputField}
          formId={formId}
        />
      ) : null}
      {fieldType === "checkbox" ? (
        <CheckBoxes
          setInputFieldList={setInputFieldList}
          setRadioOrCheckBoxListTextwasChanged={
            setRadioOrCheckBoxListTextwasChanged
          }
          radioOrCheckBoxListTextwasChanged={radioOrCheckBoxListTextwasChanged}
          setRadioOrCheckboxListWasSorted={setRadioOrCheckboxListWasSorted}
          radioOrCheckboxListWasSorted={radioOrCheckboxListWasSorted}
          inputField={inputField}
          formId={formId}
        />
      ) : null}
    </div>
  );
};

export default forwardRef(InputField);
