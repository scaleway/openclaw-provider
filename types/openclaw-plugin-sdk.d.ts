/**
 * Type declarations for published `openclaw` plugin-sdk subpaths that ship as
 * JavaScript only in the host package. The runtime modules exist and are
 * exported by `openclaw`; these declarations restore the compiler surface used
 * by this plugin until the host ships its own declarations. Keep the shapes in
 * sync with the openclaw source when the host version in devDependencies is
 * bumped.
 *
 * This file is a global ambient script: no top-level imports or exports.
 */

declare module "openclaw/plugin-sdk/provider-catalog-shared" {
  import type { ModelCatalogEntry } from "openclaw/plugin-sdk/agent-runtime";
  import type { OpenClawConfig } from "openclaw/plugin-sdk/plugin-entry";

  export function readConfiguredProviderCatalogEntries(params: {
    config?: OpenClawConfig;
    providerId: string;
    publishedProviderId?: string;
  }): ModelCatalogEntry[];
}

declare module "openclaw/plugin-sdk/provider-model-shared" {
  import type {
    ProviderReplayPolicy,
    ProviderReplayPolicyContext,
  } from "openclaw/plugin-sdk/plugin-entry";

  export function buildProviderReplayFamilyHooks(options: {
    family: "openai-compatible";
    sanitizeToolCallIds?: boolean;
    dropReasoningFromHistory?: boolean;
  }): {
    buildReplayPolicy: (ctx: ProviderReplayPolicyContext) => ProviderReplayPolicy;
  };
}

declare module "openclaw/plugin-sdk/provider-tools" {
  import type {
    AnyAgentTool,
    ProviderNormalizeToolSchemasContext,
    ProviderToolSchemaDiagnostic,
  } from "openclaw/plugin-sdk/plugin-entry";

  export function buildProviderToolCompatFamilyHooks(
    family: "deepseek" | "gemini" | "llamacpp-gbnf" | "openai",
  ): {
    normalizeToolSchemas: (ctx: ProviderNormalizeToolSchemasContext) => AnyAgentTool[];
    inspectToolSchemas: (ctx: ProviderNormalizeToolSchemasContext) => ProviderToolSchemaDiagnostic[];
  };
}

declare module "openclaw/plugin-sdk/provider-catalog-live-runtime" {
  export function clearLiveCatalogCacheForTests(): void;
}

declare module "openclaw/plugin-sdk/provider-entry" {
  import type {
    OpenClawPluginApi,
    OpenClawPluginConfigSchema,
    OpenClawPluginDefinition,
    ProviderAuthMethod,
    ProviderCatalogContext,
    ProviderCatalogResult,
    ProviderPlugin,
  } from "openclaw/plugin-sdk/plugin-entry";

  export interface SingleProviderPluginManifestAuthChoice {
    provider: string;
    method: string;
    choiceId: string;
    choiceLabel: string;
    choiceHint?: string;
    groupId?: string;
    groupLabel?: string;
    groupHint?: string;
    optionKey: string;
    cliFlag: string;
    appGuidedSecret?: boolean;
    assistantPriority?: number;
    onboardingFeatured?: boolean;
    modelTarget?: string;
    assistantVisibility?: string;
    onboardingScopes?: string[];
  }

  export interface SingleProviderPluginManifest {
    setup?: {
      providers?: readonly { id: string; envVars?: readonly string[] }[];
    };
    providerAuthChoices?: readonly SingleProviderPluginManifestAuthChoice[];
    modelCatalog?: Record<string, unknown>;
  }

  export interface SingleProviderPluginDefinition
    extends Omit<
      ProviderPlugin,
      "id" | "label" | "docsPath" | "aliases" | "envVars" | "auth" | "catalog" | "staticCatalog"
    > {
    id?: string;
    label: string;
    docsPath: string;
    aliases?: string[];
    envVars?: string[];
    auth?: Record<string, unknown>[];
    manifestAuth?: {
      noteTitle?: string;
      noteMessage?: string;
      wizard?: false | Record<string, unknown>;
    };
    extraAuth?: ProviderAuthMethod[];
    catalog:
      | {
          buildProvider?: unknown;
          buildStaticProvider?: unknown;
          allowExplicitBaseUrl?: boolean;
          liveModelDiscovery?: true | Record<string, unknown>;
          discoveryMode?: "strict";
        }
      | {
          run: (ctx: ProviderCatalogContext) => Promise<ProviderCatalogResult | null>;
          staticRun?: (ctx: ProviderCatalogContext) => Promise<ProviderCatalogResult | null>;
          order?: string;
        };
  }

  export interface SingleProviderPluginOptions {
    id: string;
    name: string;
    description: string;
    manifest?: SingleProviderPluginManifest;
    kind?: OpenClawPluginDefinition["kind"];
    configSchema?: OpenClawPluginConfigSchema | (() => OpenClawPluginConfigSchema);
    provider?:
      | SingleProviderPluginDefinition
      | ((api: OpenClawPluginApi) => SingleProviderPluginDefinition);
    register?: (api: OpenClawPluginApi) => void;
  }

  export function defineSingleProviderPluginEntry(
    options: SingleProviderPluginOptions,
  ): OpenClawPluginDefinition;
}
