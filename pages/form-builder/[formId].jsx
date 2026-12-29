import Layout from "@aio/components/layout";
import React, { useEffect } from "react";
import PrivateContent from "src/components/PrivateContent";
import EditAndViewForm from "src/Pages/FormBuilder/EditAndViewForm";
import { useState } from "react";
import Tab from "src/components/ui/Tab";
import { useRouter } from "next/router";
import FormResponses from "src/components/FormBuilder/FormResponses";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { getFormResponsesByFormId } from "src/actions/formBuilder.action";

const SingleFormViewPage = () => {
  const dispatch = useDispatch();
  const { singleFormResponses, loading } = useSelector(
    (state) => state.formBuilder
  );

  const router = useRouter();
  const formId = router.query.formId;

  useEffect(() => {
    if (!formId) return;
    dispatch(getFormResponsesByFormId(formId));
  }, [formId]);

  const tabItems = [
    {
      value: "edit-and-view",
      label: "Edit and View",
    },
    {
      value: "responses",
      label: "Responses",
    },
  ];

  const tab = router.query.tab ? router.query.tab : "edit-and-view";

  const [mode, setMode] = useState(tab);

  useEffect(() => {
    setMode(tab);
  }, [tab]);

  function handleTabClick(selectedTab) {
    router.push(
      `/form-builder/${formId}?tab=${selectedTab}&sub-tab=${router.query["sub-tab"]}`
    );
    setMode(selectedTab);
  }

  return (
    <PrivateContent>
      <Layout>
        <Tab
          tabitems={tabItems}
          onClick={handleTabClick}
          activetab={mode}
          indexForTheOptionalText={1}
          optionalText={singleFormResponses.length}
        />
        {mode === "edit-and-view" ? <EditAndViewForm /> : null}
        {mode === "responses" ? (
          <FormResponses
            formId={formId}
            singleFormResponses={singleFormResponses}
            loading={loading}
          />
        ) : null}
      </Layout>
    </PrivateContent>
  );
};

export default SingleFormViewPage;
