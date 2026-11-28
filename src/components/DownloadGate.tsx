import { createContext, useCallback, useContext, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { DownloadItem } from "@/data/products";

type Details = { name: string; email: string; company: string; phone: string };

type DownloadContextValue = { requestDownload: (item: DownloadItem) => void };

const DownloadContext = createContext<DownloadContextValue | undefined>(undefined);

const inputClass =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

// Sends the details to the server and saves the PDF it returns.
async function fetchFile(item: DownloadItem, details: Details, honeypot: string) {
  const body = new FormData();
  body.set("file", item.key);
  body.set("name", details.name);
  body.set("email", details.email);
  body.set("company", details.company);
  body.set("phone", details.phone);
  body.set("website", honeypot);

  const res = await fetch("/api/download.php", { method: "POST", body });
  const type = res.headers.get("Content-Type") || "";
  if (!res.ok || !type.includes("application/pdf")) {
    let message = "Sorry, the download didn't work. Please try again, or email jemma@nchg.co.uk.";
    if (type.includes("application/json")) {
      try {
        const data = await res.json();
        if (data?.error) message = data.error;
      } catch {
        /* keep the default message */
      }
    }
    throw new Error(message);
  }

  const disposition = res.headers.get("Content-Disposition") || "";
  const fileName = /filename="([^"]+)"/.exec(disposition)?.[1] || `${item.key}.pdf`;
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);

  window.gtag?.("event", "file_download", { file_name: fileName, link_text: item.label });
  window.gtag?.("event", "generate_lead", { lead_source: "pdf_download", file_name: fileName });
}

export const DownloadProvider = ({ children }: { children: ReactNode }) => {
  const [item, setItem] = useState<DownloadItem | null>(null);
  const [details, setDetails] = useState<Details>({ name: "", email: "", company: "", phone: "" });
  // Kept in memory only, so a visitor fills the form in once per visit.
  const [submitted, setSubmitted] = useState<Details | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const run = useCallback(async (target: DownloadItem, d: Details) => {
    setBusy(true);
    setError("");
    try {
      await fetchFile(target, d, honeypot);
      setSubmitted(d);
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  }, [honeypot]);

  const requestDownload = useCallback((target: DownloadItem) => {
    setItem(target);
    setError("");
    setDone(false);
    if (submitted) void run(target, submitted);
  }, [submitted, run]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (item) void run(item, details);
  };

  const set = (k: keyof Details) => (e: ChangeEvent<HTMLInputElement>) =>
    setDetails((d) => ({ ...d, [k]: e.target.value }));

  return (
    <DownloadContext.Provider value={{ requestDownload }}>
      {children}
      <Dialog open={item !== null} onOpenChange={(open) => !open && !busy && setItem(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-normal">{item?.label}</DialogTitle>
            <DialogDescription>
              {done
                ? "Your download has started. Thank you."
                : submitted
                  ? "Preparing your download…"
                  : "Tell us who you are and the PDF will download straight away."}
            </DialogDescription>
          </DialogHeader>

          {done ? (
            <Button onClick={() => setItem(null)} className="w-full">Close</Button>
          ) : submitted ? (
            <div className="space-y-3">
              {busy && <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto" />}
              {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="dl-name">Name</Label>
                <input id="dl-name" className={inputClass} required minLength={2} maxLength={100} autoComplete="name" value={details.name} onChange={set("name")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dl-email">Work email</Label>
                <input id="dl-email" type="email" className={inputClass} required maxLength={150} autoComplete="email" value={details.email} onChange={set("email")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dl-company">Company</Label>
                <input id="dl-company" className={inputClass} required maxLength={150} autoComplete="organization" value={details.company} onChange={set("company")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dl-phone">Phone <span className="text-muted-foreground font-normal">(optional)</span></Label>
                <input id="dl-phone" type="tel" className={inputClass} maxLength={30} autoComplete="tel" value={details.phone} onChange={set("phone")} />
              </div>
              {/* Hidden from people; catches bots that fill in every field. */}
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label htmlFor="dl-website">Website</label>
                <input id="dl-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                We'll send your details to our team so we can follow up about NCHG products and services. See our{" "}
                <Link to="/privacy-policy" className="underline underline-offset-2" onClick={() => setItem(null)}>privacy policy</Link>.
              </p>

              {error && <p className="text-sm text-destructive" role="alert">{error}</p>}

              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                Download PDF
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </DownloadContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useDownload = () => {
  const ctx = useContext(DownloadContext);
  if (!ctx) throw new Error("useDownload must be used inside DownloadProvider");
  return ctx;
};
