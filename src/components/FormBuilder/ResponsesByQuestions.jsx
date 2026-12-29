import React, { useState } from "react";
import styles from "./ResponsesByQuestions.module.css";
import ResponseContainer from "./ResponseContainer";
import TotalResponses from "./TotalResponses";
import Select from "react-select";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { CiCircleCheck, CiCircleMore, CiSquareCheck } from "react-icons/ci";
import { FcOk } from "react-icons/fc";
import { HiOutlineExclamationTriangle } from "react-icons/hi2";
import { isJSON } from "src/helpers/json-checker";
import { API } from "urlConfig";

export function ResponseContent({ responseObj, formId }) {
  switch (responseObj.type) {
    case "checkbox":
      return responseObj.responses.map((response, index) => {
        return (
          <div className={styles.singleResponse} key={index}>
            <div className={styles.responses}>
              {response.responseValue ? (
                <>
                  <FcOk />
                  {isJSON(response.responseValue) ? (
                    JSON.parse(response.responseValue).map((dt, index) => (
                      <div className={styles.checkBoxAnswer} key={index}>
                        {dt}
                      </div>
                    ))
                  ) : (
                    <div className={styles.checkBoxAnswer}>
                      {response.responseValue}
                    </div>
                  )}
                </>
              ) : (
                "Left Blank"
              )}
            </div>
            {response.checkboxOptions ? (
              <>
                <hr />
                {response.checkboxOptions.map((option, index) => (
                  <div className={styles.radopBoxContainer} key={index}>
                    <CiSquareCheck />
                    {option}
                  </div>
                ))}
              </>
            ) : null}
          </div>
        );
      });

      break;

    case "radio":
      return responseObj.responses.map((response, index) => {
        return (
          <div className={styles.singleResponse} key={index}>
            <div className={styles.responses}>
              {response.responseValue ? (
                <>
                  <FcOk />
                  {response.responseValue}
                </>
              ) : (
                "Left Blank"
              )}
            </div>
            {response.radioOptions ? (
              <>
                <hr />
                {response.radioOptions.map((option, index) => (
                  <div className={styles.radopBoxContainer} key={index}>
                    <CiCircleMore />
                    {option}
                  </div>
                ))}
              </>
            ) : null}
          </div>
        );
      });
      break;

    case "date":
      return responseObj.responses.map((response, index) => {
        return (
          <div className={styles.singleResponse} key={index}>
            <div className={styles.responses}>
              {response.responseValue ? (
                <>
                  <FcOk className="bg-red-600" />
                  {new Date(response.responseValue).toLocaleDateString()}
                </>
              ) : (
                "Left Blank"
              )}
            </div>
          </div>
        );
      });

      break;

    case "time":
      return responseObj.responses.map((response, index) => {
        const date = new Date(response.responseValue);
        const hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        const formattedHours = hours % 12 || 12;
        const time = `${formattedHours}:${minutes} ${ampm}`;
        return (
          <div className={styles.singleResponse} key={index}>
            <div className={styles.responses}>
              {response.responseValue ? (
                <>
                  <FcOk />
                  {time}
                </>
              ) : (
                "Left Blank"
              )}
            </div>
          </div>
        );
      });

      break;

    case "file":
      return responseObj.responses.map((response, index) => {
        console.log(response);
        const link = `${API}form-builder/files/get-uploaded-file?fieldId=${response.fieldId}&responseId=${response.responseId}&formId=${formId}&savedFileName=${response.responseValue}`;
        return (
          <div className={styles.singleResponse} key={index}>
            <div className={styles.responses}>
              {response.responseValue ? (
                <>
                  <FcOk />

                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.responseLink}
                  >
                    Go to file
                  </a>
                </>
              ) : (
                "Left Blank"
              )}
            </div>
          </div>
        );
      });
      break;

    default:
      return responseObj.responses.map((response, index) => {
        return (
          <div className={styles.singleResponse} key={index}>
            <div className={styles.responses}>
              {response.responseValue ? (
                <>
                  <FcOk />
                  {response.responseValue}
                </>
              ) : (
                "Left Blank"
              )}
            </div>
          </div>
        );
      });
      break;
  }
}

const ResponsesByQuestions = ({ formResponses, formId }) => {
  /**
   * Extract all the field names
   */
  const fields = [];
  formResponses.forEach((singleResponse) => {
    singleResponse.responseItems.forEach((resItem) => {
      if (!fields.some((data) => data.fieldName === resItem.fieldName)) {
        fields.push({
          fieldName: resItem.fieldName,
          fieldType: resItem.fieldType,
          radioOptions:
            resItem.fieldType === "radio" ? resItem.radioOptions : [],
        });
      }
    });
  });

  const options =
    fields.length === 0
      ? []
      : fields.map((field) => ({
          value: field.fieldName,
          label: field.fieldName,
        }));

  const [selectedOption, setSelectedOption] = useState(options[0]);

  const [currentPageNumber, setCurrentPageNumber] = useState(1);

  const [isOptionsListOpen, setIsOptionsListOpen] = useState(false);

  const pageLimit = fields.length;

  function updatePageNumberWithSelectValue(type) {
    if (type === "increase") {
      setCurrentPageNumber((prev) => {
        if (prev !== pageLimit) {
          return prev + 1;
        }
        return prev;
      });
      setSelectedOption((prev) => {
        const currIndex = options.findIndex(
          (option) => option.value === prev.value
        );
        if (currIndex < options.length - 1) {
          return options[currIndex + 1];
        }
        return prev;
      });
    } else if (type === "decrease") {
      setCurrentPageNumber((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        return prev;
      });
      setSelectedOption((prev) => {
        const currIndex = options.findIndex(
          (option) => option.value === prev.value
        );
        if (currIndex > 0) {
          return options[currIndex - 1];
        }
        return prev;
      });
    }
  }

  function updateSelectValueWithPageNumber(selectValue) {
    setSelectedOption(selectValue);
    const currIndex = options.findIndex(
      (opt) => opt.value === selectValue.value
    );
    setCurrentPageNumber((_prev) => currIndex + 1);
  }

  const responseObj = {
    type: "",
    responses: [],
  };

  formResponses.forEach((singleResponse) => {
    singleResponse.responseItems.forEach((response) => {
      const responseId = singleResponse.responseId;

      if (response.fieldName === selectedOption.value) {
        if (response.fieldType === "radio") {
          responseObj.type = "radio";

          responseObj.responses.push({
            responseValue: response.fieldResponse,
            radioOptions: response.radioOptions,
          });
        } else if (response.fieldType === "checkbox") {
          responseObj.type = "checkbox";

          responseObj.responses.push({
            responseValue: response.fieldResponse,
            checkboxOptions: response.checkboxOptions,
          });
        } else if (response.fieldType === "date") {
          responseObj.type = "date";
          responseObj.responses.push({
            responseValue: response.fieldResponse,
          });
        } else if (response.fieldType === "time") {
          responseObj.type = "time";
          responseObj.responses.push({
            responseValue: response.fieldResponse,
          });
        } else if (response.fieldType === "file") {
          responseObj.type = "file";
          responseObj.responses.push({
            responseValue: response.fieldResponse,
            fieldId: response.fieldId,
            responseId: responseId,
          });
        } else {
          responseObj.type = "text";
          responseObj.responses.push({
            responseValue: response.fieldResponse,
          });
        }
      }
    });
  });

  return (
    <ResponseContainer>
      <div
        style={{
          backgroundColor: "white",
        }}
      >
        <TotalResponses responseCount={formResponses.length} />
        <ResponseContainer>
          <Select
            defaultValue={selectedOption}
            onChange={updateSelectValueWithPageNumber}
            options={options}
            value={selectedOption}
          />
        </ResponseContainer>
        {/* pagination */}
        <ResponseContainer>
          <div className={styles.paginationContainer}>
            <IoIosArrowBack
              className={
                currentPageNumber === 1
                  ? styles.paginationArrowButtonsDisabled
                  : styles.paginationArrowButtons
              }
              onClick={() => updatePageNumberWithSelectValue("decrease")}
            />
            <span>{currentPageNumber}</span>
            <span>of</span>
            <span>{pageLimit}</span>
            <IoIosArrowForward
              className={
                currentPageNumber === pageLimit
                  ? styles.paginationArrowButtonsDisabled
                  : styles.paginationArrowButtons
              }
              onClick={() => updatePageNumberWithSelectValue("increase")}
            />
          </div>
        </ResponseContainer>
        <div>
          <ResponseContainer>
            <ResponseContent responseObj={responseObj} formId={formId} />
          </ResponseContainer>
        </div>
      </div>
    </ResponseContainer>
  );
};

export default ResponsesByQuestions;
