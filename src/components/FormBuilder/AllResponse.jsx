import React, { Fragment } from "react";
import styles from "./AllFormResponse.module.css";
import ResponseContainer from "./ResponseContainer";
import TotalResponses from "./TotalResponses";
import {
  CiCircleCheck,
  CiCircleMore,
  CiSquareCheck,
  CiWarning,
} from "react-icons/ci";
import { FcOk } from "react-icons/fc";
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

const AllResponse = ({ formResponses, formId }) => {
  return (
    <ResponseContainer>
      <TotalResponses responseCount={formResponses.length} />
      {formResponses.map((singleResponse, index) => {
        const responseId = singleResponse.responseId;

        return (
          <Fragment key={index}>
            <div>
              <h1>Response : {index + 1} </h1>
            </div>
            <div
              key={singleResponse.responseId}
              className={styles.formResponse}
            >
              {singleResponse.responseItems.map((responseData, index) => {
                return (
                  <div key={index}>
                    <strong>{responseData.fieldName}</strong>:{" "}
                    <div style={{ whiteSpace: "pre-wrap" }}>
                      <ResponseContent
                        responseData={responseData}
                        responseId={responseId}
                        formId={formId}
                      />
                    </div>
                    {/* show the radio options if the field is of type radio  */}
                    {responseData.fieldType === "radio" ? (
                      <>
                        <hr />
                        <div style={{ whiteSpace: "pre-wrap" }}>
                          {responseData.radioOptions.map((opt, id) => {
                            return (
                              <div key={id}>
                                <CiCircleMore /> {opt}
                              </div>
                            );
                          })}
                        </div>
                      </>
                    ) : null}
                    {/* show checkbox options  */}
                    {responseData.fieldType === "checkbox" ? (
                      <>
                        <hr />
                        <div style={{ whiteSpace: "pre-wrap" }}>
                          {responseData.checkboxOptions.map((opt, id) => {
                            return (
                              <div key={id}>
                                <CiSquareCheck /> {opt}
                              </div>
                            );
                          })}
                        </div>
                      </>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Fragment>
        );
      })}
    </ResponseContainer>
  );
};

export default AllResponse;
