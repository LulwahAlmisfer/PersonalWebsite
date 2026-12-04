import React from "react";

import { ExternalRedirect, RedirectHead } from "@/components/ExternalRedirect";

// Change this link to point /book somewhere else.
const URL =
  "https://rekaz.io/lwlwh/ar/reservation/technical-consultancy-session";

const BookPage: React.FC = () => <ExternalRedirect url={URL} label="booking" />;
export const Head: React.FC = () => (
  <RedirectHead url={URL} label="Book a session" />
);
export default BookPage;
