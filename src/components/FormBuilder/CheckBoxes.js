import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { FaRegCircle } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { CiCirclePlus } from "react-icons/ci";
import { FaRegSquareCheck } from "react-icons/fa6";
import { CiSquarePlus } from "react-icons/ci";
import styles from "./RadioButton.module.css";
import {
  addRadioOrCheckBoxByFormIdAndFieldId,
  deleteRadioOrCheckboxOptionById,
} from "src/actions/formBuilder.action";
import { useDispatch } from "react-redux";

const CheckBoxes = ({
  setInputFieldList,
  inputField,
  formId,
  setRadioOrCheckBoxListTextwasChanged,
  setRadioOrCheckboxListWasSorted,
  radioOrCheckboxListWasSorted,
}) => {
  const dispatch = useDispatch();
  // done
  function addOption() {
    if (!formId) return;
    dispatch(
      addRadioOrCheckBoxByFormIdAndFieldId(
        formId,
        inputField.fieldId,
        inputField.checkboxOptionsList.length,
        "Checkbox"
      )
    );
  }
  // done
  function handleCheckBoxOptionTextChange(checkboxOptionId, e) {
    setInputFieldList((prev) => {
      return prev.map((data) => {
        if (
          data.fieldType === "checkbox" &&
          data.fieldId === inputField.fieldId
        ) {
          const newOptionsList = data.checkboxOptionsList.map(
            (checkboxOption) => {
              if (checkboxOption.id === checkboxOptionId) {
                return {
                  ...checkboxOption,
                  optionName: e.target.value,
                };
              } else {
                return { ...checkboxOption };
              }
            }
          );
          return {
            ...data,
            dropDownValues: { ...data.dropDownValues },
            checkboxOptionsList: newOptionsList,
            wasRadioOrCheckboxOptionTextEdited: true,
          };
        } else {
          return {
            ...data,
            dropDownValues: { ...data.dropDownValues },
            radioOptionsList: [...data.radioOptionsList],
            checkboxOptionsList: [...data.checkboxOptionsList],
          };
        }
      });
    });
  }
  //  done
  function deleteCheckboxOption(id) {
    dispatch(deleteRadioOrCheckboxOptionById(id));
  }
  // done
  function handleDrop(res) {
    const { source, destination, type } = res;
    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;
    setRadioOrCheckboxListWasSorted(true);
    if (type === "ROOT") {
      const items = Array.from(inputField.checkboxOptionsList);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);
      setInputFieldList((prev) => {
        return prev.map((data) => {
          if (data.fieldId === inputField.fieldId) {
            return {
              ...data,
              dropDownValues: { ...data.dropDownValues },
              checkboxOptionsList: items,
              radioOptionsList: [...data.radioOptionsList],
            };
          } else {
          }
          return {
            ...data,
            dropDownValues: { ...data.dropDownValues },
            checkboxOptionsList: [...data.checkboxOptionsList],
            radioOptionsList: [...data.radioOptionsList],
          };
        });
      });
    }
  }

  return (
    <>
      <DragDropContext onDragEnd={handleDrop}>
        <Droppable droppableId="list-of-radio-options" type="ROOT">
          {(provided) => {
            return (
              <div
                className={styles.radioOptionsContainer}
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                {inputField.checkboxOptionsList?.map((checkboxOption, id) => {
                  return (
                    <Draggable
                      key={checkboxOption.id}
                      draggableId={checkboxOption.id.toString()}
                      index={id}
                      // isDragDisabled={!isElementHovered}
                    >
                      {(provided) => {
                        // each option for radio buttons
                        return (
                          <div
                            className={styles.radioOption}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            ref={provided.innerRef}
                          >
                            <FaRegSquareCheck />{" "}
                            <input
                              type="text"
                              value={checkboxOption.optionName}
                              onChange={(e) => {
                                setRadioOrCheckBoxListTextwasChanged(true);
                                handleCheckBoxOptionTextChange(
                                  checkboxOption.id,
                                  e
                                );
                              }}
                            />{" "}
                            <RxCross2
                              className={styles.radioDeleteButton}
                              onClick={() =>
                                deleteCheckboxOption(checkboxOption.id)
                              }
                            />
                          </div>
                        );
                      }}
                    </Draggable>
                  );
                })}
                <div className={styles.radioOptionAdd} onClick={addOption}>
                  <CiSquarePlus /> <p>Add Option</p>
                </div>

                {provided.placeholder}
              </div>
            );
          }}
        </Droppable>
      </DragDropContext>
    </>
  );
};

export default CheckBoxes;
