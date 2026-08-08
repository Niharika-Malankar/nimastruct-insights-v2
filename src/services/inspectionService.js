import { supabase } from "@/integrations/supabase/client";

const BUCKET = "inspection-images";

function unwrap({ data, error }) {
  if (error) throw error;
  return data;
}

export async function listInspections() {
  const rows = unwrap(
    await supabase
      .from("inspections")
      .select("*, findings(id)")
      .order("inspection_date", { ascending: false }),
  );
  return (rows ?? []).map((row) => ({
    ...row,
    id: row.id,
    shortId: `INS-${row.id.slice(0, 6).toUpperCase()}`,
    building: row.building_name,
    type: row.inspection_type,
    date: row.inspection_date,
    findings: row.findings?.length ?? 0,
    location: row.location,
    buildingType: row.building_type,
    age: row.building_age ? `${row.building_age} Years Old` : "—",
    inspector: row.inspector_name,
  }));
}

export async function getInspection(id) {
  return unwrap(
    await supabase
      .from("inspections")
      .select("*, inspection_images(*), findings(*)")
      .eq("id", id)
      .maybeSingle(),
  );
}

export async function createInspection(details, userId) {
  return unwrap(
    await supabase
      .from("inspections")
      .insert({
        building_name: details.buildingName,
        location: details.location,
        building_type: details.buildingType,
        building_age: String(details.buildingAge ?? ""),
        owner_name: details.ownerName,
        inspection_type: details.inspectionType || "Structural Audit",
        inspection_date: details.inspectionDate,
        inspector_name: details.inspectorName,
        inspector_id: userId,
        created_by: userId,
        status: details.status || "In Progress",
      })
      .select()
      .single(),
  );
}

export async function updateInspection(id, patch) {
  return unwrap(await supabase.from("inspections").update(patch).eq("id", id).select().single());
}

export async function uploadInspectionImage({ file, inspectionId, component, userId }) {
  const ext = file.name.split(".").pop();
  const path = `${userId}/${inspectionId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file);
  if (error) throw error;
  return unwrap(
    await supabase
      .from("inspection_images")
      .insert({
        inspection_id: inspectionId,
        image_url: path,
        component,
        uploaded_by: userId,
      })
      .select()
      .single(),
  );
}

export async function getImageUrl(path) {
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(path, 3600);
  return data?.signedUrl ?? null;
}

export async function saveFinding({ inspectionId, imageId, ai, verified, userId }) {
  return unwrap(
    await supabase
      .from("findings")
      .insert({
        inspection_id: inspectionId,
        image_id: imageId ?? null,
        ai_observation: ai?.observation ?? null,
        preliminary_severity: ai?.severity ?? null,
        ai_confidence: ai?.confidence ?? null,
        verified_observation: verified.observation,
        defect_category: verified.category,
        final_severity: verified.severity,
        recommendation: verified.recommendation,
        engineer_remarks: verified.remarks,
        verification_status: "Accepted",
        verified_by: userId,
        created_by: userId,
      })
      .select()
      .single(),
  );
}

export async function listReports() {
  const rows = unwrap(
    await supabase
      .from("reports")
      .select("*, inspections(building_name, inspection_date, inspector_name)")
      .order("generated_at", { ascending: false }),
  );
  return (rows ?? []).map((row) => ({
    id: row.id,
    shortId: `RPT-${row.id.slice(0, 6).toUpperCase()}`,
    inspectionId: row.inspection_id,
    building: row.inspections?.building_name ?? "—",
    inspectionDate: row.inspections?.inspection_date ?? "—",
    engineer: row.inspections?.inspector_name ?? "—",
    status: row.approval_status,
    generatedAt: row.generated_at?.slice(0, 10),
  }));
}

export async function createReport({ inspectionId, userId }) {
  return unwrap(
    await supabase
      .from("reports")
      .insert({ inspection_id: inspectionId, generated_by: userId, approval_status: "Draft" })
      .select()
      .single(),
  );
}

export async function getReportDetail(reportId) {
  const report = unwrap(
    await supabase
      .from("reports")
      .select("*, inspections(*, findings(*, inspection_images(*)))")
      .eq("id", reportId)
      .maybeSingle(),
  );
  if (!report) return null;
  const inspection = report.inspections ?? {};
  return {
    id: `RPT-${report.id.slice(0, 6).toUpperCase()}`,
    rawId: report.id,
    status: report.approval_status,
    building: inspection.building_name ?? "—",
    location: inspection.location ?? "—",
    buildingType: inspection.building_type ?? "—",
    buildingAge: inspection.building_age ? `${inspection.building_age} Years` : "—",
    owner: inspection.owner_name ?? "—",
    inspectionDate: inspection.inspection_date ?? "—",
    inspectionType: inspection.inspection_type ?? "Structural Audit",
    inspector: inspection.inspector_name ?? "—",
    licence: "—",
    generatedAt: report.generated_at?.slice(0, 10) ?? "—",
    inspectionId: inspection.id ? `INS-${inspection.id.slice(0, 6).toUpperCase()}` : "—",
    summary: `Structural inspection of ${inspection.building_name ?? "the building"} recorded ${
      inspection.findings?.length ?? 0
    } engineer-verified finding(s).`,
    conclusion:
      "All findings in this report were verified by the responsible engineer. AI observations are preliminary only.",
    findings: (inspection.findings ?? []).map((f) => ({
      component: f.defect_category ?? "Component",
      confidence: f.ai_confidence ? `${f.ai_confidence}%` : "—",
      aiObservation: f.ai_observation ?? "No AI observation recorded.",
      aiCategory: f.defect_category ?? "—",
      aiSeverity: f.preliminary_severity ?? "—",
      verifiedObservation: f.verified_observation ?? "—",
      category: f.defect_category ?? "—",
      finalSeverity: f.final_severity ?? "—",
      recommendation: f.recommendation ?? "—",
      remarks: f.engineer_remarks ?? "—",
      imagePath: f.inspection_images?.image_url ?? null,
    })),
  };
}

export async function approveReport(reportId) {
  return unwrap(
    await supabase
      .from("reports")
      .update({ approval_status: "Approved" })
      .eq("id", reportId)
      .select()
      .single(),
  );
}

export async function rejectReport(reportId) {
  return unwrap(
    await supabase
      .from("reports")
      .update({ approval_status: "Rejected" })
      .eq("id", reportId)
      .select()
      .single(),
  );
}

export async function submitReportForApproval(reportId) {
  return unwrap(
    await supabase
      .from("reports")
      .update({ approval_status: "Pending Approval" })
      .eq("id", reportId)
      .select()
      .single(),
  );
}
