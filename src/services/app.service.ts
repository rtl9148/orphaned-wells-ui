import {
  AuthLoginRequest,
  AuthProviderType,
  ChangeCollaboratorRequest,
  ChangeTeamRequest,
  DirectoryUploadRequest,
  MongoProcessor,
  SchemaImportRequest,
  SchemaGenerationRequest,
  RoleCategory,
  UpdateRolePermissionsRequest,
  UpdateUserRolesRequest,
} from "../types";

let BACKEND_URL = process.env.REACT_APP_BACKEND_URL as string;
const CORS_MODE: RequestMode = "cors";
const JSON_HEADERS = { "Content-Type": "application/json" };

export const previewRecordGroupSchema = (groupId: string, mode: "generate" | "extend") => fetch(`${BACKEND_URL}/record_groups/${groupId}/schema/preview`, {
  method: "POST", mode: CORS_MODE, headers: JSON_HEADERS, body: JSON.stringify({ mode }),
});

export const applyRecordGroupSchema = (groupId: string, request: SchemaGenerationRequest) => fetch(`${BACKEND_URL}/record_groups/${groupId}/schema/apply`, {
  method: "POST", mode: CORS_MODE, headers: JSON_HEADERS, body: JSON.stringify(request),
});

export const getRepoSchemaImport = (options?: { source_type?: string; ref?: string; repo?: string }) => {
  const params = new URLSearchParams();
  if (options?.source_type) params.set("source_type", options.source_type);
  if (options?.ref) params.set("ref", options.ref);
  if (options?.repo) params.set("repo", options.repo);
  const query = params.toString();
  return fetch(BACKEND_URL + "/get_repo_schema_import" + (query ? `?${query}` : ""), { mode: CORS_MODE });
};

export const previewRepoSchemaImport = (request: SchemaImportRequest) => fetch(BACKEND_URL + "/preview_repo_schema_import", {
  method: "POST", mode: CORS_MODE, headers: JSON_HEADERS, body: JSON.stringify(request),
});

export const applyRepoSchemaImport = (importId: string) => fetch(BACKEND_URL + "/apply_repo_schema_import", {
  method: "POST", mode: CORS_MODE, headers: JSON_HEADERS, body: JSON.stringify({ import_id: importId }),
});

export const getProjects = () => {
  return fetch(BACKEND_URL + "/get_projects", {
    mode: CORS_MODE,
  });
};

export const getRecordGroups = (project_id: string) => {
  return fetch(BACKEND_URL + "/get_record_groups/"+project_id, {
    mode: CORS_MODE,
  });
};

export const getProcessors = () => {
  return fetch(BACKEND_URL + "/get_processors", {
    mode: CORS_MODE,
  });
};

export const getProcessorData = (google_id: string) => {
  return fetch(BACKEND_URL + "/get_processor_data/"+google_id, {
    mode: CORS_MODE,
  });
};

export const getColumnData = (location: string, _id: string, selectedRecordGroups?: string[]) => {
  let url = BACKEND_URL + "/get_column_data/" + location + "/" + _id;
  if (selectedRecordGroups && selectedRecordGroups.length > 0) {
    const params = new URLSearchParams();
    selectedRecordGroups.forEach((group) => {
      params.append("selected_record_groups", group);
    });
    url += "?" + params.toString();
  }
  return fetch(url, {
    mode: CORS_MODE,
  });
};

export const getRecordGroup = (rg_id: string) => {
  return fetch(BACKEND_URL + "/get_record_group/" + rg_id, {
    mode: CORS_MODE,
  });
};

export const getRecords = (get_by: string, data: any, page: number, records_per_page: number) => {
  let route = BACKEND_URL + "/get_records/" + get_by + "?page=" + page + "&records_per_page=" + records_per_page;
  return fetch(route, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const getTeamInfo = () => {
  return fetch(BACKEND_URL + "/get_team_info", {
    mode: CORS_MODE,
  });
};

export const addProject = (data: any) => {
  return fetch(BACKEND_URL + "/add_project", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const addRecordGroup = (data: any) => {
  return fetch(BACKEND_URL + "/add_record_group", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const importJsonRecordGroup = (project_id: string, data: any) => {
  return fetch(BACKEND_URL + "/import_json_record_group/" + project_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const importJsonRecords = (record_group_id: string, data: any) => {
  return fetch(BACKEND_URL + "/import_json_records/" + record_group_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const importRecordGroupFile = (project_id: string, data: FormData) => {
  return fetch(BACKEND_URL + "/import_record_file_record_group/" + project_id, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const importRecordFileRecords = (record_group_id: string, data: FormData) => {
  return fetch(BACKEND_URL + "/import_record_file_records/" + record_group_id, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const previewRecordGroupFile = (project_id: string, data: FormData) => {
  return fetch(BACKEND_URL + "/preview_record_file_record_group/" + project_id, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const previewRecordFileRecords = (record_group_id: string, data: FormData) => {
  return fetch(BACKEND_URL + "/preview_record_file_records/" + record_group_id, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const connectRecordGroupProcessor = (record_group_id: string, data: any) => {
  return fetch(BACKEND_URL + "/connect_record_group_processor/" + record_group_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const uploadRecordImages = (record_id: string, data: FormData) => {
  return fetch(BACKEND_URL + "/upload_record_images/" + record_id, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const uploadDocument = (data: FormData, project_id: string, user_email: any, reprocessed?: boolean, preventDuplicates?: boolean, run_cleaning_functions: boolean = false)  => {
  if (!reprocessed) reprocessed = false;
  if (!preventDuplicates) preventDuplicates = false;
  return fetch(BACKEND_URL + "/upload_document/" + project_id + "/" + user_email+"?reprocessed="+reprocessed+"&preventDuplicates="+preventDuplicates+"&run_cleaning_functions="+run_cleaning_functions, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const uploadSplitterDocuments = (data: FormData) => {
  return fetch(BACKEND_URL + "/upload_splitter_documents", {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const getSplitterJobStatus = (jobId: string) => {
  return fetch(`${BACKEND_URL}/splitter_jobs/${encodeURIComponent(jobId)}`, {
    mode: CORS_MODE,
  });
};

export const getSplitterJobDownload = (jobId: string) => {
  return fetch(`${BACKEND_URL}/splitter_jobs/${encodeURIComponent(jobId)}/download`, {
    mode: CORS_MODE,
  });
};

export const checkSplitterProcessorStatus = (processorId: string) => {
  return fetch(
    `${BACKEND_URL}/check_splitter_processor_status/${encodeURIComponent(processorId)}`,
    {
      method: "GET",
      mode: CORS_MODE,
    }
  );
};

export const deploySplitterProcessor = (processorId: string) => {
  return fetch(
    `${BACKEND_URL}/deploy_splitter_processor/${encodeURIComponent(processorId)}`,
    {
      method: "POST",
      mode: CORS_MODE,
    }
  );
};

export const undeploySplitterProcessor = (processorId: string) => {
  return fetch(
    `${BACKEND_URL}/undeploy_splitter_processor/${encodeURIComponent(processorId)}`,
    {
      method: "POST",
      mode: CORS_MODE,
    }
  );
};

export const batchProcessDocuments = (project_id: string, data: any) => {
  return fetch(BACKEND_URL + "/batch_process_documents/" + project_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const getDirectoryUploadConfig = (recordGroupId: string) => fetch(
  `${BACKEND_URL}/directory_uploads/${recordGroupId}/config`, {mode: CORS_MODE}
);

export const createDirectoryUpload = (recordGroupId: string, data: DirectoryUploadRequest) => fetch(
  `${BACKEND_URL}/directory_uploads/${recordGroupId}/sessions`,
  {method: "POST", mode: CORS_MODE, headers: JSON_HEADERS, body: JSON.stringify(data)}
);

export const createDirectoryFileUpload = (recordGroupId: string, sessionId: string, fileId: string) => fetch(
  `${BACKEND_URL}/directory_uploads/${recordGroupId}/sessions/${sessionId}/files/${fileId}`,
  {method: "POST", mode: CORS_MODE}
);

export const finalizeDirectoryUpload = (recordGroupId: string, sessionId: string) => fetch(
  `${BACKEND_URL}/directory_uploads/${recordGroupId}/sessions/${sessionId}/finalize`,
  {method: "POST", mode: CORS_MODE}
);

export const getProcessingHistoryProjects = () => fetch(
  `${BACKEND_URL}/processing_jobs/scopes`, {mode: CORS_MODE}
);

export const getProcessingJobHistory = (body: object) => fetch(
  `${BACKEND_URL}/processing_jobs/history`,
  {method: "POST", headers: JSON_HEADERS, mode: CORS_MODE, body: JSON.stringify(body)}
);

export const getProcessingJobDetails = (recordGroupId: string, jobId: string, fileKind = "records", page = 0) => fetch(
  `${BACKEND_URL}/processing_jobs/${recordGroupId}/${jobId}?file_kind=${fileKind}&page=${page}&page_size=25`,
  {mode: CORS_MODE}
);

export const retryProcessingJob = (recordGroupId: string, jobId: string) => fetch(
  `${BACKEND_URL}/processing_jobs/${recordGroupId}/${jobId}/retry`, {method: "POST", mode: CORS_MODE}
);

export const checkGcsBucketPath = (project_id: string, data: any) => {
  return fetch(BACKEND_URL + "/batch_process_documents/" + project_id + "/check_gcs_path", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const deployProcessor = (rg_id: string)  => {
  return fetch(BACKEND_URL + "/deploy_processor/"+rg_id, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const undeployProcessor = (rg_id: string)  => {
  return fetch(BACKEND_URL + "/undeploy_processor/"+rg_id, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const checkProcessorStatus = (rg_id: string)  => {
  return fetch(BACKEND_URL + "/check_processor_status/"+rg_id, {
    method: "GET",
    mode: CORS_MODE,
  });
};

export const getRecordData = (record_id: string, data: any = {}) => {
  return fetch(BACKEND_URL + "/get_record/" + record_id, {
    method: "POST",
    mode: CORS_MODE,
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  });
};

export const getRecordNotes = (record_id: string) => {
  return fetch(BACKEND_URL + "/get_record_notes/" + record_id, {
    mode: CORS_MODE,
  });
};

export const getRecordHistory = (record_id: string) => {
  return fetch(BACKEND_URL + "/get_record_history/" + record_id, {
    mode: CORS_MODE,
  });
};

export const createExportJob = (
  location: string,
  _id: string,
  export_types: { [key: string]: boolean },
  output_name: string,
  data: any
) => {
  const params = new URLSearchParams({
    export_csv: String(Boolean(export_types["csv"])),
    export_json: String(Boolean(export_types["json"])),
    export_images: String(Boolean(export_types["image_files"])),
    export_embedded_pdfs: String(Boolean(export_types["embedded_pdf_files"])),
    output_name: output_name || "",
  });
  const endpoint = `${BACKEND_URL}/export_jobs/${location}/${_id}?${params.toString()}`;
  return fetch(endpoint, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const getExportHistoryProjects = () => fetch(
  `${BACKEND_URL}/export_jobs/scopes`, { mode: CORS_MODE }
);

export const getExportJobHistory = (body: object) => fetch(
  `${BACKEND_URL}/export_jobs/history`,
  { method: "POST", headers: JSON_HEADERS, mode: CORS_MODE, body: JSON.stringify(body) }
);

export const getExportJob = (jobId: string) => fetch(
  `${BACKEND_URL}/export_jobs/${encodeURIComponent(jobId)}`, { mode: CORS_MODE }
);

export const getExportDownloadUrl = (jobId: string) => fetch(
  `${BACKEND_URL}/export_jobs/${encodeURIComponent(jobId)}/download`, { mode: CORS_MODE }
);

export const rerunExportJob = (jobId: string) => fetch(
  `${BACKEND_URL}/export_jobs/${encodeURIComponent(jobId)}/rerun`,
  { method: "POST", headers: JSON_HEADERS, mode: CORS_MODE }
);

export const cancelExportJob = (jobId: string) => fetch(
  `${BACKEND_URL}/export_jobs/${encodeURIComponent(jobId)}/cancel`,
  { method: "POST", headers: JSON_HEADERS, mode: CORS_MODE }
);

export const cleanRecords = (location: string, _id: string) => {
  return fetch(BACKEND_URL + "/run_cleaning_functions/" + location + "/" + _id, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const updateProject = (project_id: string, data: any) => {
  return fetch(BACKEND_URL + "/update_project/" + project_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const updateRecordGroup = (rg_id: string, data: any) => {
  return fetch(BACKEND_URL + "/update_record_group/" + rg_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const updateRecord = (record_id: string, data: any) => {
  return fetch(BACKEND_URL + "/update_record/" + record_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const deleteProject = (project_id: string) => {
  return fetch(BACKEND_URL + "/delete_project/" + project_id, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const deleteRecordGroup = (rg_id: string) => {
  return fetch(BACKEND_URL + "/delete_record_group/" + rg_id, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const deleteRecordGroupRecords = (rg_id: string, data: any) => {
  return fetch(BACKEND_URL + "/delete_record_group_records/" + rg_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const deleteRecord = (record_id: string) => {
  return fetch(BACKEND_URL + "/delete_record/" + record_id, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const deleteRecords = (data: any) => {
  return fetch(BACKEND_URL + "/delete_records", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const getAuthProviders = () => {
  return fetch(BACKEND_URL + "/auth_providers", {
    mode: CORS_MODE,
  });
};

export const authLogin = (
  codeOrPayload: string | AuthLoginRequest,
  provider?: AuthProviderType,
  redirectUri?: string
) => {
  const body =
    typeof codeOrPayload === "string"
      ? provider || redirectUri
        ? {
          code: codeOrPayload,
          ...(provider ? { provider } : {}),
          ...(redirectUri ? { redirect_uri: redirectUri } : {}),
        }
        : codeOrPayload
      : codeOrPayload;
  return fetch(BACKEND_URL + "/auth_login", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(body),
    headers: JSON_HEADERS,
  });
};

export const checkAuth = () => {
  return fetch(BACKEND_URL + "/check_auth", {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const refreshAuth = () => {
  return fetch(BACKEND_URL + "/auth_refresh", {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const getUsers = () => {
  return fetch(BACKEND_URL + "/get_users", {
    mode: CORS_MODE,
  });
};

export const addUser = (email: string, team_lead?: boolean, sys_admin?: boolean) => {
  if (!team_lead) team_lead = false;
  if (!sys_admin) sys_admin = false;
  let data = {
    team_lead: team_lead,
    sys_admin: sys_admin
  };
  return fetch(BACKEND_URL + "/add_user/" + email, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const updateUserRoles = (data: UpdateUserRolesRequest) => {
  return fetch(BACKEND_URL + "/update_user_roles", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const changeTeam = (data: ChangeTeamRequest) => {
  return fetch(BACKEND_URL + "/update_default_team", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const changeCollaborator = (data: ChangeCollaboratorRequest) => {
  return fetch(BACKEND_URL + "/change_collaborator", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const fetchRoles = (role_categories: RoleCategory[]) => {
  return fetch(BACKEND_URL + "/fetch_roles", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(role_categories),
    headers: JSON_HEADERS,
  });
};

export const fetchPermissionCatalog = (role_categories: RoleCategory[]) => {
  return fetch(BACKEND_URL + "/fetch_permission_catalog", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(role_categories),
    headers: JSON_HEADERS,
  });
};

export const updateRolePermissions = (data: UpdateRolePermissionsRequest) => {
  return fetch(BACKEND_URL + "/update_role_permissions", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const fetchTeams = () => {
  return fetch(BACKEND_URL + "/fetch_teams", {
    mode: CORS_MODE,
  });
};

export const checkForDuplicateRecords = (data: any, rg_id: string) => {
  return fetch(BACKEND_URL + "/check_if_records_exist/"+rg_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const deleteUser = (email: string) => {
  return fetch(BACKEND_URL + "/delete_user/" + email, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const revokeToken = () => {
  return fetch(BACKEND_URL + "/logout", {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const addContributors = (project_id: string, data: any) => {
  return fetch(BACKEND_URL + "/add_contributors/" + project_id, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(data),
    headers: JSON_HEADERS,
  });
};

export const getSchema = () => {
  return fetch(BACKEND_URL + "/get_schema", {
    mode: CORS_MODE,
  });
};

export const getCleaningFunctions = () => {
  return fetch(BACKEND_URL + "/get_cleaning_functions", {
    mode: CORS_MODE,
  });
};

export const getOgrreVersion = () => {
  return fetch(BACKEND_URL + "/get_ogrre_version", {
    mode: CORS_MODE,
  });
};

export const uploadProcessorSchema = (
  data: FormData,
  name: string,
  displayName: string,
  processorId: string,
  modelId: string,
  documentType: string,
  imageLink?: string,
  schemaId?: string,
  parserType?: string | null,
) => {
  const query = new URLSearchParams({ name, displayName, processorId, modelId, documentType, img: imageLink || "" });
  if (schemaId) query.set("schema_id", schemaId);
  if (parserType) query.set("parser_type", parserType);
  const endpoint = BACKEND_URL + `/upload_processor_schema?${query}`;
  return fetch(endpoint, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const uploadSampleImage = (
  data: FormData,
  name: string,
) => {
  const endpoint = BACKEND_URL + `/upload_sample_image/${encodeURIComponent(name)}`;
  return fetch(endpoint, {
    method: "POST",
    mode: CORS_MODE,
    body: data,
  });
};

export const updateProcessor = (updated_processor: MongoProcessor) => {
  return fetch(BACKEND_URL + "/update_processor", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify(updated_processor),
    headers: JSON_HEADERS,
  });
};

export const createSchema = (schema: Partial<MongoProcessor>) => fetch(BACKEND_URL + "/create_schema", {
  method: "POST", mode: CORS_MODE, headers: JSON_HEADERS, body: JSON.stringify(schema),
});

export const updateProcessorAttribute = (
  processorName: string,
  fieldName: string,
  updates: Record<string, string | number | null>,
  operation: "update" | "add" | "delete" = "update",
  schemaId?: string
) => {
  return fetch(BACKEND_URL + "/update_processor_attribute", {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify({
      processor_name: processorName,
      schema_id: schemaId,
      field_name: fieldName,
      updates,
      operation,
    }),
    headers: JSON_HEADERS,
  });
};

export const getSampleImage = (processorName: string) => {
  return fetch(BACKEND_URL + "/get_image_url/"+processorName, {
    mode: CORS_MODE,
  });
};

export const deleteProcessorSchema = (processor_name: string, schemaId?: string) => {
  const query = schemaId ? `?schema_id=${encodeURIComponent(schemaId)}` : "";
  return fetch(BACKEND_URL + `/delete_processor/${encodeURIComponent(processor_name)}${query}`, {
    method: "POST",
    mode: CORS_MODE,
  });
};

export const rotateRecordImages = (
  recordId: string,
  selectedImageIndices: number[],
  rotationDegrees: number,
  recordGroupId: string
) => {
  return fetch(BACKEND_URL + `/rotate_images/${recordId}`, {
    method: "POST",
    mode: CORS_MODE,
    body: JSON.stringify({
      selectedImageIndices,
      rotationDegrees,
      recordGroupId,
    }),
    headers: JSON_HEADERS,
  });
};

export const getApiKeys = () => {
  return fetch(`${BACKEND_URL}/api_keys`, {
    method: "GET",
    mode: CORS_MODE,
  });
};

export const createApiKey = (data: { name: string; expires_in_days: number }) => {
  return fetch(`${BACKEND_URL}/api_keys`, {
    method: "POST",
    mode: CORS_MODE,
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  });
};

export const revokeApiKey = (keyId: string) => {
  return fetch(`${BACKEND_URL}/api_keys/${encodeURIComponent(keyId)}/revoke`, {
    method: "POST",
    mode: CORS_MODE,
    headers: JSON_HEADERS,
  });
};
