# Automation Boundaries and Human Gates

## Tasks the assistant can perform when the relevant connection and permissions are available

- inspect approved project context and repository files;
- search connected Dropbox content and inspect accessible assets;
- write and revise source files and documentation in authorized repositories;
- create commits and branches;
- configure GitHub Actions checks;
- inspect workflow results and logs;
- fix code issues and rerun available checks;
- prepare HTML deliverables and Android build configuration when the project supports it.

## Tasks that are not automatic guarantees

- Dropbox does not guarantee that suitable assets exist or that they are licensed for redistribution.
- GitHub Actions does not automatically create a full game or provide a continuously running multiplayer backend.
- A successful static check does not prove a game is playable.
- An emulator or automated browser check does not fully replace testing on the physical Tecno Spark 40.
- An assistant cannot truthfully claim continuous background work after a conversation has ended unless a configured automation actually performs a scheduled task.
- Online multiplayer requires hosting and operational services beyond a source-code repository.

## Human approval gates

Ask the user when:
- a new creative or gameplay decision changes approved scope;
- asset rights are unclear and cannot be resolved from available metadata;
- a paid service, account, secret, or external hosting choice is required;
- a physical-device test is necessary;
- a release or public distribution action needs explicit authorization.

## Credentials

Never commit passwords, API tokens, private keys, signing keys, or production secrets. Use repository or environment secrets only when the user has explicitly configured the relevant service and the workflow requires them.
