import React from "react";
import Card2 from "@aio/components/Card/Card2";
import styles from "../../components/style/component.module.css";
import Tag from "@aio/components/Tag";
import { SlCalender } from "react-icons/sl";
import FormattedDate from "../FormattedDate";

const CareerList = ({ careers }) => {
  return (
    <div className={styles["column"]}>
      {careers.map((career) => {
        return (
          <Card2
            key={career.jobId}
            heading={career.jobTitle}
            career={career}
            footerLeft={() => {
              return (
                <div className={styles["date-placeholder"]}>
                  <SlCalender />
                  <p className="ml-5">
                    <FormattedDate mysqlDateTimeString={career?.createdAt} />
                  </p>
                </div>
              );
            }}
            showView={true}
          >
            <div
              style={{
                margin: "10px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <p
                className={styles["descContainer"]}
                dangerouslySetInnerHTML={{ __html: career.jobDescription }}
              ></p>
              <div className={styles["tagContainer"]}>
                {career.skills.map((tag, i) => (
                  <div className={styles["tagAllign"]} key={i}>
                    <Tag label={tag} inverse={true} />
                  </div>
                ))}
              </div>
            </div>
          </Card2>
        );
      })}
    </div>
  );
};

export default CareerList;
