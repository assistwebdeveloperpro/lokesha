import {
  fetchAllProjectPages,
  fetchProjectsPage,
  type LimelightProjectsFilters,
} from "./limelightProjects.service";

const RECENTLY_ADDED_ENDPOINT = "/recently-added-projects";

export const fetchAllRecentlyAddedProjects = (filters?: LimelightProjectsFilters, signal?: AbortSignal) =>
  fetchAllProjectPages(RECENTLY_ADDED_ENDPOINT, filters, signal);

export const fetchRecentlyAddedProjects = (
  query: { page: number; pageSize: number } & LimelightProjectsFilters,
  signal?: AbortSignal,
) => fetchProjectsPage(RECENTLY_ADDED_ENDPOINT, query, signal);
