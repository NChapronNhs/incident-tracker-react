import useSWR from "swr";
import { type Osdk, PalantirApiError } from "@osdk/client";
import { editIncident, Incident } from "@incident-tracker/sdk";
import client from "@/config/OSDK/client.ts";
import { useCallback, useState } from "react";

import { IncidentDetailValues } from "@/components/incident/IncidentDetailView.tsx";

export interface IncidentData {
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

function useIncidentsById(id: string) {
  const [updateError, setUpdateError] = useState<Error | null>(null);

  const { data, error, isLoading, mutate } = useSWR<IncidentData>(
    "incident",
    async () => {
      try {
        const responseNoErrorWrapper: Osdk.Instance<Incident> =
          await client(Incident).fetchOne(id);

        return responseNoErrorWrapper as unknown as IncidentData;
      } catch (e) {
        console.error(e);
        throw e;
      }
    },
  );

  const updateIncident = useCallback(async (incident: IncidentDetailValues) => {
    setUpdateError(null);

    try {
      return await client(editIncident).applyAction(
        {
          Incident: incident.id,
          title: incident.title,
          description: incident.description,
          status: incident.status,
          priority: incident.priority,
          category: incident.category,
          createdAt: incident.createdAt ?? "",
          updatedAt: new Date(Date.now()).toISOString(),
          dueDate: incident.dueDate,
          userId: incident.userId,
        },
        {
          $returnEdits: true,
        },
      );
    } catch (err) {
      if (err instanceof PalantirApiError) {
        console.error(err.errorName);
        setUpdateError(err);
      } else {
        setUpdateError(err as Error);
        throw err;
      }
      return null;
    }
  }, []);

  return {
    incident: data,
    error,
    isLoading,
    mutate,
    updateIncident,
    updateError,
  };
}

export default useIncidentsById;
