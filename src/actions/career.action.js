import axios from "../helpers/axios";

import { API } from "urlConfig";
import { careerConstants } from "./constants";

const baseURL = API;
export const getCareers = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.GET_ALL_CAREERS_REQUEST });
      const res = await axios.get(`${baseURL}careers`);
      dispatch({
        type: careerConstants.GET_ALL_CAREERS_SUCCESS,
        payload: res?.data,
      });
    } catch (err) {
      console.log(err);
      dispatch({
        type: careerConstants.GET_ALL_CAREERS_FAILURE,
        payload: err,
      });
    }
  };
};

export const getCareersForAdminView = () => {
  return async (dispatch) => {
    try {
      dispatch({
        type: careerConstants.GET_ALL_CAREERS_FOR_ADMIN_VIEW_REQUEST,
      });
      const res = await axios.get(`${baseURL}careers/admin`);
      dispatch({
        type: careerConstants.GET_ALL_CAREERS_FOR_ADMIN_VIEW_SUCCESS,
        payload: res?.data,
      });
    } catch (err) {
      console.log(err);
      dispatch({
        type: careerConstants.GET_ALL_CAREERS_FOR_ADMIN_VIEW_FAILURE,
        payload: err,
      });
    }
  };
};

export const addCareer = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.ADD_CAREER_REQUEST });
      console.log(data);
      const res = await axios.post(`${baseURL}careers/create`, data);
      if (res.status === 201) {
        dispatch({
          type: careerConstants.ADD_CAREER_SUCCESS,
        });
        dispatch(getCareersForAdminView());
      }
    } catch (error) {
      console.log(error);
      dispatch({
        type: careerConstants.ADD_CAREER_FAILURE,
        payload: error,
      });
    }
  };
};

export const getSkills = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.GET_ALL_SKILL_REQUEST });
      const res = await axios.get(`${baseURL}careers/skills`);
      dispatch({
        type: careerConstants.GET_ALL_SKILL_SUCCESS,
        payload: res?.data,
      });
    } catch (err) {
      console.log(err);
      dispatch({
        type: careerConstants.GET_ALL_SKILL_FAILURE,
        payload: err,
      });
    }
  };
};

export const addNewSkill = (data) => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.ADD_SKILL_REQUEST });
      await axios.post(`${baseURL}careers/skills`, {
        newSkill: data,
      });
      dispatch({
        type: careerConstants.ADD_SKILL_SUCCESS,
      });
      dispatch(getSkills());
    } catch (error) {
      console.log(error);
      dispatch({
        type: careerConstants.ADD_SKILL_FAILURE,
        payload: error,
      });
    }
  };
};

export const deleteCareer = (careerId) => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.DELETE_CAREER_BY_ID_REQUEST });
      await axios.delete(`${baseURL}careers/${careerId}`);
      dispatch({
        type: careerConstants.DELETE_CAREER_BY_ID_SUCCESS,
      });
      dispatch(getCareersForAdminView());
    } catch (error) {
      console.log(error);
      dispatch({
        type: careerConstants.DELETE_CAREER_BY_ID_FAILURE,
        payload: error,
      });
    }
  };
};

export const updateCareerById = (data) => {
  return async (dispatch) => {
    try {
      dispatch({
        type: careerConstants.UPDATE_CAREER_REQUEST,
      });
      await axios.patch(`${baseURL}careers`, {
        data,
      });
      dispatch({
        type: careerConstants.UPDATE_CAREER_SUCCESS,
      });
      dispatch(getCareersForAdminView());
    } catch (error) {
      console.log(error);
      dispatch({
        type: careerConstants.UPDATE_CAREER_FAILURE,
      });
    }
  };
};

export const getAllJobPostResponse = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.GET_ALL_JOB_POST_REQUEST });
      const res = await axios.get(`${baseURL}careers/response`);
      dispatch({
        type: careerConstants.GET_ALL_JOB_POST_SUCCESS,
        payload: res?.data?.data,
      });
    } catch (error) {
      console.log(error);
      dispatch({
        type: careerConstants.GET_ALL_JOB_POST_FAILURE,
        payload: error,
      });
    }
  };
};
