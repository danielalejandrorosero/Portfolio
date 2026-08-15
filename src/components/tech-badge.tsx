import {
  siVuedotjs,
  siTypescript,
  siVite,
  siFastapi,
  siPython,
  siMysql,
  siRedis,
  siDocker,
  siJsonwebtokens,
  siOpenjdk,
  siApachemaven,
  siGo,
  siSpring,
  siGithub,
  siApacheecharts,
  siD3,
  siSqlite,
  siLinux,
  siDebian,
  siUbuntu,
  siNginx,
  siGnubash,
  siNodedotjs,
  type SimpleIcon,
} from "simple-icons";
import { Badge } from "@/components/ui/badge";

export function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d={siGithub.path} fill="currentColor" />
    </svg>
  );
}

// Monochrome brand marks (they inherit the badge's text color) so the
// icons read as part of the control-panel system, not a sticker sheet of
// clashing brand colors. Tags without an official mark render text-only.
const ICONS: Record<string, SimpleIcon> = {
  "VUE 3": siVuedotjs,
  TYPESCRIPT: siTypescript,
  VITE: siVite,
  FASTAPI: siFastapi,
  PYTHON: siPython,
  MYSQL: siMysql,
  REDIS: siRedis,
  DOCKER: siDocker,
  JWT: siJsonwebtokens,
  JAVA: siOpenjdk,
  MAVEN: siApachemaven,
  GO: siGo,
  EUREKA: siSpring,
  ECHARTS: siApacheecharts,
  D3: siD3,
  SQLITE: siSqlite,
  LINUX: siLinux,
  DEBIAN: siDebian,
  UBUNTU: siUbuntu,
  NGINX: siNginx,
  BASH: siGnubash,
  "NODE.JS": siNodedotjs,
};

export function TechBadge({ tag }: { tag: string }) {
  const icon = ICONS[tag];

  return (
    <Badge
      variant="outline"
      className="gap-1.5 rounded-sm border-rule font-mono text-[10px] tracking-wider text-paper/70 uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-trace/60 hover:text-paper"
    >
      {icon && (
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="size-3 shrink-0 fill-current opacity-80"
        >
          <path d={icon.path} />
        </svg>
      )}
      {tag}
    </Badge>
  );
}
