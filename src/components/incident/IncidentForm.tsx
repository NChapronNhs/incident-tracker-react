import React, { SyntheticEvent, useState } from "react";
import {
  Button,
  Checkboxes,
  DateInput,
  Select,
  Textarea,
  TextInput,
} from "nhsuk-react-components";

export interface IncidentFormValues {
  title: string;
  description: string;
  status: string;
  priority: string;
  userId: string;
  category: string[];
  dueDate: string;
}

export interface IncidentFormProps {
  initialValues?: Partial<IncidentFormValues>;
  onSubmit: (values: IncidentFormValues) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
  availableStatuses?: string[];
  availablePriorities?: string[];
  availableCategories?: string[];
}

const DEFAULT_STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];
const DEFAULT_PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
const DEFAULT_CATEGORIES = ["System", "Data", "Access", "Other"];

const IncidentForm: React.FC<IncidentFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting = false,
  availableStatuses = DEFAULT_STATUSES,
  availablePriorities = DEFAULT_PRIORITIES,
  availableCategories = DEFAULT_CATEGORIES,
}) => {
  const [values, setValues] = useState<IncidentFormValues>({
    title: initialValues?.title ?? "",
    description: initialValues?.description ?? "",
    status: initialValues?.status ?? "OPEN",
    priority: initialValues?.priority ?? "MEDIUM",
    userId: initialValues?.userId ?? "John Smith",
    category: initialValues?.category ?? [],
    dueDate: initialValues?.dueDate ?? "12/12/2025",
  });

  const [inputEventLog, setInputEventLog] = useState<Array<string>>([]);

  const handleCategoryChange = (e: SyntheticEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;

    setValues((prev) => {
      const updatedCategories = prev.category.includes(target.value)
        ? prev.category.filter((category) => category !== target.value) // Remove category if already selected
        : [...prev.category, target.value];

      return {
        ...prev,
        category: updatedCategories,
      };
    });
  };

  const handleCategoryInput = (e: SyntheticEvent<HTMLInputElement>) => {
    const target = e.target as HTMLInputElement;
    setInputEventLog([
      ...inputEventLog,
      `[${target.id}] Value: ${target.value}, Checked: ${target.checked}`,
    ]);
  };

  const [errors, setErrors] = useState<
    Partial<Record<keyof IncidentFormValues, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (field: keyof IncidentFormValues) =>
    (
      event: React.FormEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      const target = event.target as
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement;

      setValues((prev) => ({
        ...prev,
        [field]: target.value,
      }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("start");

    const newErrors = validate(values);
    setErrors(newErrors);

    console.log(newErrors);

    if (Object.keys(newErrors).length > 0) {
      console.log("Values: ", values);
      return;
    }

    onSubmit(values);
  };

  function validate(values: IncidentFormValues) {
    const newErrors: typeof errors = {};

    if (!values.title.trim()) newErrors.title = "Title is required";
    if (!values.description.trim())
      newErrors.description = "Description is required";
    if (!values.userId.trim()) newErrors.userId = "Owner is required";

    return newErrors;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        {/* Title */}
        <TextInput
          id="incident-title"
          label="Incident Title"
          name="incendent-title"
          labelProps={{ size: "l" }}
          onChange={handleChange("title")}
          error={submitted && errors.title ? errors.title : undefined}
        />

        {/* Description */}
        <Textarea
          hint="Do not include personal information, like your name, date of birth or NHS number"
          id="description"
          label="Description"
          name="description"
          labelProps={{ size: "l" }}
          rows={5}
          onChange={handleChange("description")}
          error={
            submitted && errors.description ? errors.description : undefined
          }
        />

        {/* Status */}
        <Select
          id="status"
          label="Status"
          name="status"
          labelProps={{ size: "l" }}
          value={values.status}
          onChange={handleChange("status")}
        >
          {availableStatuses.map((status) => (
            <Select.Option key={status} value={status}>
              {status}
            </Select.Option>
          ))}
        </Select>

        {/* Priority */}
        <Select
          id="priority"
          label="Priority"
          name="priority"
          labelProps={{ size: "l" }}
          value={values.priority}
          onChange={handleChange("priority")}
        >
          {availablePriorities.map((priority) => (
            <Select.Option key={priority} value={priority}>
              {priority}
            </Select.Option>
          ))}
        </Select>

        {/* Owner */}
        <TextInput
          id="owner"
          label="Owner"
          name="owner"
          labelProps={{ size: "l" }}
          onChange={function tq() {}}
          value="John Smith"
        />

        {/* Categories (multi-select via checkboxes) */}
        <Checkboxes
          id="category"
          label="Category"
          name="category"
          labelProps={{ size: "l" }}
          onChange={handleCategoryChange}
          onInput={handleCategoryInput}
        >
          {availableCategories.map((category) => (
            <Checkboxes.Box key={category} value={category}>
              {category}
            </Checkboxes.Box>
          ))}
        </Checkboxes>

        {/* Due date */}
        <DateInput
          id="dueDate"
          label="Due date"
          name="dueDate"
          labelProps={{ size: "l" }}
          onChange={function tq() {}}
        />

        {/* Actions */}
        <div className="form-actions">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create incident"}
          </Button>
          {onCancel && (
            <Button type="button" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </div>
    </form>
  );
};
export default IncidentForm;
