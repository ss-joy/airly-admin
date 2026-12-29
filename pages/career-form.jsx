/**
 *
 * This feature is not yet implemented.
 * It is supposed to be replaced by the Airly Forms feature.
 */
import Layout from "../src/ui-components/layout";
import React from "react";
import PrivateContent from "src/components/PrivateContent";
import CareerFormBuilder from "src/Pages/CareerFormBuilder";

const CareerFormBuilderPage = () => {
  return (
    <PrivateContent>
      <Layout>
        <CareerFormBuilder />
      </Layout>
    </PrivateContent>
  );
};

export default CareerFormBuilderPage;
