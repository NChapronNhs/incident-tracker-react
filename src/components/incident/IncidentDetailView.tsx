import React, { useEffect, useState } from "react";
import {
  IncidentFormProps,
  IncidentFormValues,
} from "@/components/incident/IncidentForm.tsx";
import { Select, Textarea, TextInput } from "nhsuk-react-components";

export interface IncidentDetailsValues {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  userId: string;
  category: string[];
  dueDate: string;
}

export interface IncidentDetailsProps {
  initialValues: IncidentDetailsValues;
  onSubmit: (values: IncidentDetailsValues) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
  availableStatuses?: string[];
  availablePriorities?: string[];
  availableCategories?: string[];
}

const DEFAULT_STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];
const DEFAULT_PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

const IncidentDetailView: React.FC<IncidentFormProps> = ({
  initialValues,
  onSubmit,
}) => {
  const [values, setValues] = useState<IncidentFormValues>({
    title: initialValues!.title ?? "",
    description: initialValues?.description ?? "",
    status: initialValues?.status ?? "OPEN",
    priority: initialValues?.priority ?? "MEDIUM",
    userId: initialValues?.userId ?? "John Smith",
    category: initialValues?.category ?? [],
    dueDate: initialValues?.dueDate ?? "12/12/2025",
  });

  useEffect(() => {
    setValues({
      title: initialValues!.title ?? "",
      description: initialValues?.description ?? "",
      status: initialValues?.status ?? "OPEN",
      priority: initialValues?.priority ?? "MEDIUM",
      userId: initialValues?.userId ?? "John Smith",
      category: initialValues?.category ?? [],
      dueDate: initialValues?.dueDate ?? "12/12/2025",
    });
  }, [initialValues]);

  console.log(initialValues);

  onSubmit(values);
  return (
    <div>
      <h1>{values.title}</h1>
      <div className="flex flex-wrap gap-2">
        {values.category.map((category, index) => (
          <span key={index}>{category}</span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div>
          {/* Status */}
          <Select
            id="status"
            label="Status"
            name="status"
            labelProps={{ size: "m" }}
            value={values.status}
          >
            {DEFAULT_STATUSES.map((status) => (
              <Select.Option key={status} value={status}>
                {status}
              </Select.Option>
            ))}
          </Select>
        </div>

        <div>
          {/* Priority */}
          <Select
            id="priority"
            label="Priority"
            name="priority"
            labelProps={{ size: "m" }}
            value={values.priority}
            disabled
          >
            {DEFAULT_PRIORITIES.map((priority) => (
              <Select.Option key={priority} value={priority}>
                {priority}
              </Select.Option>
            ))}
          </Select>
        </div>
        <div>
          {/* Due Date */}
          <TextInput
            id="dueDate"
            label="dueDate"
            name="dueDate"
            labelProps={{ size: "m" }}
            value={values.dueDate}
            disabled
          />
        </div>
      </div>
      <div>
        <Textarea
          id="description"
          label="Description"
          name="description"
          labelProps={{ size: "m" }}
          rows={5}
          value={values.description}
          disabled
        />
      </div>
    </div>
  );
};
export default IncidentDetailView;
