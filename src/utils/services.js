import axios from "axios";
import { publicSalonContact } from "../lib/publicContact";

export const BASE_URL = "https://www.monsoonsalon.com/api/";
export const BASE_URL2 = "https://crm.smartsalon.in/";

const postApiData = (endpoint, apidata, success, failur) => {
  const instance = axios.create({
    baseURL: BASE_URL,
    timeout: 30000,
    headers: {
      "X-Custom-Header": "foobar", // Custom headers if needed
      "Content-Type": "application/json", // Sample content type header
    },
  });
  //
  instance
    .post(endpoint, apidata)
    .then((res) => {
      success(res?.data?.data);
    })
    .catch((error) => {
      failur(error);
    });
};
const getApiCall = (endpoint, success, failur) => {
  const instance = axios.create({
    baseURL: BASE_URL,
    timeout: 30000,
    headers: {
      "X-Custom-Header": "foobar", // Custom headers if needed
      "Content-Type": "application/json", // Sample content type header
    },
  });

  instance
    .get(endpoint)
    .then((res) => {
      const data = res?.data?.data;
      if (endpoint === "salons") {
        success(Array.isArray(data) ? data.map(publicSalonContact) : data);
      } else if (endpoint.startsWith("getSingleSalonDetail?")) {
        success(publicSalonContact(data));
      } else {
        success(data);
      }
    })
    .catch((error) => {
      failur("error", error);
    });
};

export { postApiData, getApiCall };
