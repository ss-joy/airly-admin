import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd";
import { FaRegCircle } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { CiCirclePlus } from "react-icons/ci";
import styles from "./RadioButton.module.css";
import {
  addRadioOrCheckBoxByFormIdAndFieldId,
  deleteRadioOrCheckboxOptionById,
} from "src/actions/formBuilder.action";
import { useDispatch } from "react-redux";

const RadioButton = ({
  setInputFieldList,
  inputField,
  formId,
  setRadioOrCheckBoxListTextwasChanged,
  setRadioOrCheckboxListWasSorted,
  radioOrCheckboxListWasSorted,
}) => {
  const dispatch = useDispatch();

  function addOption() {
    if (!formId) return;
    dispatch(
      addRadioOrCheckBoxByFormIdAndFieldId(
        formId,
        inputField.fieldId,
        inputField.radioOptionsList.length,
        "Radio"
      )
    );
  }

  function handleRadioOptionTextChange(radioOptionId, e) {
    setInputFieldList((prev) => {
      return prev.map((data) => {
        if (data.fieldType === "radio" && data.fieldId === inputField.fieldId) {
          const newOptionsList = data.radioOptionsList.map((radioOption) => {
            if (radioOption.id === radioOptionId) {
              return {
                ...radioOption,
                optionName: e.target.value,
              };
            } else {
              return { ...radioOption };
            }
          });
          return {
            ...data,
            dropDownValues: { ...data.dropDownValues },
            radioOptionsList: newOptionsList,
            wasRadioOrCheckboxOptionTextEdited: true,
          };
        } else {
          return {
            ...data,
            dropDownValues: { ...data.dropDownValues },
            radioOptionsList: [...data.radioOptionsList],
          };
        }
      });
    });
  }

  function deleteRadioOption(id) {
    dispatch(deleteRadioOrCheckboxOptionById(id));
  }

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
      const items = Array.from(inputField.radioOptionsList);
      const [reorderedItem] = items.splice(source.index, 1);
      items.splice(destination.index, 0, reorderedItem);
      setInputFieldList((prev) => {
        return prev.map((data) => {
          if (data.fieldId === inputField.fieldId) {
            return {
              ...data,
              dropDownValues: { ...data.dropDownValues },
              radioOptionsList: items,
              checkboxOptionsList: [...data.checkboxOptionsList],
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
                {inputField.radioOptionsList?.map((radioInputOption, id) => {
                  return (
                    <Draggable
                      key={radioInputOption.id}
                      draggableId={radioInputOption.id.toString()}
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
                            <FaRegCircle />{" "}
                            <input
                              type="text"
                              value={radioInputOption.optionName}
                              onChange={(e) => {
                                setRadioOrCheckBoxListTextwasChanged(true);
                                handleRadioOptionTextChange(
                                  radioInputOption.id,
                                  e
                                );
                              }}
                            />{" "}
                            <RxCross2
                              className={styles.radioDeleteButton}
                              onClick={() =>
                                deleteRadioOption(radioInputOption.id)
                              }
                            />
                          </div>
                        );
                      }}
                    </Draggable>
                  );
                })}
                <div className={styles.radioOptionAdd} onClick={addOption}>
                  <CiCirclePlus /> <p>Add Option</p>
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

export default RadioButton;
