import HeaderSection from "@aio/components/HeaderSection";
import FormsList from "src/components/FormBuilder/FormsList";
import CreateForm from "src/components/FormBuilder/CreateForm";
import Hr from "src/components/ui/Hr";

export default function FormBuilder() {
  return (
    <div>
      <CreateForm />

      <HeaderSection heading={`Available forms`} />

      <Hr />

      <FormsList />
    </div>
  );
}
