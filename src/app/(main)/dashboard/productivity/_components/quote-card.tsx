import { Quote } from "lucide-react";

export function QuoteCard() {
  return (
    <section className="bg-card rounded-2xl border p-6 shadow-xs">
      <div className="flex items-start gap-4">
        <div className="text-muted-foreground grid size-8 shrink-0 place-items-center">
          <Quote className="size-6" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-xl leading-none tracking-tight">保持每天的进度，逐步完成目标。</p>
          <p className="text-muted-foreground">继续保持，你做得到。</p>
        </div>
      </div>
    </section>
  );
}
