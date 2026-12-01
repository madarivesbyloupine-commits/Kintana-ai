export type WorkspaceModule = 'chat' | 'video' | 'apps' | 'tools' | 'deploy' | 'billing';

export type ChatPersona = 'chatgpt' | 'claude' | 'grok';

export type WebSearchMode = 'auto' | 'always' | 'off';

export type ChatLanguage =
  | 'auto'
  | 'fr'
  | 'mg'
  | 'en'
  | 'es'
  | 'ar'
  | 'zh'
  | 'de'
  | 'pt'
  | 'ja';

export interface ChatAttachment {
  name: string;
  mimeType: string;
  base64: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  persona?: ChatPersona;
  createdAt: number;
  attachmentName?: string;
  sources?: GroundingSource[];
  searchQueries?: string[];
  webGrounded?: boolean;
}

export interface ChatThread {
  id: string;
  title: string;
  persona: ChatPersona;
  language: ChatLanguage;
  messages: ChatMessage[];
  updatedAt: number;
}

export type VideoStyle = 'cinematique' | 'anime' | 'minimaliste' | 'documentaire';
export type VideoAspectRatio = '16:9' | '9:16';
export type SceneVisualType = 'particles' | 'waves' | 'geometric' | 'horizon' | 'typography';
export type CameraMotion = 'zoom-in' | 'pan-left' | 'pan-right' | 'orbit';
export type VideoSceneTransition = 'fade' | 'slide' | 'zoom' | 'none';

export interface VideoScene {
  id: string;
  title: string;
  subtitle: string;
  kineticHeadline: string;
  durationSec: number;
  visualType: SceneVisualType;
  cameraMotion: CameraMotion;
  transition?: VideoSceneTransition;
  imageDataUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  tempo: 'lent' | 'modere' | 'dynamique';
}

export interface VideoProject {
  id: string;
  title: string;
  prompt: string;
  style: VideoStyle;
  aspectRatio: VideoAspectRatio;
  totalDurationSec: number;
  scenes: VideoScene[];
  createdAt: number;
}

export type AppFramework = 'html-tailwind' | 'react-cdn';

export interface GeneratedAppFile {
  path: string;
  language: string;
  content: string;
}

export interface GeneratedAppProject {
  id: string;
  appName: string;
  description: string;
  prompt: string;
  framework: AppFramework;
  files: GeneratedAppFile[];
  previewHtml: string;
  createdAt: number;
}

export type PaymentMethodId =
  | 'mvola'
  | 'airtel_money'
  | 'orange_money'
  | 'carte_bancaire'
  | 'paypal';

export type PlanTierId = 'discovery' | 'starter' | 'pro' | 'studio';

export interface SubscriptionPlan {
  id: PlanTierId;
  name: string;
  audience: string;
  priceMGA: number;
  priceEUR: number;
  creditsPerMonth: number;
  features: string[];
}

export interface PaymentProviderStatus {
  mvolaApiConnected: boolean;
  airtelApiConnected: boolean;
  orangeApiConnected: boolean;
  mode: 'manual_verification' | 'api_connected';
}

export interface ServerLogEntry {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  route: string;
  statusCode: number;
  message: string;
}

export interface PaymentTransaction {
  id: string;
  reference: string;
  planId: PlanTierId;
  planName: string;
  method: PaymentMethodId;
  methodLabel: string;
  amountMGA: number;
  amountEUR: number;
  accountMasked: string;
  operatorRef?: string;
  status: 'valide' | 'en_attente' | 'refuse';
  ussdCode?: string;
  ussdInstruction?: string;
  createdAt: string;
}

export interface MerchantPaymentSettings {
  adminEmail: string;
  holderName: string;
  mvolaNumber: string;
  airtelNumber?: string;
  orangeNumber?: string;
}

export interface MobileMoneyPaymentRequest {
  id: string;
  reference: string;
  buyerUid: string;
  buyerName: string;
  buyerEmail?: string;
  planId: PlanTierId;
  planName: string;
  creditsToAdd: number;
  method: 'mvola' | 'airtel_money' | 'orange_money';
  methodLabel: string;
  senderPhone: string;
  merchantNumber: string;
  operatorRef: string;
  amountMGA: number;
  amountEUR: number;
  status: 'en_attente' | 'valide' | 'refuse';
  adminNote?: string;
  createdAtMs: number;
}

export type ResponseSpeed = 'fast' | 'balanced' | 'deep';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppSettings {
  defaultPersona: ChatPersona;
  responseSpeed: ResponseSpeed;
  defaultLanguage: ChatLanguage;
  webSearchMode: WebSearchMode;
  webSearchByDefault?: boolean;
  autoSpeakReplies: boolean;
}

export interface PayoutConfig {
  method: PaymentMethodId;
  destinationMasked: string;
  holderName: string;
  updatedAt: string;
}

export interface PayoutRecord {
  id: string;
  reference: string;
  methodLabel: string;
  destinationMasked: string;
  amountMGA: number;
  amountEUR: number;
  status: 'enregistre_manuel';
  note?: string;
  createdAt: string;
}

export const FREE_CHAT_RESET_HOURS = 12;
export const FREE_CHAT_WINDOW_MS = FREE_CHAT_RESET_HOURS * 60 * 60 * 1000;
export const FREE_CHAT_QUOTA_PER_12H = 10;
export const FREE_DISCUSSION_LIMIT = FREE_CHAT_QUOTA_PER_12H;
export const ADMIN_EMAIL = 'asaenligne1640@gmail.com';
export const ADMIN_MVOLA_NUMBER = '0382830494';

export function formatChatResetCountdown(msRemaining: number): string {
  const safeMs = Math.max(0, msRemaining);
  const totalMinutes = Math.ceil(safeMs / 60000);
  if (totalMinutes <= 1) return '1 min';
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  if (minutes === 0) return `${hours} h`;
  return `${hours} h ${String(minutes).padStart(2, '0')} min`;
}

export interface DevicePermissions {
  phoneAccessAccepted: boolean;
  mvolaConsentAccepted: boolean;
  microphoneAccepted: boolean;
  consentUpdatedAt?: number;
}

export interface UserAccountProfile {
  uid: string;
  displayName: string;
  username: string;
  role: 'user' | 'admin';
  planId: 'free' | PlanTierId;
  planName: string;
  credits: number;
  freeDiscussionsUsed?: number;
  freeWindowStartedAtMs?: number;
  preferredLanguage?: ChatLanguage;
  email?: string;
  phone?: string;
  phoneAccessAccepted?: boolean;
  mvolaConsentAccepted?: boolean;
}

export interface PublishedSiteRecord {
  slug: string;
  kintanaDomain: string;
  customDomain?: string;
  ownerUid?: string;
  appName: string;
  description?: string;
  previewHtml: string;
  isPrivateDomain: boolean;
  playPackageId?: string;
  liveUrl: string;
  updatedAt: string | number;
}
