import React from "react";

import { Col, Container, Row } from "nhsuk-react-components";

interface SectionProps {
  children?: React.ReactNode;
  color?: string;
  width?:
    | "full"
    | "two-thirds"
    | "one-third"
    | "one-half"
    | "one-quarter"
    | "three-quarters";
  className?: string;
}

const Section = ({ children, color, width, className }: SectionProps) => {
  return (
    <div style={{ backgroundColor: color }} className={`px-56 ${className}`}>
      <Container>
        <Row>
          <Col width={width ? width : "two-thirds"}>{children}</Col>
        </Row>
      </Container>
    </div>
  );
};
export default Section;
