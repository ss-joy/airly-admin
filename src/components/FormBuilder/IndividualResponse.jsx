import React, { useState } from "react";
import ResponseContainer from "./ResponseContainer";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";

import styles from "./IndividualResponse.module.css";
import TotalResponses from "./TotalResponses";
import { useDispatch } from "react-redux";
import { deleteFormResponseByResponseId } from "src/actions/formBuilder.action";
import { FcOk } from "react-icons/fc";
import { CiCircleCheck, CiCircleMore } from "react-icons/ci";
import { isJSON } from "src/helpers/json-checker";
import { API } from "urlConfig";

export function ResponseContent({ responseData, responseId, formId }) {
  switch (responseData.fieldType) {
    case "checkbox":
      if (!responseData.fieldResponse) {
        return "Left Blank";
      } else {
        return (
          <div className={styles.singleReponse}>
            <FcOk />
            <div className={styles.checkBoxAnswer}>
              {isJSON(responseData?.fieldResponse) ? (
                JSON.parse(responseData?.fieldResponse)?.map((opt, index) => (
                  <div className={styles.options} key={index}>
                    {opt}
                  </div>
                ))
              ) : (
                <div className={styles.options}>
                  {responseData?.fieldResponse}
                </div>
              )}
            </div>
          </div>
        );
      }
      break;

    case "radio":
      if (!responseData.fieldResponse) {
        return "Left Blank";
      } else {
        return (
          <div className={styles.singleReponse}>
            <FcOk />
            {responseData.fieldResponse}
          </div>
        );
      }
      break;

    case "date":
      if (!responseData.fieldResponse) {
        return "Left Blank";
      } else {
        return (
          <div className={styles.singleReponse}>
            <FcOk />
            {new Date(responseData.fieldResponse).toDateString()}
          </div>
        );
      }

      break;

    case "time":
      if (!responseData.fieldResponse) {
        return "Left Blank";
      } else {
        const date = new Date(responseData.fieldResponse);
        const hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        const formattedHours = hours % 12 || 12;
        const time = `${formattedHours}:${minutes} ${ampm}`;
        return (
          <div className={styles.singleReponse}>
            <FcOk />
            {time}
          </div>
        );
      }

      break;

    case "file":
      if (responseData.fieldResponse) {
        const link = `${API}form-builder/files/get-uploaded-file?fieldId=${responseData.fieldId}&responseId=${responseId}&formId=${formId}&savedFileName=${responseData.fieldResponse}`;

        return (
          <div className={styles.singleReponse}>
            <FcOk />
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.responseLink}
            >
              Go to file
            </a>
          </div>
        );
      } else {
        return "Left Blank";
      }
      break;

    default:
      if (responseData.fieldResponse) {
        return (
          <div className={styles.singleReponse}>
            <FcOk />
            {responseData.fieldResponse}
          </div>
        );
      } else {
        return "Left Blank";
      }
  }
}

const IndividualResponse = ({ formId, formResponses }) => {
  const dispatch = useDispatch();

  const [currentPageNumber, setCurrentPageNumber] = useState(1);

  const pageLimit = formResponses.length;

  const activeResponseId = formResponses[currentPageNumber - 1].responseId;

  function updatePageNumber(type) {
    if (type === "increase") {
      setCurrentPageNumber((prev) => {
        if (prev !== pageLimit) {
          return prev + 1;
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
    }
  }

  function deleteResponseById() {
    dispatch(deleteFormResponseByResponseId(activeResponseId, formId));
  }

  return (
    <ResponseContainer>
      <TotalResponses responseCount={formResponses.length} />
      <div className={styles.header}>
        {/* pagination  */}
        <div className={styles.paginationContainer}>
          <IoIosArrowBack
            className={
              currentPageNumber === 1
                ? styles.paginationArrowButtonsDisabled
                : styles.paginationArrowButtons
            }
            onClick={() => updatePageNumber("decrease")}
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
            onClick={() => updatePageNumber("increase")}
          />
        </div>
        {/* action bar */}
        <div className={styles.actionBarContainer}>
          <MdDeleteOutline
            className={styles.actionBarIcon}
            onClick={() => deleteResponseById()}
          />
        </div>
      </div>

      {formResponses[currentPageNumber - 1].responseItems.map(
        (singleReponse, index) => {
          const responseId = formResponses[currentPageNumber - 1].responseId;
          return (
            <div key={index} className={styles.individualResponse}>
              <h2 className={styles.reponseHeader}>
                {singleReponse.fieldName} :
              </h2>
              <div style={{ whiteSpace: "pre-wrap" }}>
                <ResponseContent
                  responseData={singleReponse}
                  responseId={responseId}
                  formId={formId}
                />
              </div>
              {/* show radio buttons  */}
              {singleReponse.fieldType === "radio" ? (
                <>
                  <hr />
                  <div>
                    {singleReponse.radioOptions.map((option, index) => {
                      return (
                        <div className={styles.radopBoxContainer} key={index}>
                          <CiCircleMore />
                          {option}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : null}
              {/* show checkboxes  */}
              {singleReponse.fieldType === "checkbox" ? (
                <>
                  <hr />
                  <div>
                    {singleReponse.checkboxOptions.map((option, index) => {
                      return (
                        <div className={styles.radopBoxContainer} key={index}>
                          <CiCircleCheck />
                          {option}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : null}
            </div>
          );
        }
      )}
    </ResponseContainer>
  );
};

export default IndividualResponse;
