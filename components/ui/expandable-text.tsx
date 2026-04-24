"use client";

import { useState } from "react";

type Props = {
  summary: string;
  more: string;
  summaryClassName?: string;
  moreClassName?: string;
};

export const ExpandableText = ({
  summary,
  more,
  summaryClassName,
  moreClassName,
}: Props) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <p className={summaryClassName}>
        {summary}
        {!expanded && (
          <>
            {" "}
            <button
              onClick={() => setExpanded(true)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Read more...
            </button>
          </>
        )}
      </p>
      {expanded && (
        <p className={moreClassName}>
          {more}{" "}
          <button
            onClick={() => setExpanded(false)}
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Show less
          </button>
        </p>
      )}
    </>
  );
};
