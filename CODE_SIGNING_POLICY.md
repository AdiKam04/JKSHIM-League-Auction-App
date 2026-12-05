# Code Signing Policy – Cricket League Auction

**Project:** Cricket League Auction  
**Repository:** https://github.com/AdiKam04/JKSHIM-League-Auction-App  
**Maintainer:** Aditya Kamath  
**Licence:** MIT

## 1. Project Ownership

Cricket League Auction is an open-source desktop application maintained by Aditya Kamath.

The maintainer is responsible for source-code changes, release preparation, dependency management and distribution.

## 2. Release Approval

Aditya Kamath is the sole project maintainer and the only person authorised to approve official application releases and code-signing requests.

Signing is restricted to approved release builds produced through the project's GitHub Actions workflow.

## 3. Build Environment

Official releases are built using GitHub-hosted GitHub Actions runners.

The source code is checked out from the official public repository. Dependencies are installed using npm and the application is packaged using Electron Builder.

## 4. Files Approved for Signing

The following Windows application binaries may be submitted for code signing:

- CricketAuction.exe
- Official Windows installer executables produced by the release workflow.

Only binaries generated from the official project source code and approved release workflow may be signed.

## 5. Signing Security

Signing credentials and API tokens must be stored securely and must never be committed to the public repository.

Signing requests must follow the approved SignPath project configuration and release approval process.

## 6. Release Distribution

Official releases are distributed through the project's GitHub Releases page:

https://github.com/AdiKam04/JKSHIM-League-Auction-App/releases

The application is provided free of charge under the MIT License.

## 7. Incident Handling

If signing credentials are suspected to be compromised, the maintainer will suspend signing, notify the relevant signing provider and follow its credential-revocation and recovery procedures.

## 8. Policy Maintenance

This policy will be reviewed whenever the project's release process, maintainership or signing configuration changes.

**Policy owner:** Aditya Kamath  
**Last updated:** December 2026
