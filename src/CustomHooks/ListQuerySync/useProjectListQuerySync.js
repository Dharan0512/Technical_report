import { useEffect } from "react";

export const useProjectListQuerySync = ({
  projectListColumnQuery,
  statusOptions,
  leadFilterOptions,
  projectTeamOptions,
  columnFilters,
  currentSortColumn,
  currentSortDirection,
  setStatusFilterLabelTemp,
  setLeadFilterLabel,
  setTeamFilterLabelTemp,
  getProjectListDetailsWithQuery,
}) => {
  useEffect(() => {
    const selectedTeam = localStorage.getItem("userSelectedProjectOption");

    // 🔹 Reset all UI labels first
    setStatusFilterLabelTemp(null);
    setLeadFilterLabel(null);
    setTeamFilterLabelTemp(null);

    /* ---------------- STATUS FILTER ---------------- */
    if (
      ["All Active", "My Active", "My Team Active"].includes(selectedTeam) &&
      projectListColumnQuery?.status
    ) {
      const statusList = projectListColumnQuery.status
        .split(",")
        .map(Number);

      const selectedStatuses =
        Array.isArray(statusOptions)
          ? statusOptions.filter(opt => statusList.includes(opt.value))
          : [];

      setStatusFilterLabelTemp(selectedStatuses);

      const statusFilter = columnFilters.find(f => f.key === "statusId");
      if (statusFilter) statusFilter.value = null;
    }

    /* ---------------- LEAD FILTER ---------------- */
    if (
      ["My Active", "My Projects"].includes(selectedTeam) &&
      projectListColumnQuery?.lead
    ) {
      const raw = projectListColumnQuery.lead;
      const leadList =
        typeof raw === "string"
          ? raw.split(",").map(Number)
          : typeof raw === "number"
            ? [raw]
            : [];

      const selectedLeads =
        Array.isArray(leadFilterOptions)
          ? leadFilterOptions.filter(opt =>
              leadList.includes(Number(opt.value))
            )
          : [];

      setLeadFilterLabel(selectedLeads);

      const leadFilter = columnFilters.find(f => f.key === "projectLead");
      if (leadFilter) leadFilter.value = null;
    }

    /* ---------------- TEAM FILTER ---------------- */
    if (
      [
        "My Team",
        "My Team Active",
        "ECOM_HO",
        "ECOM_HO_B2B",
        "ECOM_HO_WEB",
        "ECOM_HKG_B2B",
        "ECOM_MDR_B2B",
        "ECOM_US_B2B",
      ].includes(selectedTeam) &&
      projectListColumnQuery?.team
    ) {
      const raw = projectListColumnQuery.team;
      const teamList =
        typeof raw === "string"
          ? raw.split(",").map(Number)
          : Array.isArray(raw)
            ? raw.map(Number)
            : typeof raw === "number"
              ? [raw]
              : [];

      const selectedTeams =
        Array.isArray(projectTeamOptions)
          ? projectTeamOptions.filter(opt =>
              teamList.includes(opt.value)
            )
          : [];

      setTeamFilterLabelTemp(selectedTeams);

      const teamFilter = columnFilters.find(f => f.key === "teamId");
      if (teamFilter) teamFilter.value = null;
    }

    /* ---------------- API CALL ---------------- */
    const queryPayload = {
      ...projectListColumnQuery,
      ...(currentSortColumn && currentSortDirection
        ? { sort: currentSortColumn, sortBy: currentSortDirection }
        : {}),
    };

    getProjectListDetailsWithQuery(queryPayload);

  }, [projectListColumnQuery]);
};
