import { MedicalAssistant } from "@/components/layout";
import React, { useState, useEffect } from "react";

import { Container } from "semantic-ui-react";

export function BasicLayout(props) {
  const { children } = props;
  return (

<Container>
<MedicalAssistant />
</Container>

  );
}

