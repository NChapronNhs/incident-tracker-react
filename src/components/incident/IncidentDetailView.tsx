import React, { useState } from "react";

import { Select, Textarea, TextInput } from "nhsuk-react-components";

export interface IncidentDetailValues {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  userId: string;
  category: string[];
  dueDate: string;
  createdAt?: string;
}

export interface IncidentDetailProps {
  values: IncidentDetailValues;
  onStatusChange: (newStatus: string) => void;
  onPriorityChange: (newPriority: string) => void;
}

const DEFAULT_STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];
const DEFAULT_PRIORITIES = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

const IncidentDetailView: React.FC<IncidentDetailProps> = ({
  values,
  onStatusChange,
  onPriorityChange,
}) => {
  const [status, setStatus] = useState(values.status);
  const [priority, setPriority] = useState(values.priority);

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = event.target.value;
    setStatus(newStatus);
    onStatusChange(newStatus);
  };

  const handlePriorityChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const newPriority = event.target.value;
    setPriority(newPriority);
    onPriorityChange(newPriority);
  };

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
            value={status}
            onChange={handleStatusChange}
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
            value={priority}
            onChange={handlePriorityChange}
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
