import React from "react";
import styles from "./ResponseSummary.module.css";
import ResponseContainer from "./ResponseContainer";
import TotalResponses from "./TotalResponses";
import DynamicDoughnutChartExample from "../chart/DynamicDoughnutChart";
import { FcOk } from "react-icons/fc";
import { isJSON } from "src/helpers/json-checker";
import { API } from "urlConfig";

const ResponseSummary = ({ formResponses, formId }) => {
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

  if (formResponses.length === 0 || fields.length === 0) {
    return <div>No response has been recorded yet,,, </div>;
  }

  /**
   * Extract the response values from the responses for a given response key
   */

  function getResponseValues(key) {
    const fieldValues = [];
    formResponses.forEach((singleResponse) => {
      singleResponse.responseItems.forEach((responseItem) => {
        if (responseItem.fieldName === key) {
          fieldValues.push(
            responseItem.fieldResponse
              ? responseItem.fieldResponse
              : "[Left Blank]"
          );
        }
      });
    });
    return fieldValues;
  }
  /**
   * returns the responses for a single input field
   */
  function getContent(field) {
    let content = null;

    if (field.fieldType === "radio") {
      const radioOptionsList = field.radioOptions;
      const radioResponses = getResponseValues(field.fieldName);

      const result = radioOptionsList.map(
        (option) =>
          radioResponses.filter((response) => response === option).length
      );

      content = (
        <div className={styles.donutChartContainer}>
          <DynamicDoughnutChartExample
            dataPointNames={radioOptionsList}
            dataPointCounts={result}
          />
        </div>
      );
    } else if (field.fieldType === "checkbox") {
      const checkBoxOptions = [];
      formResponses.forEach((singleResponse) => {
        singleResponse.responseItems.forEach((response) => {
          if (response.fieldType === "checkbox") {
            checkBoxOptions.push(...response.checkboxOptions);
          }
        });
      });
      const allCheckboxOptions = [...new Set(checkBoxOptions)];
      const checkboxOptionsoccurences = [];
      allCheckboxOptions.forEach((checkboxOption) => {
        let count = 0;
        formResponses.forEach((singleResponse) => {
          singleResponse.responseItems.forEach((singleResItem) => {
            if (singleResItem.fieldType === "checkbox") {
              const parsedCheckboxResponses = isJSON(
                singleResItem.fieldResponse
              )
                ? JSON.parse(singleResItem.fieldResponse)
                : singleResItem.fieldResponse;
              if (
                parsedCheckboxResponses &&
                parsedCheckboxResponses.includes(checkboxOption)
              ) {
                count = count + 1;
              }
            }
          });
        });
        checkboxOptionsoccurences.push(count);
      });

      content = (
        <div className={styles.donutChartContainer}>
          <DynamicDoughnutChartExample
            dataPointNames={allCheckboxOptions}
            dataPointCounts={checkboxOptionsoccurences}
          />
        </div>
      );
    } else if (field.fieldType === "date") {
      content = getResponseValues(field.fieldName).map((value, index) => {
        if (!value) {
          return "Left blank";
        } else
          return (
            <div
              style={{ whiteSpace: "pre-wrap" }}
              key={index}
              className={styles.singleResponse}
            >
              <FcOk /> {new Date(value).toDateString()}
            </div>
          );
      });
    } else if (field.fieldType === "time") {
      content = getResponseValues(field.fieldName).map((value, index) => {
        if (!value) {
          return "Left blank";
        } else {
          const date = new Date(value);
          const hours = date.getHours();
          const minutes = String(date.getMinutes()).padStart(2, "0");
          const ampm = hours >= 12 ? "PM" : "AM";
          const formattedHours = hours % 12 || 12;
          const time = `${formattedHours}:${minutes} ${ampm}`;
          return (
            <div
              style={{ whiteSpace: "pre-wrap" }}
              key={index}
              className={styles.singleResponse}
            >
              <FcOk /> {time}
            </div>
          );
        }
      });
    } else if (field.fieldType === "file") {
      const fileResponses = formResponses
        .map((singleResponse) =>
          singleResponse.responseItems
            .filter(
              (responseItem) =>
                responseItem.fieldType === "file" &&
                responseItem.fieldName === field.fieldName
            )
            .map((responseItem) => ({
              fieldResponse: responseItem.fieldResponse,
              responseId: singleResponse.responseId,
              fieldId: responseItem.fieldId,
            }))
        )
        .flat();

      if (fileResponses.length === 0) {
        content = (
          <div
            style={{ whiteSpace: "pre-wrap" }}
            className={styles.singleResponse}
          >
            <FcOk /> Left blank
          </div>
        );
      } else {
        content = fileResponses.map((fileResponse, index) => {
          const link = `${API}form-builder/files/get-uploaded-file?fieldId=${fileResponse.fieldId}&responseId=${fileResponse.responseId}&formId=${formId}&savedFileName=${fileResponse.fieldResponse}`;
          return (
            <div
              style={{ whiteSpace: "pre-wrap" }}
              key={index}
              className={styles.singleResponse}
            >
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
        });
      }
    } else {
      content = getResponseValues(field.fieldName).map((value, index) => {
        return (
          <div
            style={{ whiteSpace: "pre-wrap" }}
            key={index}
            className={styles.singleResponse}
          >
            <FcOk />
            {value}
          </div>
        );
      });
    }

    return content;
  }

  return (
    <>
      <ResponseContainer>
        <TotalResponses responseCount={formResponses.length} />

        {fields.map((field, index) => {
          return (
            <div className={styles.responseGroup} key={index}>
              {
                <div>
                  <h1>{field.fieldName}</h1>
                  <div>{getContent(field)}</div>
                </div>
              }
            </div>
          );
        })}
      </ResponseContainer>
    </>
  );
};

export default ResponseSummary;
