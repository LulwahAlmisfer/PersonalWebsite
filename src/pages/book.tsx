import React, { useEffect, useRef } from "react";

import { Layout } from "@/components/Layout";
import { Meta } from "@/components/Meta";
import { Page } from "@/components/Page";
import { Sidebar } from "@/components/Sidebar";
import { useSiteMetadata } from "@/hooks";

// Change this link to use a different Calendly event.
const CALENDLY_URL =
  "https://calendly.com/lulwahkalmisfer/30min?hide_event_type_details=1&hide_gdpr_banner=1";
const SCRIPT_URL = "https://assets.calendly.com/assets/external/widget.js";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
    };
  }
}

const BookPage: React.FC = () => {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parentElement = widgetRef.current;

    const init = () => {
      if (!parentElement || !window.Calendly) return;
      parentElement.innerHTML = "";
      window.Calendly.initInlineWidget({ url: CALENDLY_URL, parentElement });
    };

    // The script is added once; later visits reuse it.
    let script = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_URL}"]`,
    );

    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.async = true;
      document.body.appendChild(script);
    }

    if (window.Calendly) init();
    else script.addEventListener("load", init);

    return () => script?.removeEventListener("load", init);
  }, []);

  return (
    <Layout>
      <Sidebar />
      <Page title="Book a free session">
        <p>
          Any questions about development or your career? I&apos;m happy to
          connect! Pick a time below for a free 30-minute consultation.
        </p>
        <div ref={widgetRef} style={{ minWidth: 320, height: 700 }}>
          <a href={CALENDLY_URL}>Open the booking calendar</a>
        </div>
      </Page>
    </Layout>
  );
};

export const Head: React.FC = () => {
  const { title } = useSiteMetadata();

  return (
    <Meta
      title={`Book a free session - ${title}`}
      description="Any questions about development or your career? Book a free session."
    />
  );
};

export default BookPage;
