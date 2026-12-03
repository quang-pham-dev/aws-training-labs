# API Gateway (HTTP vs REST API) Integration with Lambda

> **AWS Training · Week 04 / Day 19** · 60 minutes · Compute and serverless
> [Week overview](../README.md) · [Previous: Day 18](../day-18/day-18-notes.md) · [Interactive exercise](day-19.html)

## Learning outcomes

- [ ] Select HTTP versus REST API from required capabilities.
- [ ] Recognize v2 event and explicit proxy response contracts.
- [ ] Test malformed requests and response mapping locally.

## 60-minute learning plan

| Time | Activity | Evidence |
|---|---|---|
| 00–15 | Concepts | Explain the three outcomes |
| 15–35 | Local hands-on | Request/decision/timing worksheet |
| 35–45 | Learner drawing | Your acceptance checklist |
| 45–55 | Verification | Expected versus observed results |
| 55–60 | Quiz | At least 4/5 with explanations |

## Safety and cost boundary

**Required path: local-only, synthetic, zero cloud spend.** No AWS account, credentials, SDK, login, dependency installation or live resources are required. Use an editor, browser and Node.js >=22.18 for the TypeScript exercises. `ap-southeast-1` is a design reference only. Do not enter secrets, real account IDs or customer data. Architecture drawings are learner-owned.

**Optional live EC2/Lambda/API Gateway work is potentially billable and outside the required procedure.** EC2 compute, EBS volumes/snapshots, public IPv4, transfer and any load balancer/NAT can incur charges. Lambda requests, duration, provisioned concurrency and logs can incur charges; API Gateway requests, transfer and optional REST caching have separate costs. Credits/free allowances and budget alerts do not guarantee zero spend. Before separately authorized live work, verify account/role identity, Region, least-privilege permissions, current service/runtime availability, quotas, pricing, budget, expiry and cleanup owner. Never put private keys or credentials in user data or notes.

**Cleanup boundary:** local work needs only quiz reset and removal of your disposable scratch files. For any separately authorized live variant, stop traffic/event sources and provisioned concurrency; remove only dedicated API stages/routes/integrations/custom-domain mappings and Lambda versions/aliases/functions after dependency review. Terminate only approved lab instances; stopping EC2 does not remove EBS or IPv4 charges. Review retained volumes, snapshots, addresses, log groups and dedicated IAM resources individually; preserve shared data/roles and verify residual billing. No cleanup command is executed by this lesson.

## Focused concepts and trade-offs

HTTP APIs offer a smaller feature surface and are generally priced lower; REST APIs support additional API-management capabilities. Compare concrete requirements such as private API endpoints, request validation, usage plans/per-client throttling, caching and WAF support against current documentation. An API key is not user authentication. Authorization, CORS, throttling and integration permissions need explicit design in either product.

HTTP API Lambda integrations support payload versions 1.0 and 2.0; REST API proxy events use a different shape. Select and pin a contract rather than reading `httpMethod` from a v2 event. In v2, method is under requestContext.http.method and rawPath differs from mapped paths. Multi-value/cookie behavior also differs. The shared example deliberately accepts a tiny plain-text JSON v2 subset, rejects base64, and returns explicit statusCode/headers/body/isBase64Encoded. It is not a complete API Gateway type definition or production HTTP adapter.

A rejected request can be an application 400 while a thrown/malformed integration response can become a gateway failure. Integration invocation permission and execution-role access to downstream services are separate grants. The local example performs no authentication and must not be exposed as a public production endpoint. Real auth, trusted tenant context, input byte limits, CORS, request IDs, observability and failure mapping need separate runtime integration.

## Required local hands-on

Shared artifact: [local TypeScript handler](../examples/local-handler.ts). Run commands from repository root. Use only synthetic invoice data.

1. Build a capability table: simple invoice API without advanced management needs; partner API requiring usage plans and request validation; internal API requiring a private endpoint. Propose HTTP or REST and verify each requirement against the official comparison. Record cost drivers without prices.
2. Import `createLocalEnvironment` and `syntheticRequest` in local scratch code. Call `.handler(syntheticRequest())`: expect 200, application/json, a string body containing totalCents 1500, and isBase64Encoded false. This is an in-process event test; no HTTP listener is started.
3. Change body to `{` → 400; rawPath to `/other` → 404; method to GET → 405; body to more than 4096 characters → 413; version to 1.0 or isBase64Encoded to true → 400. Explain that the cap is a training character limit, not AWS payload quota or byte protection.
4. Draft a REST-v1-to-domain mapping worksheet: httpMethod/path vs v2 method/rawPath; multi-value fields/cookies; error responses. Do not pass a v1 event into the v2 seam and assume compatibility.
5. Draw an authorization review table separating caller authentication, API-to-Lambda invoke permission and Lambda-to-dependency execution role. Neither the local success nor a correct quiz grants any of them.

## Learner-owned architecture practice

Draw this yourself on paper or in your own tool; no architecture diagram is supplied.

- [ ] Draw caller, authorizer boundary, route, Lambda adapter and service yourself.
- [ ] Pin payload version and response serialization; distinguish gateway and application errors.
- [ ] Label invoke permission, execution role, CORS and request validation owners.

## Verification and expected evidence

Record each status and parse response.body as JSON. Verify format and route/method failures; the common smoke covers success, malformed JSON, 404 and 405, while your scratch calls cover the other cases. No real HTTP, API Gateway mapping, authorization, CORS or permission behavior is verified.

```sh
node --experimental-strip-types --input-type=module -e 'import("./labs/week-04-lambda/examples/local-handler.ts").then(m=>m.runLocalChecks()).then(console.log)'
node scripts/check-curriculum.mjs
```

Expected smoke output: `PASS: local request contract, bootstrap reuse/retry and synthetic timing 35/5 ms; no AWS calls`. Native Node strips types; it does not type-check. With an existing TypeScript compiler, also run `tsc --noEmit --strict --target ES2022 --module nodenext labs/week-04-lambda/examples/local-handler.ts`. Install no dependencies. During staged curriculum implementation, later-week missing files can keep the overall checker red; retain the exact next-day target.

Open [day-19.html](day-19.html). Try incomplete submission; answer all five; review every explanation. Reload to confirm checklist, answers and score restore; reset only this day. Storage key: `aws-training-week04-day19`. If local-file storage is blocked or corrupt, the quiz reports an in-memory fallback. Preserve your reasoning in a private worksheet if needed.

## Definition of done

- [ ] Complete the local exercise and explain expected versus observed results.
- [ ] Draw your own architecture using this day's checklist.
- [ ] Score at least 4/5 and explain corrections.
- [ ] Explain optional EC2/Lambda/API Gateway charges and cleanup ownership.
- [ ] Separate local/static evidence from unverified AWS and Nest runtime behavior.

## Key takeaways

Choose API capabilities before a product. Versioned transport mapping and explicit responses keep business logic portable.

## Official references

- [HTTP versus REST API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)
- [HTTP API Lambda payload/response](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html)
- [API Gateway pricing](https://aws.amazon.com/api-gateway/pricing/)

Revalidate pricing, quotas, runtime support, API capabilities, Region availability and console labels before separately authorized live work. References do not authorize deployment.

## Next lesson

[Next: Day 20 — Serverless NestJS / TypeScript Microservice](../day-20/day-20-notes.md) · [Week overview](../README.md)
