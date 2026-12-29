import ActionButton from "@aio/components/ActionButton";
import HeaderSection from "@aio/components/HeaderSection";
import JobResponseTable from "@aio/components/JobResponseTable/JobResponseTable";
import PortfolioTable from "@aio/components/PortfolioTable";
import SectionLarge from "@aio/components/SectionLarge";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getAllJobPostResponse } from "src/actions";

const RecruitmentPage = () => {
  const dispatch = useDispatch();
  const { jobPostResponses } = useSelector((state) => state.careers);

  useEffect(() => {
    dispatch(getAllJobPostResponse());
  }, [dispatch]);

  return (
    <>
      <SectionLarge className="App">
        {jobPostResponses.length > 0
          ? jobPostResponses.map((responseItem, id) => {
              return (
                <div key={id}>
                  <HeaderSection heading={responseItem.jobTitle} />
                  <p
                    style={{
                      padding: "16px",
                      fontSize: "20px",
                    }}
                  >
                    Click on the table rows to view details
                  </p>
                  <JobResponseTable
                    jobTitle={responseItem.jobTitle}
                    responses={responseItem.responses}
                  />
                </div>
              );
            })
          : null}
      </SectionLarge>
    </>
  );
};

export default RecruitmentPage;
