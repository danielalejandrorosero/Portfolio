import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  title: string;
  summary: string;
  bullets?: string[];
  tags: string[];
  featured?: boolean;
};

export function ProjectCard({
  title,
  summary,
  bullets,
  tags,
  featured = false,
}: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "border border-rule bg-panel py-6",
        featured && "md:col-span-2"
      )}
    >
      <CardHeader className="px-6">
        {featured && (
          <p className="mb-2 font-mono text-[10px] tracking-widest text-signal uppercase">
            Destacado
          </p>
        )}
        <CardTitle
          className={cn(
            "font-sans leading-snug text-paper",
            featured ? "text-xl sm:text-2xl" : "text-lg"
          )}
        >
          {title}
        </CardTitle>
        <CardDescription className="mt-2 text-paper/65">
          {summary}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6">
        {bullets && bullets.length > 0 && (
          <ul className="mb-6 flex flex-col gap-2.5">
            {bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-2.5 text-sm leading-relaxed text-paper/70"
              >
                <span className="mt-2 size-1 shrink-0 rounded-full bg-trace" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2">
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
      </CardContent>
    </Card>
  );
}
