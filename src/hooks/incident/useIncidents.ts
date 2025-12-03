import useSWR from "swr";
import type { Osdk, PageResult } from "@osdk/client";
import { Incident, deleteIncident } from "@incident-tracker/sdk";
import client from "@/config/OSDK/client.ts";
import { useCallback } from "react";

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

interface IDeleteInc {
  id: string;
}

function useIncidents() {
  const { data, error, isLoading, mutate } = useSWR<IncidentData[]>(
    "incidents",
    async () => {
      try {
        const responseNoErrorWrapper: PageResult<Osdk.Instance<Incident>> =
          await client(Incident).fetchPage({
            $orderBy: { createdAt: "desc" },
            $pageSize: 30,
          });

        return responseNoErrorWrapper.data as unknown as IncidentData[];
      } catch (e) {
        console.error(e);
        throw e;
      }
    },
  );

  const deleteInc: (incident: IDeleteInc) => Promise<void> = useCallback(
    async (incident) => {
      await client(deleteIncident).applyAction({
        Incident: incident.id,
      });
    },
    [],
  );

  return {
    incidents: data,
    error,
    isLoading,
    mutate,
    deleteInc,
  };
}

export default useIncidents;
