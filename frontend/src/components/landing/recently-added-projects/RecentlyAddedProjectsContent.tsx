"use client";

import { Clock } from "lucide-react";
import { fetchRecentlyAddedProjects } from "@/services/landing/recentlyAddedProjects.service";
import type { LimelightProjectsFilters } from "@/services/landing/limelightProjects.service";
import {
  LimelightProjectsContent,
  type ProjectsPageConfig,
} from "../limelight-projects/LimelightProjectsContent";

const RECENTLY_ADDED_PAGE: ProjectsPageConfig = {
  title: "Recently Added Projects",
  path: "/property/recently-added-projects",
  icon: Clock,
  fetchPage: fetchRecentlyAddedProjects,
};

export function RecentlyAddedProjectsContent({ filters }: { filters: LimelightProjectsFilters }) {
  return <LimelightProjectsContent filters={filters} page={RECENTLY_ADDED_PAGE} />;
}
