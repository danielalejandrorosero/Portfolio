import { Badge } from "@/components/ui/badge";

type PipelineFact = {
  tag: string;
  text: string;
};

type FlagshipProjectProps = {
  title: string;
  summary: string;
  facts: PipelineFact[];
  tags: string[];
};

export function FlagshipProject({
  title,
  summary,
  facts,
  tags,
}: FlagshipProjectProps) {
  return (
    <div>
      <p className="font-mono text-[10px] tracking-widest text-signal uppercase">
        Destacado
      </p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight text-paper sm:text-3xl md:text-4xl">
        {title}
      </h3>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-paper/70 sm:text-lg">
        {summary}
      </p>

      <ol className="mt-9 flex max-w-2xl flex-col">
        {facts.map((fact, index) => (
          <li key={fact.tag} className="relative flex gap-4">
            <div className="flex flex-col items-center">
              <span
                aria-hidden
                className="mt-1.5 size-2.5 shrink-0 rounded-full border border-signal bg-signal"
              />
              {index < facts.length - 1 && (
                <span aria-hidden className="w-px flex-1 bg-rule" />
              )}
            </div>
            <div className="pb-7 last:pb-0">
              <p className="font-mono text-[10px] tracking-widest text-trace uppercase">
                {fact.tag}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-paper/70">
                {fact.text}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="rounded-sm border-rule font-mono text-[10px] tracking-wider text-paper/70 uppercase"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}

type SecondaryProjectProps = {
  title: string;
  summary: string;
  tags: string[];
};

export function SecondaryProject({
  title,
  summary,
  tags,
}: SecondaryProjectProps) {
  return (
    <div className="py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0">
      <h3 className="text-base font-semibold text-paper sm:text-lg">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-paper/65">{summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="rounded-sm border-rule font-mono text-[10px] tracking-wider text-paper/70 uppercase"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}
