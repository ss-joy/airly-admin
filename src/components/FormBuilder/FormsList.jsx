import { useEffect } from "react";
import styles from "./FormsList.module.css";
import { useDispatch } from "react-redux";
import { deleteFormById, getAllForm } from "src/actions/formBuilder.action";
import { useSelector } from "react-redux";
import LoadingSpinner from "@aio/components/Loading";
import { useRouter } from "next/router";
import { BsThreeDotsVertical } from "react-icons/bs";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { toast } from "sonner";
import { airlyBaseUrl } from "urlConfig";

const FormsList = () => {
  const dispatch = useDispatch();
  const { forms, loading } = useSelector((state) => state.formBuilder);

  const router = useRouter();

  useEffect(() => {
    dispatch(getAllForm());
  }, []);

  function gotToFormViewPage(id) {
    if (!id) {
      console.log("No form id found");
      return;
    }
    router.push(`/form-builder/${id}?tab=edit-and-view&sub-tab=all-responses`);
  }

  async function copyText(id) {
    await navigator.clipboard.writeText(`${airlyBaseUrl}forms/${id}`);
    toast.success("Form link copied successfully");
  }

  if (loading) {
    return <LoadingSpinner />;
  }

  if (forms.length === 0) {
    return <div>Please create a form to use first.</div>;
  }
  const deleteForm = (formId) => {
    if (!formId) {
      console.log("No form id found");
      return;
    }
    dispatch(deleteFormById(formId));
    toast.success("Form deleted successfully");
  };

  return (
    <div className={styles.formListContainer}>
      {forms.map((form, index) => {
        return (
          <div className={styles.formListItem} key={index}>
            <span onClick={() => gotToFormViewPage(form?.formId)}>
              {form.formTitle}
            </span>

            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  className={styles.IconButton}
                  aria-label="Customise options"
                >
                  <BsThreeDotsVertical />
                </button>
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className={styles.DropdownMenuContent}
                  sideOffset={5}
                >
                  <DropdownMenu.Item
                    className={styles.DropdownMenuItem}
                    onSelect={() => copyText(form?.formId)}
                  >
                    Copy Form Link
                  </DropdownMenu.Item>

                  <DropdownMenu.Separator
                    className={styles.DropdownMenuSeparator}
                  />
                  <DropdownMenu.Item
                    className={`${styles.DropdownMenuItem} ${styles.dangerZone}`}
                    onSelect={() => deleteForm(form.formId)}
                  >
                    Delete Form
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </div>
        );
      })}
    </div>
  );
};

export default FormsList;
