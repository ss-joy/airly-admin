import { formBuilderConstants } from "../actions/constants";

const initialState = {
  loading: false,
  error: null,
  forms: [],
  careerForm: null,
  createdFormId: null,
  singleFormResponses: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case formBuilderConstants.CREATE_FORM_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.CREATE_FORM_SUCCESS:
      state = {
        ...state,
        error: null,
        loading: false,
        forms: [...state.forms],
        createdFormId: action.payload,
      };
      break;
    case formBuilderConstants.CREATE_FORM_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.UPDATE_FORM_TITLE_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.UPDATE_FORM_TITLE_SUCCESS:
      state = {
        ...state,
        error: null,
        loading: false,
        forms: [...state.forms],
      };
      break;
    case formBuilderConstants.UPDATE_FORM_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.DELETE_FORM_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.DELETE_FORM_SUCCESS:
      state = {
        ...state,
        error: null,
        loading: false,
        forms: [...state.forms],
      };
      break;
    case formBuilderConstants.DELETE_FORM_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.GET_ALL_FORM_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.GET_ALL_FORM_SUCCESS:
      state = {
        ...state,
        error: null,
        loading: false,
        forms: [...action.payload],
      };
      break;
    case formBuilderConstants.GET_ALL_FORM_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.SAVE_FORM_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.SAVE_FORM_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.SAVE_FORM_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.GET_CAREER_FORM_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.GET_CAREER_FORM_SUCCESS:
      state = {
        ...state,
        error: null,
        loading: false,
        forms: [...state.forms],
        careerForm: { ...action.payload },
      };
      break;
    case formBuilderConstants.GET_CAREER_FORM_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.DELETE_FORM_FIELD_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.DELETE_FORM_FIELD_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.DELETE_FORM_FIELD_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.ADD_FORM_FIELD_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.ADD_FORM_FIELD_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.ADD_FORM_FIELD_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.COPY_FORM_FIELD_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.COPY_FORM_FIELD_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.COPY_FORM_FIELD_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.UPDATE_FORM_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.UPDATE_FORM_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.UPDATE_FORM_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.SAVE_SORTING_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        loading: true,
      };
      break;
    case formBuilderConstants.SAVE_SORTING_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.SAVE_SORTING_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        loading: false,
        error: action.payload,
      };
      break;

    case formBuilderConstants.GET_FORM_RESPONSES_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        loading: true,
      };
      break;
    case formBuilderConstants.GET_FORM_RESPONSES_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...action.payload],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.GET_FORM_RESPONSES_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: action.payload,
        loading: false,
      };
      break;

    case formBuilderConstants.DELETE_FORM_RESPONSE_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        loading: true,
      };
      break;
    case formBuilderConstants.DELETE_FORM_RESPONSE_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.DELETE_FORM_RESPONSE_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: action.payload,
        loading: false,
      };
      break;
    //career section[later]
    // case formBuilderConstants.REGISTER_AS_CAREER_FORM_REQUEST:
    //   state = {
    //     ...state,
    //     forms: [...state.forms],
    //     singleFormResponses: [...state.singleFormResponses],
    //     loading: true,
    //   };
    //   break;
    // case formBuilderConstants.REGISTER_AS_CAREER_FORM_SUCCESS:
    //   state = {
    //     ...state,
    //     forms: [...state.forms],
    //     singleFormResponses: [...state.singleFormResponses],
    //     error: null,
    //     loading: false,
    //   };
    //   break;
    // case formBuilderConstants.REGISTER_AS_CAREER_FORM_FAILURE:
    //   state = {
    //     ...state,
    //     forms: [...state.forms],
    //     singleFormResponses: [...state.singleFormResponses],
    //     error: action.payload,
    //     loading: false,
    //   };
    //   break;

    case formBuilderConstants.DELETE_RADIO_OPTION_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        loading: true,
      };
      break;
    case formBuilderConstants.DELETE_RADIO_OPTION_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.DELETE_RADIO_OPTION_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: action.payload,
        loading: false,
      };
      break;

    case formBuilderConstants.UPDATE_RADIO_OPTION_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        loading: true,
      };
      break;
    case formBuilderConstants.UPDATE_RADIO_OPTION_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.UPDATE_RADIO_OPTION_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: action.payload,
        loading: false,
      };
      break;

    case formBuilderConstants.UPDATE_RADIO_OPTION_SORTING_REQUEST:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        loading: true,
      };
      break;
    case formBuilderConstants.UPDATE_RADIO_OPTION_SORTING_SUCCESS:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: null,
        loading: false,
      };
      break;
    case formBuilderConstants.UPDATE_RADIO_OPTION_SORTING_FAILURE:
      state = {
        ...state,
        forms: [...state.forms],
        singleFormResponses: [...state.singleFormResponses],
        error: action.payload,
        loading: false,
      };
      break;
  }

  return state;
};
