import { FormSchema } from "../../utils/types";
import FormBuilderClient from "./FormBuilderClient";

interface Props {
  schema: FormSchema;
}

export default function renderFormToHtml({ schema }: Props) {
  return (
    <FormBuilderClient schema={schema} />
  );
}
