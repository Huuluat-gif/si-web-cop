"use client";

import React from "react";
import { ScrollProgressButton } from "@/components/shared/ScrollProgressButton";

export function SmoothScroll() {
  // Native 60fps browser scrolling + subtle floating circular Back-to-Top scroll progress ring
  return <ScrollProgressButton />;
}
