# Upgrade Plan: demo (20260524190057)

- **Generated**: 2026-05-24 19:00:57
- **HEAD Branch**: master
- **HEAD Commit ID**: N/A

## Available Tools

**JDKs**
- Java 25.0.3: C:\Program Files\Eclipse Adoptium\jdk-25.0.3.9-hotspot\bin
- Java 21: **<TO_BE_INSTALLED>** (required by steps 1, 3, 4)
- Java 17: not available (baseline will be skipped)

**Build Tools**
- Maven Wrapper: 3.9.15 (current version compatible with Java 21)
- System Maven: none found

> Note: You can add any specific guidelines or constraints for the upgrade process here if needed, bullet points are preferred.

## Options

- Working branch: appmod/java-upgrade-20260524190057
- Run tests before and after the upgrade: true

## Upgrade Goals

- Upgrade Java runtime target to the latest LTS version: Java 21

## Technology Stack

| Technology/Dependency    | Current | Min Compatible | Why Incompatible |
| ------------------------ | ------- | -------------- | ---------------------------------------------- |
| Java                     | 17      | 21             | User requested latest LTS runtime              |
| Spring Boot              | 4.0.6   | 4.0.6          | Current version already supports Java 21       |
| Maven Wrapper            | 3.9.15  | 3.9.0          | Compatible with Java 21                        |
| org.springframework.boot:spring-boot-starter-webmvc | 4.0.6 | 4.0.6 | No upgrade needed for runtime-only change     |

## Derived Upgrades

- `java.version` property must be upgraded from 17 to 21 in `pom.xml` because the requested target is Java 21.
- No Spring Boot or Maven wrapper upgrade is required because the current Spring Boot 4.0.6 and Maven Wrapper 3.9.15 already support Java 21.

## Impact Analysis

### Dependency Changes

| File | Dependency | Current | Action | Target | Reason |
|------|-----------|---------|--------|--------|--------|
| pom.xml | `java.version` | 17 | upgrade | 21 | User requested latest LTS Java runtime |

### Source Code Changes

| File | Location | Current | Required Change | Reason |
|------|----------|---------|----------------|--------|
| N/A | N/A | N/A | No source code changes required | Upgrade is limited to build/runtime target version |

### Configuration Changes

| File | Property/Setting | Current | Required Change | Reason |
|------|------------------|---------|----------------|--------|
| pom.xml | `<java.version>` | 17 | 21 | Target Java runtime upgrade |

### CI/CD Changes

- No CI/CD files were detected in the project root, so no dedicated pipeline updates are required as part of this upgrade.

### Risks & Warnings

- **Base JDK 17 not installed**: The current project runtime target is Java 17, but Java 17 is not available on the machine, so the baseline compilation/test step will be skipped.
  - Mitigation: install Java 21 for the upgrade path and validate the compiled project on the target runtime.
- **Build uses Java 25 only**: The system has JDK 25 installed, which is not the requested LTS target. Use Java 21 for verification after installation.
- **No initial Git commit**: The repository exists but has no initial commit, so version control branch creation and stashing are limited. Changes will still be tracked in the working tree and documented in the plan/progress.

## Upgrade Steps

- Step 1: Setup Environment
  - **Rationale**: Ensure the target Java 21 runtime is available before modifying the project. The Maven wrapper is already compatible, so only JDK installation is required.
  - **Changes to Make**: Install Java 21 if missing; verify `java -version` for JDK 21 and verify `./mvnw -v` works.
  - **Verification**: Use Java 21 to verify the environment and wrapper; expected result is successful version output.

- Step 2: Setup Baseline
  - **Rationale**: Establish current project status before upgrade. This step is necessary only if Java 17 is available.
  - **Changes to Make**: None if Java 17 is unavailable.
  - **Verification**: Skipped because Java 17 is not installed.

- Step 3: Upgrade Project Java Target
  - **Rationale**: Apply the requested runtime upgrade by changing the Maven build target from Java 17 to Java 21.
  - **Changes to Make**: Update `pom.xml` `<java.version>` from `17` to `21`.
  - **Verification**: Run `./mvnw clean test-compile -q` with JDK 21; expected result is successful compilation.

- Step 4: Final Validation
  - **Rationale**: Confirm the project builds and tests successfully on the new Java LTS runtime.
  - **Changes to Make**: None beyond the `java.version` update.
  - **Verification**: Run `./mvnw clean test -q` with JDK 21; expected result is all tests passing.
