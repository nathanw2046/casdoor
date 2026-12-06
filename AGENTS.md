# Metactic AI integration context

- This fork is part of the Metactic AI project. MT = Metactic AI, CD = Casdoor, LC = LibreChat.
- Development and runtime use WSL2 ubuntu02. Keep repositories under /home/alex/projects and run every Git operation with Linux Git inside ubuntu02, never Windows Git or a Windows-drive checkout.
- Standing user instruction (2026-12-01): default project model calls, including LC integration/development tests, use MT model `deepseek` (DeepSeek Flash), service `deepseek-official`, upstream `deepseek-flash`, at `https://api.deepseek.com`. This explicitly supersedes the former ubuntu02-only inference/llama.cpp default; development, deployment, client runtime and Git remain in ubuntu02.
- Use the existing MT model configuration/gateway and server-side credentials; never expose API keys in prompts, source, AGENTS.md or logs. Respect explicitly requested alternatives. If DeepSeek is unavailable or rejects a request, report it without silently switching to Qwen/llama.cpp, Ollama, Windows or ubuntu01. For an explicitly selected local model, verify actual process/distribution/endpoint; localhost reachability alone is insufficient. Do not install/start/load another local model solely for a test without explicit authorization.
- Preserve repository-specific development rules. Remind the user to commit/push accepted independent features, but do not commit or push without the user's instruction.

# Authoritative design documentation

- Standing user instruction (2026-12-06): the cross-repository docs repository `metactic-docs` (`/home/alex/projects/metactic-docs`, GitHub `nathanw2046/metactic-docs`, private) is the sole authoritative project documentation entry. It replaces the Notion `metactic-ai` root used from 2026-11-29 to 2026-12-06.
- Read `metactic-docs/README.md` and `metactic-docs/AGENTS.md` first, then the relevant directory: `00-overview/`, `01-requirements/` (module catalogue `01-requirements/管理控制台-导航与总览.md`; organization and accounts `01-requirements/02-组织与账号.md`), `02-design-and-impl/` (authentication and real-time access `02-design-and-impl/认证会话与实时准入.md`), `03-tools/`, `04-deployment/`, `05-demo/`. `90-drafts/` holds drafts, research and discussions and is never a current requirement.
- Only `status: effective` documents in `00-overview/` to `05-demo/` are current rules. Follow `metactic-docs/AGENTS.md` for placement, frontmatter and the no-daily-logs rule, and run `python3 -I scripts/check_docs.py` there before committing documentation.
- The Notion `metactic-ai` root is frozen as a read-only archive. Do not write new project documentation to Notion; consult it only to trace history through a document's `source_notion`. The former `Local AI Proj` root remains retired. If metactic-docs is missing something or the effective version is ambiguous, report the gap instead of silently falling back to Notion, historical chats or local copies.
- Distinguish confirmed specifications, technical designs, research proposals, implementation evidence and historical records; current effective decisions take precedence over edit timestamps.
- metactic-docs owns requirements and design; GitHub Issues/Project owns tasks, defects, dependencies and acceptance progress. Local previews are sample interfaces, not proof of deployed integration.

# Mandatory module development and bug-fix workflow

- Standing user instruction (2026-11-29): every module/subfeature development and bug fix must proactively update GitHub and metactic-docs as part of completion, without waiting for a reminder. Task authorization includes this necessary tracking and documentation maintenance.
- Before coding, read metactic-docs (`README.md`, `AGENTS.md`) and the relevant effective specifications. Reuse or create the appropriate GitHub Issue, add it to the Project, and record scope, acceptance criteria, priority and dependencies. Use parent/sub-issues for modules; bugs need environment/version, reproducible steps, expected versus actual behavior and impact.
- For new or changed behavior, update effective metactic-docs requirements/design before implementation. For a bug against an existing requirement, preserve that requirement; record unresolved conflicts or missing decisions rather than inventing business rules.
- Set work to In progress when starting. Maintain meaningful progress, blockers, scope changes and cross-repository dependencies in GitHub; update metactic-docs when requirements/design change, without duplicating daily board status across documents.
- Before delivery, run appropriate checks and review; record implementation/version, results, evidence, unverified areas and remaining risks in Issue/PR. Update the necessary metactic-docs specification, technical design, operating instructions or concise implementation/fix record. A bug with unchanged behavior requires a fix record, not an invented requirement change.
- Move to Awaiting acceptance first; mark Done and close only after acceptance criteria pass. A merge, simulated test or local demo does not by itself prove real integration or production acceptance. Track independent newly found defects separately and link them.
- Completion reports must include code and verification outcomes plus GitHub and metactic-docs updates. If either platform is unavailable, report the unsynchronized work and do not claim the documentation loop is complete.
- This instruction does not authorize unconfirmed business decisions or automatic Git commits/pushes. Retain the existing commit/push reminder and explicit-user-instruction rule.

# Open-source customization records

- Every independent change to an external open-source project must have its own record in `metactic-docs/02-design-and-impl/opensource-customizations/` (`LibreChat定制总览.md`, `Casdoor定制总览.md`; upgrade checks in `升级兼容检查清单.md`), one section per customization.
- Record all added/modified/deleted files and integration points, exact baseline, reason, configuration, tests, upgrade risks, reapplication and rollback; include uncommitted work. Keep one evolving record per customization and a separate compatibility record for each upgrade. Do not claim a clean merge proves compatibility.
- Maintain the index as part of delivery. Documentation and tracking authorization does not authorize automatic Git commits or pushes.
