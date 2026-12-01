# Metactic AI integration context

- This fork is part of the Metactic AI project. MT = Metactic AI, CD = Casdoor, LC = LibreChat.
- Development and runtime use WSL2 ubuntu02. Keep repositories under /home/alex/projects and run every Git operation with Linux Git inside ubuntu02, never Windows Git or a Windows-drive checkout.
- Standing user instruction (2026-12-01): default project model calls, including LC integration/development tests, use MT model `deepseek` (DeepSeek Flash), service `deepseek-official`, upstream `deepseek-flash`, at `https://api.deepseek.com`. This explicitly supersedes the former ubuntu02-only inference/llama.cpp default; development, deployment, client runtime and Git remain in ubuntu02.
- Use the existing MT model configuration/gateway and server-side credentials; never expose API keys in prompts, source, AGENTS.md or logs. Respect explicitly requested alternatives. If DeepSeek is unavailable or rejects a request, report it without silently switching to Qwen/llama.cpp, Ollama, Windows or ubuntu01. For an explicitly selected local model, verify actual process/distribution/endpoint; localhost reachability alone is insufficient. Do not install/start/load another local model solely for a test without explicit authorization.
- Preserve repository-specific development rules. Remind the user to commit/push accepted independent features, but do not commit or push without the user's instruction.

# Authoritative design documentation

- The user approved the new Notion `metactic-ai` knowledge root on 2026-11-29. It is the sole authoritative project documentation entry: https://app.notion.com/p/4276cb1758e581d1af40c16111d3d2ce
- Always fetch this root first and navigate its actual child pages to retrieve current requirements, architecture, implementation constraints, or project context. Save future project documentation under the appropriate child of this root.
- The former `Local AI Proj` root is retired. Do not fetch its old page URLs or use historical chats, local design copies, or `99 History` as current requirements. If Notion is unavailable or the effective version is ambiguous, report the gap rather than silently falling back.
- Distinguish confirmed specifications, technical designs, research proposals, implementation evidence, and historical records; current effective decisions take precedence over edit timestamps.
- Root sections: 01 Research and product direction; 02 Product requirements and planning; 03 Architecture and shared design; 04 Development, deployment and operations; 05 Pilots and delivery; 99 History and implementation records.
- Current module catalogue: https://app.notion.com/p/4276cb1758e5819487cec02372b43592
- Organization and accounts specification: https://app.notion.com/p/4276cb1758e58165b445d05861763ec0
- Authentication and real-time access: https://app.notion.com/p/4276cb1758e58183af24d707472cb594
- Notion owns requirements and design; GitHub Issues/Project owns tasks, defects, dependencies and acceptance progress. Local previews are sample interfaces, not proof of deployed integration.

# Mandatory module development and bug-fix workflow

- Standing user instruction (2026-11-29): every module/subfeature development and bug fix must proactively update GitHub and Notion as part of completion, without waiting for a reminder. Task authorization includes this necessary tracking and documentation maintenance.
- Before coding, fetch the approved metactic-ai Notion root and relevant effective specifications. Reuse or create the appropriate GitHub Issue, add it to the Project, and record scope, acceptance criteria, priority and dependencies. Use parent/sub-issues for modules; bugs need environment/version, reproducible steps, expected versus actual behavior and impact.
- For new or changed behavior, update effective Notion requirements/design before implementation. For a bug against an existing requirement, preserve that requirement; record unresolved conflicts or missing decisions rather than inventing business rules.
- Set work to In progress when starting. Maintain meaningful progress, blockers, scope changes and cross-repository dependencies in GitHub; update Notion when requirements/design change, without duplicating daily board status across documents.
- Before delivery, run appropriate checks and review; record implementation/version, results, evidence, unverified areas and remaining risks in Issue/PR. Update the necessary Notion specification, technical design, operating instructions or concise implementation/fix record. A bug with unchanged behavior requires a fix record, not an invented requirement change.
- Move to Awaiting acceptance first; mark Done and close only after acceptance criteria pass. A merge, simulated test or local demo does not by itself prove real integration or production acceptance. Track independent newly found defects separately and link them.
- Completion reports must include code and verification outcomes plus GitHub and Notion updates. If either platform is unavailable, report the unsynchronized work and do not claim the documentation loop is complete.
- This instruction does not authorize unconfirmed business decisions or automatic Git commits/pushes. Retain the existing commit/push reminder and explicit-user-instruction rule.

# Open-source customization records

- Every independent change to an external open-source project must have its own record under the approved Notion directory https://app.notion.com/p/4276cb1758e5813ba580c05b53bacb12 (04 Development, deployment and operations / Open-source customizations and upgrade compatibility).
- Record all added/modified/deleted files and integration points, exact baseline, reason, configuration, tests, upgrade risks, reapplication and rollback; include uncommitted work. Keep one evolving record per customization and a separate compatibility record for each upgrade. Do not claim a clean merge proves compatibility.
- Maintain the index as part of delivery. Documentation and tracking authorization does not authorize automatic Git commits or pushes.
