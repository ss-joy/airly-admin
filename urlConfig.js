const baseUrl = "http://localhost:5000/";
export const airlyBaseUrl = "http://localhost:3000/";

export const API = `${baseUrl}api/`;
export const BASE_IMAGE_URL = `${baseUrl}api/portfolio/images/`;
export const BASE_PDF_URL = `${baseUrl}api/job_response/files/`;

//for deploy storage
// export const generatePublicUrl = (fileName) => {
//   return `${baseUrl}/public/${fileName}`;
// };

//For cloud storage
export const generatePublicUrl = (fileName) => {
  return `${fileName}`;
};
