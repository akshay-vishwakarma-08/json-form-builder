"use client";

import React, { useState } from "react";
import {
  FormSchema,
  Field,
  Section,
  Row,
  Column,
} from "../../utils/types"; // use your types file or inline it

interface Props {
  schema: FormSchema;
}

const FormBuilder: React.FC<Props> = ({ schema }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Record<string, any>>({});

  const handleChange = (name: string, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(schema.submit_api_route, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      alert("Form submitted: " + JSON.stringify(result));
    } catch (error) {
      alert("Submission failed.");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({});
  };

  const renderField = (field: Field) => {
    const { db_column_name, config } = field;
    const { label, placeholder, required, field_type, options } = config;
    const value = formData[db_column_name] || "";

    const commonProps = {
      name: db_column_name,
      required,
      className:
        "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5",
      placeholder,
    };

    switch (field_type) {
      case "select":
        return (
          <select
            {...commonProps}
            value={value}
            onChange={(e) => handleChange(db_column_name, e.target.value)}
          >
            <option value="">Select</option>
            {options?.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        );

      case "radio":
        return (
          <div className="space-y-1">
            {options?.map((opt) => (
              <label key={opt} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={db_column_name}
                  value={opt}
                  checked={value === opt}
                  onChange={(e) => handleChange(db_column_name, e.target.value)}
                />
                {opt}
              </label>
            ))}
          </div>
        );

      case "checkbox":
        return (
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={!!value}
              onChange={(e) => handleChange(db_column_name, e.target.checked)}
              className="w-4 h-4 border-gray-300"
            />
            <span>{label}</span>
          </label>
        );

      case "textarea":
        return (
          <textarea
            {...commonProps}
            rows={4}
            value={value}
            onChange={(e) => handleChange(db_column_name, e.target.value)}
          />
        );

      default:
        return (
          <input
            {...commonProps}
            type={field_type}
            value={value}
            onChange={(e) => handleChange(db_column_name, e.target.value)}
          />
        );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 bg-white shadow border border-slate-200 rounded-lg p-6"
    >
      <h2 className="text-xl font-semibold">{schema.form_name}</h2>

      {schema.sections.map((section) => (
        <div key={section.section_name}>
          <h3 className="text-lg font-medium mb-2">{section.section_name}</h3>
          {section.rows.map((row) => (
            <div key={row.row_name} className="mb-4 border-t border-gray-100 pt-4">
              <div className="flex flex-wrap gap-4">
                {row.columns.map((column) => (
                  <div
                    key={column.column_name}
                    className={`flex-1 min-w-[250px] ${row.columns.length === 1
                        ? "w-full"
                        : row.columns.length === 2
                          ? "md:w-1/2"
                          : "md:w-1/3"
                      }`}
                  >
                    {column.fields.map((field) => (
                      <div key={field.db_column_name} className="mb-4">
                        <label className="block mb-1 font-medium">
                          {field.config.label}
                          {field.config.required && " *"}
                        </label>
                        {renderField(field)}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}

      <hr className="border-gray-200" />
      <div className="flex gap-3 justify-end mt-4">
        <button
          type="submit"
          disabled={loading}
          className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="focus:outline-none text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default FormBuilder;
