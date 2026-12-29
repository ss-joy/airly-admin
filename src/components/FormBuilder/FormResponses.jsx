import React, { useState } from "react";
// import styles from "./FormResponses.module.css";

import LoadingSpinner from "@aio/components/Loading";
import AllResponse from "./AllResponse";
import Tab from "../ui/Tab";
import ResponseSummary from "./ResponseSummary";
import IndividualResponse from "./IndividualResponse";
import ResponsesByQuestions from "./ResponsesByQuestions";
import { useRouter } from "next/router";

const FormResponses = ({ formId, singleFormResponses, loading }) => {
  const tabItems = [
    { value: "all-responses", label: "All Responses" },
    { value: "summary", label: "Summay" },
    { value: "question", label: "Question" },
    { value: "individual", label: "Individual" },
  ];

  const router = useRouter();

  const tab = router.query["sub-tab"]
    ? router.query["sub-tab"]
    : "all-responses";

  const [mode, setMode] = useState(tab);

  function handleTabClick(selectedTab) {
    router.push(
      `/form-builder/${formId}?tab=${router.query.tab}&sub-tab=${selectedTab}`
    );
    setMode(selectedTab);
  }

  if (singleFormResponses.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
        }}
      >
        This form does not have any response yet
      </div>
    );
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <Tab tabitems={tabItems} onClick={handleTabClick} activetab={mode} />
      {mode === "all-responses" ? (
        <AllResponse formResponses={singleFormResponses} formId={formId} />
      ) : null}

      {mode === "summary" ? (
        <ResponseSummary formResponses={singleFormResponses} formId={formId} />
      ) : null}

      {mode === "question" ? (
        <ResponsesByQuestions
          formResponses={singleFormResponses}
          formId={formId}
        />
      ) : null}
      {/* done  */}
      {mode === "individual" ? (
        <IndividualResponse
          formResponses={singleFormResponses}
          formId={formId}
        />
      ) : null}
    </>
  );
};

export default FormResponses;
