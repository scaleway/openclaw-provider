# Changelog

## 1.0.1 — 2026-12-11

- Rename the plugin display name to "OpenClaw Scaleway Provider". No functional
  change: plugin id, package name, provider id, and model refs are unchanged.

## 1.0.0 — 2026-12-10

Initial release.

- Scaleway Generative APIs provider plugin for OpenClaw
- API-key onboarding (`scaleway-api-key` auth choice, `SCW_SECRET_KEY` env var)
- Live model discovery from `https://api.scaleway.ai/v1/models` with a static
  catalog seed for pricing, context windows, and thinking-level metadata
- Default model `scaleway/glm-5.3`
- Project-scoped base URL support (`https://api.scaleway.ai/<project-id>/v1`)
