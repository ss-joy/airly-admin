import axios from "../helpers/axios";
import { API } from "urlConfig";
import { formBuilderConstants } from "./constants";
import { AxiosError } from "axios";

const baseURL = API;

const commonErrorMessage = {
  message: "Something went wrong",
};

export const getCareerForm = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.GET_CAREER_FORM_REQUEST });
      const resp = await axios.get(`${baseURL}form-builder/career`);
      dispatch({
        type: formBuilderConstants.GET_CAREER_FORM_SUCCESS,
        payload: resp.data,
      });
    } catch (error) {
      dispatch({
        type: formBuilderConstants.GET_CAREER_FORM_FAILURE,
        payload: error,
      });
    }
  };
};

export const getAllForm = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.GET_ALL_FORM_REQUEST });
      const resp = await axios.get(`${baseURL}form-builder`);

      dispatch({
        type: formBuilderConstants.GET_ALL_FORM_SUCCESS,
        payload: resp.data,
      });
    } catch (error) {
      dispatch({
        type: formBuilderConstants.GET_ALL_FORM_FAILURE,
        payload: error,
      });
    }
  };
};

export const createForm = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.CREATE_FORM_REQUEST });
      const resp = await axios.post(`${baseURL}form-builder`, { data });

      dispatch({
        type: formBuilderConstants.CREATE_FORM_SUCCESS,
        payload: resp.data.formId,
      });
      dispatch(getAllForm());
    } catch (error) {
      dispatch({
        type: formBuilderConstants.CREATE_FORM_FAILURE,
        payload: error,
      });
    }
  };
};

export const updateFormData = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.UPDATE_FORM_REQUEST });
      const res = await axios.patch(
        `${baseURL}form-builder/form-field?update_type=full`,
        data
      );
      dispatch({
        type: formBuilderConstants.UPDATE_FORM_SUCCESS,
        payload: res?.data,
      });
      dispatch(getAllForm());
    } catch (err) {
      console.log(err);
      dispatch({
        type: formBuilderConstants.UPDATE_FORM_FAILURE,
        payload: err,
      });
    }
  };
};

export const updateFormFieldType = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.UPDATE_FORM_REQUEST });
      const res = await axios.patch(
        `${baseURL}form-builder/form-field?update_type=only-type`,
        data
      );
      dispatch({
        type: formBuilderConstants.UPDATE_FORM_SUCCESS,
        payload: res?.data,
      });
      dispatch(getAllForm());
    } catch (err) {
      console.log(err);
      dispatch({
        type: formBuilderConstants.UPDATE_FORM_FAILURE,
        payload: err,
      });
    }
  };
};

export const getFormResponsesByFormId = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.GET_FORM_RESPONSES_REQUEST });
      const resp = await axios.get(`${baseURL}form-builder/response/${data}`);
      dispatch({
        type: formBuilderConstants.GET_FORM_RESPONSES_SUCCESS,
        payload: resp?.data,
      });
    } catch (error) {
      dispatch({
        type: formBuilderConstants.GET_FORM_RESPONSES_FAILURE,
        payload: error,
      });
    }
  };
};

export const deletFormFieldByFormIdAndFieldId = ({ formId, fieldId }) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.DELETE_FORM_FIELD_REQUEST });
      const resp = await axios.delete(
        `${baseURL}form-builder/${formId}/${fieldId}`
      );
      dispatch({ type: formBuilderConstants.DELETE_FORM_FIELD_SUCCESS });
      dispatch(getAllForm());
      dispatch(getFormResponsesByFormId(formId));
    } catch (error) {
      dispatch({
        type: formBuilderConstants.DELETE_FORM_FIELD_FAILURE,
        payload: error,
      });
    }
  };
};

export const addFormField = (formId, sortOrder) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.ADD_FORM_FIELD_REQUEST });
      const resp = await axios.post(`${baseURL}form-builder/form-field`, {
        formId,
        sortOrder,
      });
      dispatch({ type: formBuilderConstants.ADD_FORM_FIELD_SUCCESS });
      dispatch(getAllForm());
    } catch (error) {
      dispatch({
        type: formBuilderConstants.ADD_FORM_FIELD_FAILURE,
        payload: error,
      });
    }
  };
};

export const copyField = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.COPY_FORM_FIELD_REQUEST });
      await axios.post(`${baseURL}form-builder/form-field/copy`, data);
      dispatch({ type: formBuilderConstants.COPY_FORM_FIELD_SUCCESS });
      dispatch(getAllForm());
    } catch (error) {
      dispatch({
        type: formBuilderConstants.ADD_FORM_FIELD_FAILURE,
        payload: error,
      });
    }
  };
};

export const deleteFormById = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.DELETE_FORM_REQUEST });
      await axios.delete(`${baseURL}form-builder/${data}`, data);
      dispatch({ type: formBuilderConstants.DELETE_FORM_SUCCESS });
      dispatch(getAllForm());
    } catch (error) {
      dispatch({
        type: formBuilderConstants.DELETE_FORM_FAILURE,
        payload: error,
      });
    }
  };
};

export const deleteFormResponseByResponseId = (responseId, formId) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.DELETE_FORM_RESPONSE_REQUEST });

      await axios.delete(`${baseURL}form-builder/response/${responseId}`);
      dispatch({
        type: formBuilderConstants.DELETE_FORM_RESPONSE_SUCCESS,
      });
      dispatch(getFormResponsesByFormId(formId));
    } catch (error) {
      dispatch({
        type: formBuilderConstants.DELETE_FORM_RESPONSE_FAILURE,
        payload: error,
      });
    }
  };
};
//todo
// export const registerFormAsCareerForm = (formId) => {
//   return async (dispatch) => {
//     try {
//       dispatch({ type: formBuilderConstants.DELETE_FORM_RESPONSE_REQUEST });

//       await axios.post(`${baseURL}form-builder/register/career`, {
//         formId,
//       });
//       dispatch({
//         type: formBuilderConstants.DELETE_FORM_RESPONSE_SUCCESS,
//       });
//       dispatch(getCareerForm());
//     } catch (error) {
//       dispatch({
//         type: formBuilderConstants.DELETE_FORM_RESPONSE_FAILURE,
//         payload: error,
//       });
//     }
//   };
// };

// export const unregisterFormAsCareerForm = (formId) => {
//   return async (dispatch) => {
//     try {
//       dispatch({ type: formBuilderConstants.DELETE_FORM_RESPONSE_REQUEST });

//       await axios.post(`${baseURL}/form-builder/unregister/career`, {
//         formId,
//       });
//       dispatch({
//         type: formBuilderConstants.DELETE_FORM_RESPONSE_SUCCESS,
//       });
//       dispatch(getCareerForm());
//     } catch (error) {
//       dispatch({
//         type: formBuilderConstants.DELETE_FORM_RESPONSE_FAILURE,
//         payload: error,
//       });
//     }
//   };
// };

/**
 * radio button related actions
 */

export const addRadioOrCheckBoxByFormIdAndFieldId = (
  formId,
  fieldId,
  sortOrder,
  type
) => {
  return async (dispatch) => {
    try {
      // dispatch({ type: formBuilderConstants.DELETE_FORM_RESPONSE_REQUEST });

      await axios.post(`${baseURL}form-builder/form-field/radios-checkboxes`, {
        sortOrder: sortOrder,
        formId: formId,
        fieldId: fieldId,
        type: type,
      });
      dispatch(getAllForm());
    } catch (error) {
      console.log(error);
      // if (err instanceof AxiosError) {
      //   dispatch({
      //     type: formConstants.SUBMIT_FORM_FAILURE,
      //     payload: err?.response?.data,
      //   });
      // } else {
      //   dispatch({
      //     type: formConstants.SUBMIT_FORM_FAILURE,
      //     payload: commonErrorMessage,
      //   });
      // }
    }
  };
};

export const deleteRadioOrCheckboxOptionById = (radioOrCheckBoxId) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.DELETE_RADIO_OPTION_REQUEST });
      await axios.delete(
        `${baseURL}/form-builder/form-field/radios-checkboxes/${radioOrCheckBoxId}`
      );
      dispatch({ type: formBuilderConstants.DELETE_RADIO_OPTION_SUCCESS });
      dispatch(getAllForm());
    } catch (error) {
      console.log(error);
      if (error instanceof AxiosError) {
        dispatch({
          type: formBuilderConstants.DELETE_RADIO_OPTION_FAILURE,
          payload: err?.response?.data,
        });
      } else {
        dispatch({
          type: formBuilderConstants.DELETE_RADIO_OPTION_FAILURE,
          payload: commonErrorMessage,
        });
      }
    }
  };
};

export const updateRadioOrCheckboxOptionText = (formId, data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: formBuilderConstants.UPDATE_RADIO_OPTION_REQUEST });
      await axios.patch(
        `${baseURL}/form-builder/form-field/radios-checkboxes/`,
        {
          formId,
          data,
        }
      );
      dispatch({ type: formBuilderConstants.UPDATE_RADIO_OPTION_SUCCESS });
      dispatch(getAllForm());
    } catch (error) {
      console.log(error);
      if (error instanceof AxiosError) {
        dispatch({
          type: formBuilderConstants.UPDATE_RADIO_OPTION_FAILURE,
          payload: error?.response?.data,
        });
      } else {
        dispatch({
          type: formBuilderConstants.UPDATE_RADIO_OPTION_FAILURE,
          payload: commonErrorMessage,
        });
      }
    }
  };
};

export const saveOptionsListSorting = (data) => {
  return async (dispatch) => {
    console.log(data);
    try {
      dispatch({
        type: formBuilderConstants.UPDATE_RADIO_OPTION_SORTING_REQUEST,
      });
      await axios.post(
        `${baseURL}/form-builder/form-field/radios-checkboxes/sort`,
        {
          data,
        }
      );
      dispatch({
        type: formBuilderConstants.UPDATE_RADIO_OPTION_SORTING_SUCCESS,
      });
      dispatch(getAllForm());
    } catch (error) {
      console.log(error);
      if (error instanceof AxiosError) {
        dispatch({
          type: formBuilderConstants.UPDATE_RADIO_OPTION_SORTING_FAILURE,
          payload: error?.response?.data,
        });
      } else {
        dispatch({
          type: formBuilderConstants.UPDATE_RADIO_OPTION_SORTING_FAILURE,
          payload: commonErrorMessage,
        });
      }
    }
  };
};
