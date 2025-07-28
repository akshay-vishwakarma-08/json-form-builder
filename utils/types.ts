export type FieldType =
  | "text"
  | "email"
  | "number"
  | "select"
  | "radio"
  | "checkbox"
  | "textarea";

export interface Field {
  db_column_name: string;
  data_type: string;
  is_required?: boolean;
  max_length?: number;
  config: {
    field_type: FieldType;
    label: string;
    placeholder?: string;
    required?: boolean;
    options?: string[];
  };
}

export interface Column {
  column_name: string;
  column_order: number;
  fields: Field[];
}

export interface Row {
  row_name: string;
  row_order: number;
  columns: Column[];
}

export interface Section {
  section_name: string;
  is_collapsable: boolean;
  section_order: number;
  rows: Row[];
}

export interface FormSchema {
  form_name: string;
  table_name: string;
  submit_api_route: string;
  sections: Section[];
}
