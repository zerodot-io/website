<!-- Made by scripts/sync-api-docs.mjs. Do not change this file by hand. -->

# Node types API

Routes to read node types and to search node packages.

## List node types

```http
GET /api/v1/node-types
```

Answer: `200`. Fields: `items`.

## Search node packages

```http
GET /api/v1/node-catalog
```

This request searches the main catalog and all community registries of the instance. It installs nothing. Only an instance admin can install a package, with the `installUrl`. A package name shows only one time. The main catalog has priority.

**Query parameters**

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `query` | string | No | Words to search for. If empty, the answer has the first 20 packages. Maximum length: 200. |

Answer: `200`. Fields: `packages`, `total`, `failed`, `installEnabled`, `communityEnabled`.

## Get a node type with the JSON Schema of its config

```http
GET /api/v1/node-types/{type}
```

**Path parameters**

| Name | Type | Required | Notes |
| --- | --- | --- | --- |
| `type` | string | Yes |  |

Answer: `200`. Fields: `type`, `label`, `category`, `ports`, `defaultConfig`, `credentialTypes`, `credentialRules`, `configSchema`.
