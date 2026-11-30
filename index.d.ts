export interface LlmsLink {
  title: string;
  url: string;
  description?: string;
}

export interface LlmsSection {
  heading: string;
  links: LlmsLink[];
}

export interface LlmsTxtOptions {
  title: string;
  summary?: string;
  siteUrl?: string;
  filename?: string;
  sections?: LlmsSection[];
}

export function renderLlmsTxt(config: LlmsTxtOptions): string;
export default function astroLlmsTxtKit(options: LlmsTxtOptions): {
  name: string;
  hooks: Record<string, (...args: any[]) => void>;
};
