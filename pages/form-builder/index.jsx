import Layout from "../../src/ui-components/layout";
import React from "react";
import PrivateContent from "src/components/PrivateContent";
import FormBuilder from "src/Pages/FormBuilder";

const FormBuilderPage = () => {
  return (
    <PrivateContent>
      <Layout>
        <FormBuilder />
      </Layout>
    </PrivateContent>
  );
};

export default FormBuilderPage;
