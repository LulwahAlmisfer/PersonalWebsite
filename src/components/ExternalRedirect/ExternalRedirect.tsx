import React, { useEffect } from "react";

type Props = { url: string; label: string };

const ExternalRedirect: React.FC<Props> = ({ url, label }) => {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);

  return (
    <p style={{ padding: "2rem", textAlign: "center" }}>
      Opening {label}… <a href={url}>Click here</a> if it doesn&apos;t open.
    </p>
  );
};

export const RedirectHead: React.FC<Props> = ({ url, label }) => (
  <>
    <title>{label}</title>
    <meta httpEquiv="refresh" content={`0; url=${url}`} />
    <meta name="robots" content="noindex" />
  </>
);

export default ExternalRedirect;
