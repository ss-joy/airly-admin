import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import styles from "../FormBuilder/FormBuilder.module.css";
import ActionButton from "@aio/components/ActionButton";
import { AiOutlinePlusCircle } from "react-icons/ai";
import HeaderSection from "@aio/components/HeaderSection";
import { useCallback, useEffect, useState } from "react";
import InputField from "src/components/FormBuilder/InputField";
import { useDispatch, useSelector } from "react-redux";
import {
  addFormField,
  deletFormFieldByFormIdAndFieldId,
  copyField,
  updateFormData,
  getAllForm,
  deleteFormById,
  saveOptionsListSorting,
  updateRadioOrCheckboxOptionText,
  updateFormFieldType,
} from "../../actions/formBuilder.action";
import useIsElementHovered from "src/hooks/useIsElementHovered";
import LoadingSpinner from "@aio/components/Loading";
import { useRouter } from "next/router";
import Input from "@aio/components/Input";
import Hr from "src/components/ui/Hr";
import { toast, Toaster } from "sonner";

const EditAndViewForm = () => {
  const dispatch = useDispatch();

  const router = useRouter();
  const formId = router.query.formId;

  useEffect(() => {
    dispatch(getAllForm());
  }, []);

  const { forms, loading } = useSelector((state) => state.formBuilder);

  const form = formId
    ? forms.find((data) => data.formId === parseInt(formId))
    : null;

  const { handleMouseEnter, handleMouseLeave, isElementHovered } =
    useIsElementHovered();
  const [anyFormFieldWasEdited, setAnyFormFieldWasEdited] = useState(false);
  const [
    radioOrCheckBoxListTextwasChanged,
    setRadioOrCheckBoxListTextwasChanged,
  ] = useState(false);
  const [radioOrCheckboxListWasSorted, setRadioOrCheckboxListWasSorted] =
    useState(false);

  function getinitialState() {
    if (!form) {
      return [];
    } else {
      return form?.formFields?.map((data) => ({
        ...data,
        id: data.fieldId,
        //for the select menu
        dropDownValues: {
          value: data.fieldType,
          label: data.fieldType,
        },
        optionalTextForLabel: data?.optionalText ? data?.optionalText : "",
        //keeps track if the text of any radio or checkbox option was edited
        wasRadioOrCheckboxOptionTextEdited: false,
        radioOptionsList: data.radioOptionsList,
        checkboxOptionsList: data.checkboxOptionsList,
        placeholder: data.placeholder,
      }));
    }
  }
  const [formTitle, setFormTitle] = useState(form?.formTitle);

  const [inputFieldList, setInputFieldList] = useState(getinitialState);

  useEffect(() => {
    setInputFieldList(() => {
      return getinitialState();
    });
    setFormTitle(form?.formTitle);
  }, [form]);

  function handleDrop(res) {
    const { source, destination, type } = res;
    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;
    setAnyFormFieldWasEdited(true);
    if (type === "ROOT") {
      const items = Array.from(inputFieldList);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);
      setInputFieldList(items);
    }
  }

  const addInputField = () => {
    dispatch(addFormField(formId, inputFieldList.length)).then(() => {
      toast.success("New Input field created.");
    });
  };

  const handleInputFieldChanges = useCallback((fieldId, e, key) => {
    setInputFieldList((prev) => {
      const newList = prev.map((input) => {
        if (input.id === fieldId) {
          return {
            ...input,
            dropDownValues: { ...input.dropDownValues },
            radioOptionsList: [...input.radioOptionsList],
            checkboxOptionsList: [...input.checkboxOptionsList],
            [key]: e.target.value,
          };
        } else
          return {
            ...input,
            dropDownValues: { ...input.dropDownValues },
            radioOptionsList: [...input.radioOptionsList],
            checkboxOptionsList: [...input.checkboxOptionsList],
          };
      });
      return newList;
    });
    setAnyFormFieldWasEdited(true);
  }, []);

  const toggleRequiredStatus = useCallback((id) => {
    setInputFieldList((prev) => {
      const newList = prev.map((input) => {
        if (id === input.id) {
          return {
            ...input,
            required: !input.required,
            dropDownValues: { ...input.dropDownValues },
            radioOptionsList: [...input.radioOptionsList],
          };
        } else
          return {
            ...input,
            dropDownValues: { ...input.dropDownValues },
            radioOptionsList: [...input.radioOptionsList],
          };
      });
      return newList;
    });
    setAnyFormFieldWasEdited(true);
  }, []);

  const changeInputFieldType = (id, selectedType) => {
    if (!formId || !id) return;
    dispatch(
      updateFormFieldType({
        formId: +formId,
        fieldId: id,
        selectedType: selectedType.value,
      })
    );
  };

  const copyInputField = (id) => {
    dispatch(
      copyField({
        formId,
        fieldData: inputFieldList.find((data) => data.id === id),
        sortOrder: inputFieldList.length,
      })
    );
  };

  const deleteInputField = (id) => {
    dispatch(deletFormFieldByFormIdAndFieldId({ formId, fieldId: id })).then(
      () => {
        toast.success("Input field deleted!");
      }
    );
  };

  const handleFormTitleChange = (e) => {
    setFormTitle(e.target.value);
    setAnyFormFieldWasEdited(true);
  };

  const saveFormChanges = async () => {
    dispatch(
      updateFormData({
        formId,
        formTitle,
        formFields: inputFieldList.map((ele) => ({
          fieldId: ele.fieldId,
          fieldName: ele.fieldName,
          required: ele.required,
          optionalText: ele.optionalTextForLabel,
          id: ele.id,
          placeholder: ele.placeholder,
        })),
      })
    ).then(() => {
      setAnyFormFieldWasEdited(false);
      toast.success("Changes applied!");
    });
  };

  const handleFormRadioOptionsChange = () => {
    const fieldsWithEditedRadioOrCheckbox = inputFieldList.filter(
      (inputField) => inputField.wasRadioOrCheckboxOptionTextEdited
    );
    const data = fieldsWithEditedRadioOrCheckbox.map((data) => ({
      fieldId: data.fieldId,
      radioOrCheckboxList:
        data.fieldType === "radio"
          ? data.radioOptionsList
          : data.checkboxOptionsList,
    }));
    dispatch(updateRadioOrCheckboxOptionText(formId, data)).then(() => {
      setRadioOrCheckBoxListTextwasChanged(false);
    });
  };

  const deleteForm = () => {
    if (!formId) return;
    dispatch(deleteFormById(formId)).then(() => {
      router.push("/form-builder");
    });
  };

  const handleRadioOrCheckboxListSorting = () => {
    const sortedRadioAndCheckboxOptionsList = inputFieldList
      .filter(
        (inputField) =>
          inputField.fieldType === "radio" ||
          inputField.fieldType === "checkbox"
      )
      .map((data) => {
        if (data.fieldType === "radio") {
          return data.radioOptionsList;
        } else if (data.fieldType === "checkbox") {
          return data.checkboxOptionsList;
        }
      });

    dispatch(saveOptionsListSorting(sortedRadioAndCheckboxOptionsList)).then(
      () => setRadioOrCheckboxListWasSorted(false)
    );
  };

  return (
    <div>
      <HeaderSection
        heading={"View and Edit Forms"}
        rightItem={() => (
          <ActionButton
            onClick={addInputField}
            Icon={AiOutlinePlusCircle}
            label="Add Field"
            disabled={loading}
          />
        )}
      />
      <Hr />

      {radioOrCheckboxListWasSorted ? (
        <div className={`${styles.saveSortingButton}`}>
          <ActionButton
            onClick={handleRadioOrCheckboxListSorting}
            Icon={AiOutlinePlusCircle}
            label="Save Options Sorting"
            disabled={loading}
          />
        </div>
      ) : null}

      {/* handle form title */}
      <div className={styles.formTitle}>
        <h1>Form Title</h1>
        <Input
          value={formTitle}
          onChange={handleFormTitleChange}
          placeholder="Enter form title here"
        />
      </div>

      {loading ? <LoadingSpinner /> : null}

      {!form ? (
        <p
          style={{
            margin: "26px",
          }}
        >
          This form does not exist anymore.
        </p>
      ) : null}

      {anyFormFieldWasEdited ? (
        <div className={styles.saveButton}>
          <ActionButton label="Save Changes" onClick={saveFormChanges} />
        </div>
      ) : null}

      {radioOrCheckBoxListTextwasChanged ? (
        <div className={styles.saveButton}>
          <ActionButton
            label="Save Changed Options"
            onClick={handleFormRadioOptionsChange}
          />
        </div>
      ) : null}
      <>
        {inputFieldList.length === 0 && form ? (
          <p
            style={{
              margin: "26px",
              textAlign: "center",
            }}
          >
            This form does not have any fields yet. You may add some.
          </p>
        ) : (
          <DragDropContext onDragEnd={handleDrop}>
            <Droppable droppableId="list-of-form-fields" type="ROOT">
              {(provided) => (
                <div
                  className={styles.inputFieldsContainer}
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                >
                  {inputFieldList.map((inputField, id) => (
                    <Draggable
                      key={inputField.id}
                      draggableId={inputField.id.toString()}
                      index={id}
                      isDragDisabled={!isElementHovered}
                    >
                      {(provided) => (
                        <InputField
                          key={id}
                          formId={formId}
                          inputField={inputField}
                          toggleRequiredStatus={toggleRequiredStatus}
                          changeInputFieldType={changeInputFieldType}
                          handleInputFieldChanges={handleInputFieldChanges}
                          deleteInputField={deleteInputField}
                          copyInputField={copyInputField}
                          provided={provided}
                          isDndIconHovered={isElementHovered}
                          handleMouseEnter={handleMouseEnter}
                          handleMouseLeave={handleMouseLeave}
                          setInputFieldList={setInputFieldList}
                          setRadioOrCheckBoxListTextwasChanged={
                            setRadioOrCheckBoxListTextwasChanged
                          }
                          radioOrCheckBoxListTextwasChanged={
                            radioOrCheckBoxListTextwasChanged
                          }
                          setRadioOrCheckboxListWasSorted={
                            setRadioOrCheckboxListWasSorted
                          }
                          radioOrCheckboxListWasSorted={
                            radioOrCheckboxListWasSorted
                          }
                          ref={provided.innerRef}
                        />
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </>
      <div
        className={styles.saveButton}
        style={{
          marginBottom: "24px",
        }}
      >
        <ActionButton label="Delete Form" onClick={deleteForm} />
      </div>
      <Toaster />
    </div>
  );
};

export default EditAndViewForm;
