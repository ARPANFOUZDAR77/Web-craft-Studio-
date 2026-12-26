export type FieldType =
  | 'text'
  | 'textarea'
  | 'date'
  | 'time'
  | 'number'
  | 'email'
  | 'url'
  | 'color'
  | 'image'
  | 'select'
  | 'checkbox'
  | 'repeatable'
  | 'social';

export interface FieldCondition {
  field: string;
  equals: string | boolean | number;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface FieldDefinition {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  default?: unknown;
  placeholder?: string;
  helpText?: string;
  section?: string;
  options?: SelectOption[];
  min?: number;
  max?: number;
  condition?: FieldCondition;
  /** Schema for items inside a repeatable field */
  itemFields?: FieldDefinition[];
  itemLabel?: string;
}

export type DesignStyle =
  | 'editorial'
  | 'minimal'
  | 'bold'
  | 'classic'
  | 'dark'
  | 'warm';

export type LayoutType =
  | 'single-page'
  | 'split-hero'
  | 'gallery-grid'
  | 'centered'
  | 'magazine';

export interface TemplateSectionMeta {
  id: string;
  label: string;
  description?: string;
  optional?: boolean;
  defaultEnabled?: boolean;
  layouts?: SelectOption[];
  defaultLayout?: string;
}

export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  mutedTextColor: string;
  buttonTextColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: number;
  sectionSpacing: 'compact' | 'normal' | 'relaxed';
}

export interface SectionConfig {
  id: string;
  label: string;
  enabled: boolean;
  order: number;
  layout?: string;
  background?: 'default' | 'surface' | 'accent';
}

export interface TemplateManifest {
  id: string;
  name: string;
  category: string;
  description: string;
  version: string;
  addedAt: string;
  style: DesignStyle;
  layout: LayoutType;
  supportsSingleHtml: boolean;
  singleHtmlNote?: string;
  thumbnailPalette: {
    bg: string;
    surface: string;
    primary: string;
    accent: string;
    text: string;
  };
  thumbnailImage?: string;
  thumbnailPattern?: string;
  fields: FieldDefinition[];
  sections: TemplateSectionMeta[];
  features: string[];
  /** True when this template includes an interactive offline Three.js WebGL scene */
  threejs?: boolean;
  defaultTheme: ThemeSettings;
}

export interface TemplateFiles {
  html: string;
  css: string;
  js: string;
  /** Optional list of built-in local assets referenced by this template (e.g. "/src/assets/images/...") */
  assets?: string[];
}

export interface WebsiteTemplate {
  manifest: TemplateManifest;
  /** Generate structured HTML sections map or full HTML document */
  renderHtml: (ctx: TemplateRenderContext) => string;
  css: string;
  js: string;
  assets?: string[];
}

export interface StoredImage {
  id: string;
  name: string;
  mimeType: string;
  dataUrl: string;
  alt: string;
  size: number;
}

export type ProjectDataMap = Record<string, unknown>;

export type FormActionMode = 'demo' | 'mailto' | 'whatsapp' | 'endpoint' | 'external';

export interface FormActionConfig {
  mode: FormActionMode;
  email?: string;
  whatsapp?: string;
  endpointUrl?: string;
  externalUrl?: string;
  subject?: string;
  successMessage?: string;
}

export interface ProjectRecord {
  id: string;
  name: string;
  templateId: string;
  templateVersion: string;
  category: string;
  data: ProjectDataMap;
  theme: ThemeSettings;
  sections: SectionConfig[];
  images: Record<string, StoredImage>;
  formConfig?: FormActionConfig;
  siteTitle?: string;
  siteDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateRenderContext {
  data: ProjectDataMap;
  theme: ThemeSettings;
  sections: SectionConfig[];
  images: Record<string, StoredImage>;
  /** True during live preview inside the studio; false during export */
  isPreview: boolean;
  /** Map from asset key / image id / original path to resolved export or preview URL */
  resolveImage: (value: unknown, fallback?: string) => string;
  /** Site title & meta description */
  siteTitle: string;
  siteDescription: string;
  /** Active section order helpers */
  isSectionEnabled: (id: string) => boolean;
  sectionOrder: (id: string) => number;
  sectionLayout: (id: string) => string;
  sectionBgClass: (id: string) => string;
  escapeHtml: (value: unknown) => string;
  escapeAttr: (value: unknown) => string;
  safeUrl: (value: unknown) => string;
}

export interface CategoryMeta {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface ExportValidationIssue {
  level: 'error' | 'warning';
  code: string;
  message: string;
}

export interface ExportValidationReport {
  valid: boolean;
  issues: ExportValidationIssue[];
  assetCount: number;
  unresolvedPlaceholders: string[];
  requiredMissing: string[];
}

export type PreviewViewport = 'desktop' | 'tablet' | 'mobile';

export type AppPage =
  | 'dashboard'
  | 'templates'
  | 'preview'
  | 'projects'
  | 'editor'
  | 'settings';
