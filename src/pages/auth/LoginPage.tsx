import { useState } from "react";
import { Navigate } from "react-router-dom";

import { auth } from "@/config/OSDK/client.ts";
import { useAuth } from "@/hooks";

import Layout from "@Layout/Layout.tsx";
import Section from "@Layout/Section.tsx";

import { Button } from "nhsuk-react-components";
import HeroSection from "@/components/shared/HeroSection.tsx";

const LoginPage = () => {
  const token = auth.getTokenOrUndefined();
  const [loginError, setLoginError] = useState<string | null>(null);
  const { handleLogin, isLoggingIn } = useAuth();

  const onLoginClick = async () => {
    setLoginError(null);
    const result = await handleLogin();
    if (!result.success) {
      setLoginError(result.error ? result.error : "unknown error.");
    }
  };

  // If the token exists but a user tries to load /login, redirect to the home page instead
  if (token != null) {
    return <Navigate to="/" replace={true} />;
  }

  const heroTitle = "Incident Tracker";
  const heroDescription = "Helping you to track incidents";
  return (
    <Layout>
      <HeroSection title={heroTitle} description={heroDescription} />

      <Section
        className={"nhsuk-u-padding-top-3 nhsuk-u-padding-bottom-3 min-h-140"}
      >
        <div className={"flex gap-4"}>
          <Button onClick={onLoginClick} preventDoubleClick>
            {isLoggingIn ? "Logging in…" : "Log in "}
          </Button>
          <Button secondary preventDoubleClick>
            Register
          </Button>
          {loginError && <div>Unable to log in: {loginError}</div>}
        </div>
      </Section>
    </Layout>
  );
};
export default LoginPage;
