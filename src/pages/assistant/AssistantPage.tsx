import useAI from "@Hooks/ai/useAI.ts";
import React, { useEffect, useState } from "react";
import { Button, Textarea, TextInput } from "nhsuk-react-components";
import HeroSection from "@/components/shared/HeroSection.tsx";
import Section from "@Layout/Section.tsx";
import Layout from "@Layout/Layout.tsx";

interface AgentSession {
  agentRid: string;
  agentVersion: string;
  metadata: AgentMetadata;
  rid: string;
}

interface AgentMetadata {
  title: string;
  createdTime: string;
  updatedTime: string;
  estimatedExpiresTime: string;
  messageCount: number;
}

const AssistantPage = () => {
  const [sessionList, setSessionList] = useState<AgentSession[] | null>(null);

  const [sessionId, setSessionId] = useState<string>("");
  const [session, setSession] = useState<AgentMetadata | null>(null);
  const [content, setContent] = useState<string>("");
  const [messages, setMessages] = useState<string | null>(null);

  const {
    createSession,
    getSessionList,
    getSessionByRid,
    // blockingContinue,
    getContentByRid,
    getStreamingByRid,
  } = useAI();

  const newSession = () => {
    createSession().then((res) => {
      if (!res) return;
      console.log("Session created", res);
      console.log("Session RID:", res.rid);
      setSessionId(res.rid);
    });
  };

  const listSessions = () => {
    getSessionList().then((res) => {
      if (!res) return;
      console.log("Session list", res.data);
      setSessionList(res.data);
      setSessionId(res.data[0].rid);
    });
  };

  const getSession = (rid: string) => {
    getSessionByRid(rid).then((res) => {
      if (!res) return;
      setSession(res.metadata);
    });
  };

  const getContent = (rid: string) => {
    getContentByRid(rid).then((res) => {
      if (!res) return;
      // setContent(res);
    });
  };

  const getStreamingContent = async (rid: string, userInput: string) => {
    const fullAnswer = await getStreamingByRid(rid, userInput);
    if (!fullAnswer) return;
    setContent(fullAnswer);
    console.log("Final streamed answer:", fullAnswer);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMessages(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (messages) {
      // blockingContinue(sessionId, messages).then((res) => {
      //   console.log("Response:", res);
      // });
      getStreamingContent(sessionId, messages);
    }
  };

  useEffect(() => {
    listSessions();
  }, []);

  useEffect(() => {
    getSession(sessionId);
    getContent(sessionId);
  }, [sessionId]);
  return (
    <Layout>
      <HeroSection
        title={"AI Assistant"}
        description={"Ask about the incidents"}
      />
      <Section>
        <ul>
          {sessionList &&
            sessionList.map((session) => (
              <li
                className={session.rid === sessionId ? "selected" : ""}
                key={session.rid}
              >
                {session.rid}
              </li>
            ))}
        </ul>

        {sessionId && <p>Session ID: {sessionId}</p>}

        <button onClick={newSession}>New Session</button>

        {session && (
          <>
            <form onSubmit={(event) => handleSubmit(event)} noValidate>
              <div className="form-group">
                <div dangerouslySetInnerHTML={{ __html: content }} />

                <TextInput
                  id="ask-question"
                  label="Ask"
                  name="ask-question"
                  labelProps={{ size: "m" }}
                  onChange={handleChange}
                />
              </div>

              <Button type="submit">Submit</Button>
            </form>
          </>
        )}
      </Section>
    </Layout>
  );
};
export default AssistantPage;
