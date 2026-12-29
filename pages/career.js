import Layout from "../src/ui-components/layout";
import React from "react";
import PrivateContent from "src/components/PrivateContent";
import CareerPage from "src/Pages/career";

const CareerIndexPage = () => {
  return (
    <PrivateContent>
      <Layout>
        <CareerPage />
      </Layout>
    </PrivateContent>
  );
};

export default CareerIndexPage;
