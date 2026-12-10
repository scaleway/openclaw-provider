# Scaleway Provider for OpenClaw

[Scaleway Generative APIs](https://www.scaleway.com/en/docs/generative-apis/) is
a fully managed inference service hosting frontier and open-weight models from
European data centers, behind an OpenAI-compatible API. This plugin adds it to
OpenClaw as a first-class provider: store credentials through normal model
auth, and use model refs like `scaleway/glm-5.3`.

Maintained by Scaleway.

| Property      | Value                                    |
| ------------- | ---------------------------------------- |
| Provider id   | `scaleway`                               |
| Package       | `@scaleway/openclaw-provider`             |
| Auth env var  | `SCW_SECRET_KEY`                          |
| API           | OpenAI-compatible (`openai-completions`) |
| Base URL      | `https://api.scaleway.ai/v1`             |
| Default model | `scaleway/glm-5.3`                       |

## Install

```bash
openclaw plugins install @scaleway/openclaw-provider
openclaw gateway restart
```

## Setup

Create an IAM API key in the
[Scaleway console](https://www.scaleway.com/en/docs/iam/credentials/create-api-keys/),
then run:

```bash
openclaw onboard --auth-choice scaleway-api-key
```

For scripted or CI installs, pass everything on the command line:

```bash
openclaw onboard --non-interactive --accept-risk --skip-health \
  --auth-choice scaleway-api-key \
  --scaleway-api-key "$SCW_SECRET_KEY"
```

Or set the key in the environment instead:

```bash
export SCW_SECRET_KEY="<your-scaleway-secret-key>" # pragma: allowlist secret
```

By default, requests run on your Scaleway default Project. To run them on a
specific Project (for example, to track billing separately), set the provider
base URL to `https://api.scaleway.ai/<project-id>/v1` in
`models.providers.scaleway` configuration.

## Models

The plugin lists the models your account can call live from
`https://api.scaleway.ai/v1`, so new Scaleway models appear without a plugin
upgrade. The catalog seeds commonly available Serverless route ids:

| Model ref                           | Input              | Context | Max output |
| ----------------------------------- | ------------------ | ------- | ---------- |
| `scaleway/glm-5.3`                  | text               | 256,000 | 16,384     |
| `scaleway/deepseek-v4.1-flash-1017` | text + image       | 256,000 | 32,768     |
| `scaleway/qwen3.8-27b`              | text + image       | 262,144 | 32,768     |
| `scaleway/qwen3.5-397b-a17b`        | text, image, video | 256,000 | 16,384     |
| `scaleway/gemma-4-26b-a4b-it`       | text + image       | 256,000 | 32,768     |
| `scaleway/gpt-oss-120b`             | text               | 128,000 | 32,768     |
| `scaleway/mistral-medium-3.5-128b`  | text + image       | 180,000 | 16,384     |

List what the configured provider reports in your environment:

```bash
openclaw models list --provider scaleway
```

## Troubleshooting

- `401` or `403`: check that `SCW_SECRET_KEY` is set for the process running
  OpenClaw, or re-run onboarding to store the key in the provider auth profile.
- Unknown model errors: confirm the model exists in your Scaleway account and
  use the full `scaleway/<model-id>` ref shown by
  `openclaw models list --provider scaleway`.
- Project routing errors: verify the Project id in a custom
  `https://api.scaleway.ai/<project-id>/v1` base URL matches a Project your API
  key can access.

## Development

Requires Node 24.22.1+ (or 26.12.1+) and npm.

```bash
npm install
npm run typecheck
npm test
npm run build
```

Prove the package shape users will install before publishing:

```bash
npm pack --pack-destination /tmp
openclaw plugins install npm-pack:/tmp/scaleway-openclaw-provider-1.0.0.tgz --force
openclaw plugins inspect scaleway --runtime --json
```

Publishing (maintainers): from a clean checkout, run `npm run build`, then
`clawhub package validate .` followed by `clawhub package publish .`.
