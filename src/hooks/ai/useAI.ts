// eslint-disable-next-line import/no-extraneous-dependencies
import { Sessions, Contents } from "@osdk/foundry.aipagents";
import { PalantirApiError } from "@osdk/client";
import client from "@/config/OSDK/client.ts";

import { useCallback, useState } from "react";
import { streamTextFromResponse } from "@/helpers/streamingHelper.ts";

function useAi() {
  const [error, setError] = useState<Error | null>(null);

  const [aiReply, setAiReply] = useState("");

  const createSession = useCallback(async () => {
    setError(null);

    try {
      return await Sessions.create(
        client,
        "ri.aip-agents..agent.813376ae-ceb9-40fb-a551-7f462f02cac1",
        { agentVersion: "1.0" },
        { preview: true },
      );
    } catch (err) {
      if (err instanceof PalantirApiError) {
        console.error(err.errorName);
        setError(err);
      } else {
        setError(err as Error);
        throw err;
      }
      return null;
    }
  }, [client]);

  const getSessionList = useCallback(async () => {
    setError(null);

    try {
      return await Sessions.list(
        client,
        "ri.aip-agents..agent.813376ae-ceb9-40fb-a551-7f462f02cac1",
        {
          pageSize: 10,
          preview: true,
        },
      );
    } catch (err) {
      if (err instanceof PalantirApiError) {
        console.error(err.errorName);
        setError(err);
      } else {
        setError(err as Error);
        throw err;
      }
      return null;
    }
  }, [client]);

  const getSessionByRid = useCallback(
    async (rid: string) => {
      setError(null);

      try {
        return await Sessions.get(
          client,
          "ri.aip-agents..agent.813376ae-ceb9-40fb-a551-7f462f02cac1",
          rid,
          {
            preview: true,
          },
        );
      } catch (err) {
        if (err instanceof PalantirApiError) {
          console.error(err.errorName);
          setError(err);
        } else {
          setError(err as Error);
          throw err;
        }
        return null;
      }
    },
    [client],
  );

  const blockingContinue = useCallback(
    async (rid: string, userInput: string) => {
      setError(null);

      try {
        return await Sessions.blockingContinue(
          client,
          "ri.aip-agents..agent.813376ae-ceb9-40fb-a551-7f462f02cac1",
          rid,
          {
            userInput: {
              text: userInput,
            },
            parameterInputs: {},
          },
          {
            preview: true,
          },
        );
      } catch (err) {
        if (err instanceof PalantirApiError) {
          console.error(err.errorName);
          setError(err);
        } else {
          setError(err as Error);
          throw err;
        }
        return null;
      }
    },
    [client],
  );

  const getContentByRid = useCallback(
    async (rid: string) => {
      setError(null);

      try {
        return await Contents.get(
          client,
          "ri.aip-agents..agent.813376ae-ceb9-40fb-a551-7f462f02cac1",
          rid,
          {
            preview: true,
          },
        );
      } catch (err) {
        if (err instanceof PalantirApiError) {
          console.error(err.errorName);
          setError(err);
        } else {
          setError(err as Error);
          throw err;
        }
        return null;
      }
    },
    [client],
  );

  const getStreamingByRid = useCallback(
    async (rid: string, userInput: string, sessionTraceId?: string) => {
      setError(null);
      setAiReply(""); // reset previous reply

      try {
        const response = await Sessions.streamingContinue(
          client,
          "ri.aip-agents..agent.813376ae-ceb9-40fb-a551-7f462f02cac1",
          rid,
          {
            sessionTraceId,
            userInput: { text: userInput },
            parameterInputs: {},
          },
          { preview: true },
        );

        let fullText = "";

        await streamTextFromResponse(response, (chunk) => {
          fullText += chunk; // local accumulator
          setAiReply((prev) => prev + chunk); // update UI progressively
        });

        return fullText; // final full answer
      } catch (err) {
        if (err instanceof PalantirApiError) {
          console.error(err.errorName);
          setError(err);
        } else {
          setError(err as Error);
          throw err;
        }
        return null;
      }
    },
    [client],
  );

  return {
    createSession,
    getSessionList,
    getSessionByRid,
    blockingContinue,
    getContentByRid,
    getStreamingByRid,
    error,
  };
}

export default useAi;
