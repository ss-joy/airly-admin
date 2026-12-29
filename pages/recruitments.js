import Layout from "@aio/components/layout";
import React from "react";
import PrivateContent from "src/components/PrivateContent";
import RecruitmentPage from "src/Pages/recruitments";

const RecruitmentsIndexPage = () => {
  return (
    <PrivateContent>
      <Layout>
        <RecruitmentPage />
      </Layout>
    </PrivateContent>
  );
};

export default RecruitmentsIndexPage;
