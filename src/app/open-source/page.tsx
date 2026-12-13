import type { Metadata } from "next";
import React from "react";
import { OpenSourceClient } from "@/components/opensource/OpenSourceClient";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Public GitHub repositories, contribution activity, and open-source engineering work by Shriram VS (@shribeingshri).",
};

export default function OpenSourcePage() {
  return <OpenSourceClient />;
}
