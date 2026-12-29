import React, { Fragment, useState } from "react";
import styles from "../PortfolioTable/table.module.css";
import modalStyles from "./JobResponseTable.module.css";
import { format, parseISO, parse, isBefore } from "date-fns";
import Modal from "../Modal";
import { BASE_PDF_URL } from "urlConfig";
import { makeFirstLetterUpperCase } from "src/helpers";

const JobResponseTable = ({ responses, jobTitle }) => {
  const formatDate = (dateString) => {
    const options = {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState({});
  const handleCloseViewModal = () => {
    setIsModalOpen(false);
  };

  const handleOpenViewModal = () => {
    setIsModalOpen(true);
  };

  const headers = ["responderName", "responseTime", "country", "email"];

  return (
    <div className={styles["table-container"]}>
      <table className={styles["portfolioTable"]}>
        <thead>
          <tr>
            {headers.map((header, index) => {
              return (
                <th key={index} className={styles["portfolioTable_th"]}>
                  <div className={styles["portfolioTable_th_Container"]}>
                    {makeFirstLetterUpperCase(header)}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {responses.map((response) => {
            return (
              <Fragment key={response.responderId}>
                <tr className={styles["portfolioDetailsView"]}>
                  {headers.map((header, index) => {
                    return (
                      <td
                        key={index}
                        className={styles["portfolioTable_td"]}
                        onClick={() => {
                          setModalData({
                            ...response,
                          });
                          handleOpenViewModal();
                        }}
                      >
                        {header === "responseTime"
                          ? formatDate(response[header])
                          : response[header]}
                      </td>
                    );
                  })}
                </tr>
                <Modal
                  heading={modalData.name}
                  onClose={handleCloseViewModal}
                  isOpen={isModalOpen}
                >
                  <div className={modalStyles["modal-container"]}>
                    {Object.keys(modalData).map((key, index) => {
                      if (key === "additionalDetails") {
                        return (
                          <div key={index}>
                            <h2>{makeFirstLetterUpperCase(key)}</h2>
                            <div>
                              {modalData[key]
                                ? modalData[key]
                                : "No additional details"}
                            </div>
                          </div>
                        );
                      }

                      if (key === "responseTime") {
                        return (
                          <div key={index}>
                            <h2>Response time</h2>
                            <div>{formatDate(modalData[key])}</div>
                          </div>
                        );
                      }

                      if (key === "responderName") {
                        return (
                          <div key={index}>
                            <h2>Response time</h2>
                            <div>{modalData[key]}</div>
                          </div>
                        );
                      }

                      if (key === "country") {
                        return (
                          <div key={index}>
                            <h2>Country</h2>
                            <div>{modalData[key]}</div>
                          </div>
                        );
                      }

                      if (key === "email") {
                        return (
                          <div key={index}>
                            <h2>Email</h2>
                            <div>{modalData[key]}</div>
                          </div>
                        );
                      }

                      if (key === "phone") {
                        return (
                          <div key={index}>
                            <h2>Phone</h2>
                            <div>{modalData[key]}</div>
                          </div>
                        );
                      }

                      if (key === "portfolioLink") {
                        return (
                          <div key={index}>
                            <h2>{makeFirstLetterUpperCase(key)}</h2>
                            <div>
                              <a
                                href={`${modalData[key]}`}
                                target="_blank"
                                style={{ color: "#7b7bd9" }}
                              >
                                {modalData[key]}
                              </a>
                            </div>
                          </div>
                        );
                      }

                      if (key === "cvLink" && !modalData.cvFilePath) {
                        return (
                          <div key={index}>
                            <h2>CV</h2>
                            <div>
                              <a
                                href={`${modalData[key]}`}
                                target="_blank"
                                style={{ color: "#7b7bd9" }}
                              >
                                Go to Cv
                              </a>
                            </div>
                          </div>
                        );
                      } else if (key === "cvLink" && modalData.cvFilePath) {
                        return (
                          <div key={index}>
                            <h2>CV</h2>
                            <div>
                              <a
                                href={`${BASE_PDF_URL}${modalData["cvFilePath"]}`}
                                target="_blank"
                                style={{ color: "#7b7bd9" }}
                              >
                                Show CV
                              </a>
                            </div>
                          </div>
                        );
                      }
                    })}
                  </div>
                </Modal>
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default JobResponseTable;
