"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { apiVersion, dataset, projectId, studioTitle } from "./sanity/env";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  basePath: "/studio",
  title: studioTitle,
  projectId,
  dataset,
  schema: {
    types: schema.types,
    templates: (prev) => [
      ...prev,
      // Used by the desk structure so a not-yet-created legal page opens
      // with its fixed slug already filled in.
      {
        id: "legalPage-with-slug",
        title: "Página legal",
        schemaType: "legalPage",
        parameters: [{ name: "slug", type: "string" }],
        value: (params: { slug: string }) => ({ slug: params.slug }),
      },
    ],
  },
  document: {
    // Acceptance records are proof: the site writes them, nobody edits them.
    actions: (prev, { schemaType }) =>
      schemaType === "bookingAcceptance" ? prev.filter(({ action }) => action === "delete") : prev,
    newDocumentOptions: (prev) =>
      prev.filter(({ templateId }) => templateId !== "bookingAcceptance"),
  },
  plugins: [
    structureTool({ structure }),
    // Vision lets an admin run raw GROQ queries — handy for debugging,
    // hidden from the main nav for everyday editors.
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
