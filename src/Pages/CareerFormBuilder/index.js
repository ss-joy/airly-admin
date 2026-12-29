import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import styles from "../FormBuilder/FormBuilder.module.css";
import ActionButton from "@aio/components/ActionButton";
import { AiOutlinePlusCircle } from "react-icons/ai";
import HeaderSection from "@aio/components/HeaderSection";
import { useCallback, useEffect, useState } from "react";
import InputField from "src/components/FormBuilder/InputField";
import { generateUniqueId } from "src/helpers/uid-generator";
import { useDispatch, useSelector } from "react-redux";
import {
  addFormField,
  deletFormFieldByFormIdAndFieldId,
  copyField,
  getCareerForm,
  saveFormInputsSorting,
  updateFormData,
} from "../../actions/formBuilder.action";
import useIsElementHovered from "src/hooks/useIsElementHovered";
import LoadingSpinner from "@aio/components/Loading";

const CareerFormBuilder = () => {
  const dispatch = useDispatch();
  const { careerForm, loading } = useSelector((state) => state.formBuilder);

  const { handleMouseEnter, handleMouseLeave, isElementHovered } =
    useIsElementHovered();
  const [sortOccured, setSortOccured] = useState(false);
  const [anyFormFieldWasEdited, setAnyFormFieldWasEdited] = useState(false);

  function getinitialState() {
    if (!careerForm) {
      return [];
    } else {
      return careerForm?.formFields?.map((data) => ({
        ...data,
        id: data.fieldId,
        type: {
          value: data.fieldType,
          label: data.fieldType,
        },
        wasEdited: false,
        optionalTextForLabel: data.optionalText,
      }));
    }
  }
  const [inputFieldList, setInputFieldList] = useState(getinitialState);

  const formId = careerForm?.formId;

  useEffect(() => {
    setInputFieldList(() => {
      return getinitialState();
    });
  }, [careerForm]);

  useEffect(() => {
    dispatch(getCareerForm());
  }, []);

  function handleDrop(res) {
    const { source, destination, type } = res;
    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;
    setSortOccured(true);
    if (type === "ROOT") {
      const items = Array.from(inputFieldList);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);

      setInputFieldList(items);
    }
  }

  const addInputField = () => {
    dispatch(addFormField(formId, inputFieldList.length));
  };

  const handleFieldNameChange = useCallback((id, e) => {
    setInputFieldList((prev) => {
      const newList = prev.map((input) => {
        if (input.id === id) {
          return {
            ...input,
            fieldName: e.target.value,
            type: { ...input.type },
            wasEdited: true,
          };
        } else return { ...input, type: { ...input.type } };
      });
      return newList;
    });
    setAnyFormFieldWasEdited(true);
  }, []);

  const handleOptionalTextChange = useCallback((id, e) => {
    setInputFieldList((prev) => {
      const newList = prev.map((input) => {
        if (input.id === id) {
          return {
            ...input,
            optionalTextForLabel: e.target.value,
            type: { ...input.type },
            wasEdited: true,
          };
        } else return { ...input, type: { ...input.type } };
      });
      return newList;
    });
    setAnyFormFieldWasEdited(true);
  }, []);

  const changeInputFieldType = useCallback((id, selectedType) => {
    setInputFieldList((prev) => {
      const newList = prev.map((data) => {
        if (data.id === id) {
          return {
            ...data,
            type: selectedType,
            fieldType: selectedType.value,
            wasEdited: true,
          };
        } else return { ...data, type: { ...data.type } };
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
            type: { ...input.type },
            wasEdited: true,
          };
        } else return { ...input, type: { ...input.type } };
      });
      return newList;
    });
    setAnyFormFieldWasEdited(true);
  }, []);

  const copyInputField = useCallback((id) => {
    dispatch(
      copyField({
        formId,
        fieldData: inputFieldList.find((data) => data.id === id),
        sortOrder: inputFieldList.length,
      })
    );
  }, []);

  const deleteInputField = (id) => {
    dispatch(deletFormFieldByFormIdAndFieldId({ formId, fieldId: id }));
  };

  const saveFormChanges = async () => {
    dispatch(
      updateFormData({
        formId,
        formFields: inputFieldList
          .filter((data) => {
            return data.wasEdited;
          })
          .map((ele) => ({
            fieldId: ele.fieldId,
            fieldType: ele.fieldType,
            fieldName: ele.fieldName,
            required: ele.required,
            optionalText: ele.optionalTextForLabel,
            id: ele.id,
          })),
      })
    ).then(() => {
      setAnyFormFieldWasEdited(false);
    });
  };

  const saveSorting = () => {
    dispatch(saveFormInputsSorting(inputFieldList)).then(() =>
      setSortOccured(false)
    );
  };

  return (
    <div>
      {careerForm ? (
        <HeaderSection
          heading={`Edit Career form here`}
          rightItem={() => (
            <ActionButton
              onClick={addInputField}
              Icon={AiOutlinePlusCircle}
              label="Add Field"
              disabled={loading}
            />
          )}
        />
      ) : (
        <HeaderSection heading={`Edit Career form here`} />
      )}

      <hr
        style={{
          margin: "20px 0px",
        }}
      />
      {sortOccured ? (
        <div className={`${styles.saveSortingButton}`}>
          <ActionButton
            onClick={saveSorting}
            Icon={AiOutlinePlusCircle}
            label="Save Sorting"
            disabled={loading}
          />
        </div>
      ) : null}

      {loading ? <LoadingSpinner /> : null}

      {!careerForm ? (
        <p
          style={{
            margin: "26px",
          }}
        >
          No form for career yet. You may create a form in the form builder
          section and ask the database admin to regiser it as the career form.
        </p>
      ) : null}
      {anyFormFieldWasEdited ? (
        <div className={styles.saveButton}>
          <ActionButton label="Save Changes" onClick={saveFormChanges} />
        </div>
      ) : null}
      <>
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
                        inputFieldList={inputField}
                        toggleRequiredStatus={toggleRequiredStatus}
                        changeInputFieldType={changeInputFieldType}
                        handleFieldNameChange={handleFieldNameChange}
                        handleOptionalTextChange={handleOptionalTextChange}
                        deleteInputField={deleteInputField}
                        copyInputField={copyInputField}
                        provided={provided}
                        isDndIconHovered={isElementHovered}
                        handleMouseEnter={handleMouseEnter}
                        handleMouseLeave={handleMouseLeave}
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
      </>
    </div>
  );
};

export default CareerFormBuilder;
