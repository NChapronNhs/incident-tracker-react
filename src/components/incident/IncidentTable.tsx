import React from "react";

import { Table } from "nhsuk-react-components";
import { Link } from "react-router-dom";

interface Incident {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  userId: string;
  category: string[];
  createdAt: string;
  updatedAt: string;
  dueDate: string;
}

export interface IncidentTableProps {
  title: string;
  data?: Incident[];
}

const IncidentTable: React.FC<IncidentTableProps> = ({ title, data }) => {
  const header = [
    "Title",
    "Status",
    "Priority",
    "User Id",
    "Category",
    "Due Date",
    "Actions",
  ];

  return (
    <>
      {data && data.length > 0 && (
        <Table caption={title} responsive>
          <Table.Head>
            <Table.Row>
              {header.map((headerItem, index) => (
                <Table.Cell key={`header-${index}`}>{headerItem}</Table.Cell>
              ))}
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {data.map((content, index) => (
              <Table.Row key={`incident-${index}`}>
                <Table.Cell>{content.title}</Table.Cell>
                <Table.Cell>{content.status}</Table.Cell>
                <Table.Cell>{content.priority}</Table.Cell>
                <Table.Cell>{content.userId}</Table.Cell>
                <Table.Cell>{content.category.join(", ")}</Table.Cell>
                <Table.Cell>{content.dueDate}</Table.Cell>
                <Table.Cell>
                  <Link to={`/incident/${content.id}`}>Details</Link>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      )}
    </>
  );
};

export default IncidentTable;
