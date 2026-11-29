# Metactic AI integration context

- This fork is part of the Metactic AI project. MT = Metactic AI, CD = Casdoor, LC = LibreChat.
- Development and runtime use WSL2 ubuntu02. Keep repositories under /home/alex/projects and run every Git operation with Linux Git inside ubuntu02, never Windows Git or a Windows-drive checkout.
- All model requests must use existing services confirmed to belong to ubuntu02, preferably its existing llama.cpp. Verify actual process, distribution and endpoint; do not silently use another distribution/Windows/Ollama or install/start/load a model for testing.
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
