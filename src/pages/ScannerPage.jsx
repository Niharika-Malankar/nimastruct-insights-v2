import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Paperclip, Send, Sparkles, Wand2 } from "lucide-react";
import { toast } from "sonner";
import AppShell from "@/components/layout/AppShell";
import SectionCard from "@/components/SectionCard";
import ProgressSteps from "@/components/ai/ProgressSteps";
import InspectionHistoryPanel from "@/components/ai/InspectionHistoryPanel";
import ImageUploader from "@/components/ai/ImageUploader";
import AiObservationCard from "@/components/ai/AiObservationCard";
import InspectionSummaryPanel from "@/components/ai/InspectionSummaryPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  analyzeStructuralImage,
  askInspectionAssistant,
  improveInspectionDetails,
} from "@/services/aiService";
import {
  defectOptions,
  inspections,
  severityOptions,
  structuralComponents,
} from "@/data/sampleData";
import { cn } from "@/lib/utils";

const emptyDetails = {
  buildingName: "Green View Society",
  location: "Andheri East, Mumbai",
  buildingType: "Residential",
  buildingAge: "15",
  ownerName: "Green View Co-operative Housing Society",
  inspectionDate: "2026-07-24",
  inspectorName: "Ar. Nikita Rao",
};

export default function ScannerPage() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(inspections[0]);
  const [details, setDetails] = useState(emptyDetails);
  const [component, setComponent] = useState("Column");
  const [image, setImage] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [aiError, setAiError] = useState(false);
  const [step, setStep] = useState(1);
  const [generating, setGenerating] = useState(false);
  const [improving, setImproving] = useState(false);
  const [question, setQuestion] = useState("");
  const [assistantReply, setAssistantReply] = useState(null);
  const [asking, setAsking] = useState(false);
  const [verification, setVerification] = useState({
    observation: "",
    category: "Crack",
    severity: "Moderate",
    recommendation: "",
    remarks: "",
  });

  const update = (key) => (e) => setDetails((d) => ({ ...d, [key]: e.target.value }));
  const updateVerification = (key, value) => setVerification((v) => ({ ...v, [key]: value }));

  const handleImprove = async () => {
    if (!details.buildingName || !details.location) {
      toast.error("Please complete the required inspection details.");
      return;
    }
    setImproving(true);
    setDetails(await improveInspectionDetails(details));
    setImproving(false);
    toast.success("Details organised. No engineering information was added.");
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setAiError(false);
    try {
      const result = await analyzeStructuralImage({ fileName: image.name, component });
      setAiResult(result);
      setStep(3);
    } catch {
      setAiError(true);
      toast.error("AI analysis could not be completed. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const acceptAi = () => {
    setVerification({
      observation: aiResult.observation,
      category: aiResult.category,
      severity: aiResult.severity,
      recommendation: "",
      remarks: "",
    });
    setStep(4);
    toast.success("Preliminary observation accepted for verification.");
  };

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setAsking(true);
    const reply = await askInspectionAssistant(question);
    setAssistantReply(reply.answer);
    setQuestion("");
    setAsking(false);
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      toast.success("Report generated successfully.");
      navigate({ to: "/reports/$reportId", params: { reportId: "RPT-2041" } });
    }, 1400);
  };

  return (
    <AppShell title="AI Scanner" subtitle="AI-assisted structural inspection workspace">
      <div className="grid gap-4 xl:grid-cols-[260px_minmax(0,1fr)_300px]">
        <InspectionHistoryPanel
          selectedId={selected.id}
          onSelect={setSelected}
          onNew={() => {
            setSelected(inspections[0]);
            setStep(0);
            setImage(null);
            setAiResult(null);
            toast.success("Inspection created successfully.");
          }}
        />

        <div className="space-y-4">
          <SectionCard title="Inspection Progress" description="Track each stage of this inspection.">
            <ProgressSteps current={step} />
          </SectionCard>

          <SectionCard
            title="Building & Inspection Details"
            action={
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={handleImprove}
                disabled={improving}
              >
                <Wand2 className="mr-1.5 h-3.5 w-3.5" />
                {improving ? "Improving…" : "Improve Details with AI"}
              </Button>
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="buildingName">Building name</Label>
                <Input id="buildingName" className="rounded-xl" value={details.buildingName} onChange={update("buildingName")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="location">Building location</Label>
                <Input id="location" className="rounded-xl" value={details.location} onChange={update("location")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="buildingType">Building type</Label>
                <Select value={details.buildingType} onValueChange={(v) => setDetails((d) => ({ ...d, buildingType: v }))}>
                  <SelectTrigger id="buildingType" className="rounded-xl"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {["Residential", "Commercial", "Industrial", "Institutional"].map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="buildingAge">Building age (years)</Label>
                <Input id="buildingAge" type="number" className="rounded-xl" value={details.buildingAge} onChange={update("buildingAge")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ownerName">Owner or responsible authority</Label>
                <Input id="ownerName" className="rounded-xl" value={details.ownerName} onChange={update("ownerName")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="inspectionDate">Inspection date</Label>
                <Input id="inspectionDate" type="date" className="rounded-xl" value={details.inspectionDate} onChange={update("inspectionDate")} />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="inspectorName">Inspector name</Label>
                <Input id="inspectorName" className="rounded-xl" value={details.inspectorName} onChange={update("inspectorName")} />
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Structural Component" description="Select the component being inspected.">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Structural component">
              {structuralComponents.map((item) => (
                <button
                  key={item}
                  onClick={() => setComponent(item)}
                  aria-pressed={component === item}
                  className={cn(
                    "rounded-full border border-border px-3.5 py-1.5 text-sm transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    component === item
                      ? "border-brand bg-brand text-primary-foreground"
                      : "bg-card hover:bg-muted",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Upload Structural Image">
            <ImageUploader
              image={image}
              analyzing={analyzing}
              onImage={(img) => {
                setImage(img);
                setStep(2);
              }}
              onRemove={() => {
                setImage(null);
                setAiResult(null);
                setStep(1);
              }}
              onAnalyze={handleAnalyze}
            />
          </SectionCard>

          <SectionCard title="AI Preliminary Observation">
            <AiObservationCard
              result={aiResult}
              loading={analyzing}
              error={aiError}
              onAccept={acceptAi}
              onEdit={() => {
                acceptAi();
                toast.success("You can now edit every AI-generated field.");
              }}
              onReject={() => {
                setAiResult(null);
                toast.success("Preliminary observation rejected.");
              }}
            />
          </SectionCard>

          <SectionCard
            title="Engineer Verification"
            description="The engineer remains responsible for the final verified finding."
          >
            <div className="grid gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="verifiedObservation">Verified observation</Label>
                <Textarea
                  id="verifiedObservation"
                  className="min-h-24 rounded-xl"
                  value={verification.observation}
                  onChange={(e) => updateVerification("observation", e.target.value)}
                  placeholder="Describe the verified structural condition observed on site."
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="defectCategory">Defect category</Label>
                  <Select value={verification.category} onValueChange={(v) => updateVerification("category", v)}>
                    <SelectTrigger id="defectCategory" className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {defectOptions.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="finalSeverity">Final severity</Label>
                  <Select value={verification.severity} onValueChange={(v) => updateVerification("severity", v)}>
                    <SelectTrigger id="finalSeverity" className="rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {severityOptions.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="recommendation">Recommendation</Label>
                <Textarea
                  id="recommendation"
                  className="min-h-20 rounded-xl"
                  value={verification.recommendation}
                  onChange={(e) => updateVerification("recommendation", e.target.value)}
                  placeholder="Remedial measures, monitoring plan and timeline."
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="remarks">Engineer remarks</Label>
                <Textarea
                  id="remarks"
                  className="min-h-20 rounded-xl"
                  value={verification.remarks}
                  onChange={(e) => updateVerification("remarks", e.target.value)}
                  placeholder="Additional professional remarks."
                />
              </div>
              <Button
                className="rounded-xl sm:w-fit"
                onClick={() => {
                  if (!verification.observation.trim()) {
                    toast.error("Please complete the required inspection details.");
                    return;
                  }
                  setStep(4);
                  toast.success("Finding verified successfully.");
                }}
              >
                Save Verified Finding
              </Button>
            </div>
          </SectionCard>

          <SectionCard title="NimaStruct AI Assistant">
            {assistantReply && (
              <p className="mb-3 rounded-xl border border-border bg-muted/50 p-3 text-sm">{assistantReply}</p>
            )}
            <form onSubmit={handleAsk} className="flex items-center gap-2">
              <Sparkles className="hidden h-4 w-4 shrink-0 text-brand sm:block" />
              <Input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask NimaStruct AI about this inspection…"
                aria-label="Ask NimaStruct AI about this inspection"
                className="h-11 rounded-xl"
              />
              <Button type="button" variant="outline" size="icon" aria-label="Attach image" className="h-11 w-11 shrink-0 rounded-xl">
                <Paperclip className="h-4 w-4" />
              </Button>
              <Button type="submit" size="icon" aria-label="Send question" className="h-11 w-11 shrink-0 rounded-xl" disabled={asking}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-xs text-muted-foreground">
              The assistant provides preliminary guidance only and cannot issue a structural safety
              certificate.
            </p>
          </SectionCard>
        </div>

        <InspectionSummaryPanel
          inspection={selected}
          step={step}
          generating={generating}
          onSaveDraft={() => toast.success("Draft saved successfully.")}
          onReview={() => toast.success("Inspection sent for engineer review.")}
          onGenerateReport={handleGenerate}
        />
      </div>
    </AppShell>
  );
}
