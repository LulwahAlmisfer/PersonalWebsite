import React from "react";

import { ExternalRedirect, RedirectHead } from "@/components/ExternalRedirect";

// Change this link to point /cv somewhere else.
const URL =
  "https://drive.google.com/file/d/1T7lHUSpTAOiB3rxwrx5eCwB7_z8ZO0R1/view?usp=sharing";

const CvPage: React.FC = () => <ExternalRedirect url={URL} label="CV" />;
export const Head: React.FC = () => <RedirectHead url={URL} label="CV" />;
export default CvPage;
