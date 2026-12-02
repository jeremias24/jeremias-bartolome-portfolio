/**
 * Product logos for the Skills section, keyed by the skill names in
 * profile.ts (which stay the resume's wording, for ATS). Logos come from
 * Simple Icons; a skill with no entry falls back to its group's icon - used
 * for concepts (Machine Learning) and brands Simple Icons doesn't carry
 * (Oracle, Microsoft SQL Server, Acronis, ERIC ERP, Orange Pi, Tortoise ORM).
 */
import {
  siArduino,
  siBaseui,
  siCisco,
  siClaude,
  siCodeigniter,
  siDocker,
  siEspressif,
  siExpo,
  siFastapi,
  siGit,
  siGitlab,
  siJavascript,
  siKaspersky,
  siKotlin,
  siKubernetes,
  siLaravel,
  siLinux,
  siMariadb,
  siMysql,
  siNginx,
  siNodedotjs,
  siOllama,
  siOpenapiinitiative,
  siOpencv,
  siPandas,
  siPhp,
  siPodman,
  siPostgresql,
  siPydantic,
  siPython,
  siRaspberrypi,
  siReact,
  siRedis,
  siSage,
  siScikitlearn,
  siSqlalchemy,
  siTailwindcss,
  siTanstack,
  siTraefikproxy,
  siTypescript,
  siUltralytics,
  siVite,
  siVuedotjs,
  siXyflow,
  type SimpleIcon,
} from 'simple-icons'

export const skillIcons: Record<string, SimpleIcon> = {
  'React.js': siReact,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  'Vue.js': siVuedotjs,
  Vite: siVite,
  'Tailwind CSS': siTailwindcss,
  'Base UI': siBaseui,
  'TanStack Table': siTanstack,
  'React Flow': siXyflow,
  PHP: siPhp,
  Laravel: siLaravel,
  'Laravel Sanctum': siLaravel,
  Python: siPython,
  FastAPI: siFastapi,
  Pydantic: siPydantic,
  SQLAlchemy: siSqlalchemy,
  CodeIgniter: siCodeigniter,
  'Node.js': siNodedotjs,
  'REST API design': siOpenapiinitiative,
  MySQL: siMysql,
  MariaDB: siMariadb,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  'React Native': siReact,
  Expo: siExpo,
  Kotlin: siKotlin,
  'Computer Vision': siOpencv,
  'Object Detection (YOLOv8)': siUltralytics,
  pandas: siPandas,
  'scikit-learn': siScikitlearn,
  'Ollama (local LLMs)': siOllama,
  'Claude Code': siClaude,
  Git: siGit,
  GitLab: siGitlab,
  Docker: siDocker,
  Podman: siPodman,
  'Kubernetes (k3s)': siKubernetes,
  Nginx: siNginx,
  Traefik: siTraefikproxy,
  Linux: siLinux,
  ESP32: siEspressif,
  Arduino: siArduino,
  'Raspberry Pi': siRaspberrypi,
  'SAGE 300': siSage,
  'Cisco Meraki': siCisco,
  Kaspersky: siKaspersky,
}

/**
 * Brand colour, unless it would vanish on the page: near-black logos (Expo,
 * Ollama, pandas...) and near-white ones (Base UI) use the text colour
 * instead, so they read in both themes.
 */
export function brandColor(icon: SimpleIcon): string | undefined {
  const n = parseInt(icon.hex, 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luma < 0.18 || luma > 0.85 ? undefined : `#${icon.hex}`
}
