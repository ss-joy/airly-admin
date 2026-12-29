import { careerConstants } from "../actions/constants";

const initialState = {
  careers: [],
  loading: false,
  skills: [],
  error: null,
  jobPostResponses: [],
  notExpiredCareers: [],
  expiredCareers: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case careerConstants.ADD_CAREER_REQUEST:
      state = {
        ...state,
        loading: true,
      };
      break;
    case careerConstants.ADD_CAREER_SUCCESS:
      state = {
        ...state,
        error: null,
        loading: false,
      };
      break;
    case careerConstants.ADD_CAREER_FAILURE:
      state = {
        ...state,
        loading: false,
        error: action.payload,
      };
      break;

    case careerConstants.GET_ALL_SKILL_REQUEST:
      state = {
        ...state,
        error: null,
        loading: true,
      };
      break;
    case careerConstants.GET_ALL_SKILL_SUCCESS:
      state = {
        ...state,
        loading: false,
        error: null,
        skills: [...action.payload],
      };
      break;
    case careerConstants.GET_ALL_SKILL_FAILURE:
      state = {
        ...state,
        loading: false,
        error: action.payload,
      };
      break;

    case careerConstants.ADD_SKILL_REQUEST:
      state = {
        ...state,
        loading: true,
      };
      break;
    case careerConstants.ADD_SKILL_SUCCESS:
      state = {
        ...state,
        error: null,
        loading: false,
      };
      break;
    case careerConstants.ADD_SKILL_FAILURE:
      state = {
        ...state,
        loading: false,
        error: action.payload,
      };
      break;

    case careerConstants.GET_ALL_CAREERS_REQUEST:
      state = {
        ...state,
        error: null,
        loading: true,
      };
      break;
    case careerConstants.GET_ALL_CAREERS_SUCCESS:
      state = {
        ...state,
        loading: false,
        error: null,
        careers: [...action.payload],
      };
      break;
    case careerConstants.GET_ALL_CAREERS_FAILURE:
      state = {
        ...state,
        loading: false,
        error: action.payload,
      };
      break;

    case careerConstants.GET_ALL_CAREERS_FOR_ADMIN_VIEW_REQUEST:
      state = {
        ...state,
        error: null,
        loading: true,
      };
      break;
    case careerConstants.GET_ALL_CAREERS_FOR_ADMIN_VIEW_SUCCESS:
      state = {
        ...state,
        loading: false,
        error: null,
        expiredCareers: [...action.payload.expiredCareerList],
        notExpiredCareers: [...action.payload.notExpiredCareerList],
      };
      break;
    case careerConstants.GET_ALL_CAREERS_FOR_ADMIN_VIEW_FAILURE:
      state = {
        ...state,
        loading: false,
        error: action.payload,
      };
      break;

    case careerConstants.DELETE_CAREER_BY_ID_REQUEST:
      state = {
        ...state,
        error: null,
        loading: true,
      };
      break;
    case careerConstants.DELETE_CAREER_BY_ID_SUCCESS:
      state = {
        ...state,
        loading: false,
        error: null,
      };
      break;
    case careerConstants.DELETE_CAREER_BY_ID_FAILURE:
      state = {
        ...state,
        loading: false,
        error: action.payload,
      };
      break;

    case careerConstants.GET_ALL_JOB_POST_REQUEST:
      state = {
        ...state,
        error: null,
        loading: true,
      };
      break;
    case careerConstants.GET_ALL_JOB_POST_SUCCESS:
      state = {
        ...state,
        loading: false,
        error: null,
        jobPostResponses: [...action.payload],
      };
      break;
    case careerConstants.GET_ALL_JOB_POST_FAILURE:
      state = {
        ...state,
        loading: false,
        error: action.payload,
      };
      break;
  }

  return state;
};
