import { createIncident as createIncidentAction } from "@incident-tracker/sdk";
import client from "@/config/OSDK/client.ts";
import { useCallback, useState } from "react";

interface Incident {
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

function useIncidentCreate() {
  const [isLoading, setIsLoading] = useState(false);

  const createIncident = useCallback(async (incident: Incident) => {
    try {
      setIsLoading(true);

      const result = await client(createIncidentAction).applyAction(
        { ...incident },
        { $returnEdits: true },
      );

      if (result.type === "edits") {
        const updatedObject = result.editedObjectTypes[0];
        console.log("Updated object", updatedObject);
      }

      return result;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { createIncident, isLoading };
}

export default useIncidentCreate;
