"use client";

import { useState, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import EpidBotBadge from "@/components/EpidBotBadge";

export function AccordionCard({
  title,
  isOpen,
  onClick,
  children,
}: {
  title: string;
  isOpen: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className={`border rounded-md transition-all bg-card relative ${isOpen ? "z-20" : "z-0"
        }`}
    >
      <button
        onClick={onClick}
        className={`w-full text-left px-4 py-3 font-medium border-b border-border transition-colors flex justify-between items-center ${isOpen
          ? "bg-muted/50 text-foreground"
          : "bg-card text-muted-foreground hover:bg-muted/30"
          }`}
      >
        <span>{title}</span>
        <span className="text-xs opacity-50">{isOpen ? "▲" : "▼"}</span>
      </button>
      {isOpen && <div className="p-4 text-sm bg-card text-card-foreground">{children}</div>}
    </div>
  );
}

interface EndpointLayoutProps {
  title: string;
  endpoint: string;
  description: string;
  moreInfoLink: string;
  source: string;
  citation?: string;
  citationLink?: string;
  dataVariables?: { variable: string; type: string; description: string }[];
  children?: ReactNode;
  controls?: ReactNode;
  apiBuilder?: ReactNode;
}

export function EndpointLayout({
  title,
  description,
  moreInfoLink,
  source,
  citation,
  citationLink,
  dataVariables,
  endpoint,
  children,
  controls,
  apiBuilder,
}: EndpointLayoutProps) {
  const { t } = useTranslation('common');
  const [openCard, setOpenCard] = useState<string | null>("Visualization Controls");

  const toggleCard = (key: string) => {
    setOpenCard((prev) => (prev === key ? null : key));
  };

  return (
    <div className="flex flex-col xl:flex-row gap-8">
      <div className="flex-1 min-w-0">
        <div className="border rounded-md p-6 bg-card text-card-foreground shadow-sm">
          <div className="mb-6 border-b pb-4">
            <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
            <code className="text-xs bg-muted px-2 py-1 rounded mt-2 inline-block text-muted-foreground">
              GET /api/datastore{endpoint}
            </code>
          </div>

          {children || (
            <div className="py-12 text-center text-muted-foreground opacity-60">
              {t('endpoint_layout.accordion.no_content')}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full xl:w-[400px] shrink-0">
        {controls && (
          <AccordionCard
            title={t('endpoint_layout.accordion.charts_title')}
            isOpen={openCard === "Visualization Controls"}
            onClick={() => toggleCard("Visualization Controls")}
          >
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center text-xs text-muted-foreground mb-2">
                <span>{t('endpoint_layout.accordion.charts_desc')}</span>
              </div>
              <div className="flex flex-col gap-4 p-2 bg-muted/20 rounded-md border border-border/50">
                {controls}
              </div>
            </div>
          </AccordionCard>
        )}

        {apiBuilder && (
          <AccordionCard
            title={t('endpoint_layout.accordion.api_builder_title')}
            isOpen={openCard === "API Request Builder"}
            onClick={() => toggleCard("API Request Builder")}
          >
            <div className="flex flex-col gap-4">
              <div className="text-xs text-muted-foreground mb-2">
                {t('endpoint_layout.accordion.api_builder_desc')}
              </div>
              <div
                role="alert"
                className="rounded-md border border-destructive/50 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              >
                {t('endpoint_layout.accordion.api_builder_warning')}
                {moreInfoLink && (
                  <>
                    {" "}
                    <a
                      href={moreInfoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline hover:no-underline"
                    >
                      {t('endpoint_layout.accordion.api_builder_warning_link')}
                    </a>
                  </>
                )}
              </div>
              {apiBuilder}
            </div>
          </AccordionCard>
        )}

        <AccordionCard
          title={t('endpoint_layout.accordion.description_title')}
          isOpen={openCard === "Description"}
          onClick={() => toggleCard("Description")}
        >
          <div className="space-y-4">
            <p className="opacity-90 leading-relaxed text-justify text-sm">
              {description}
            </p>

            <div className="flex flex-col gap-2 pt-2 border-t border-border/40">
              {source && (
                <p className="text-xs">
                  <span className="font-semibold">{t('common.source')}: </span>
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline break-all"
                  >
                    {source}
                  </a>
                </p>
              )}

              {moreInfoLink && (
                <p className="text-xs">
                  <span className="font-semibold">{t('common.documentation') || 'Documentation'}: </span>
                  <a
                    href={moreInfoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline break-all"
                  >
                    {moreInfoLink}
                  </a>
                </p>
              )}

              {citation && (
                <p className="text-xs">
                  <span className="font-semibold">{t('common.citation')}: </span>
                  {citationLink ? (
                    <a
                      href={citationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline break-all"
                    >
                      {citation}
                    </a>
                  ) : (
                    citation
                  )}
                </p>
              )}
            </div>
          </div>
        </AccordionCard>

        {dataVariables && dataVariables.length > 0 && (
          <AccordionCard
            title={t('endpoint_layout.accordion.dictionary_title')}
            isOpen={openCard === "Data Dictionary"}
            onClick={() => toggleCard("Data Dictionary")}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="px-2 py-2 font-semibold">{t('endpoint_layout.dictionary.variable')}</th>
                    <th className="px-2 py-2 font-semibold">{t('endpoint_layout.dictionary.type')}</th>
                    <th className="px-2 py-2 font-semibold">{t('endpoint_layout.dictionary.description')}</th>
                  </tr>
                </thead>
                <tbody>
                  {dataVariables.map((v) => (
                    <tr key={v.variable} className="border-b border-border/50 last:border-0">
                      <td className="px-2 py-2 font-mono text-primary">{v.variable}</td>
                      <td className="px-2 py-2 opacity-70">{v.type}</td>
                      <td className="px-2 py-2 opacity-90">{v.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionCard>
        )}

        <div className="flex justify-center py-3">
          <EpidBotBadge />
        </div>
      </div>
    </div>
  );
}
