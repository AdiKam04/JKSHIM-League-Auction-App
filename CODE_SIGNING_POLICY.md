# Code Signing Policy – Cricket League Auction

**Project:** Cricket League Auction  
**Repository:** https://github.com/AdiKam04/JKSHIM-League-Auction-App  
**Maintainer:** Aditya Kamath  
**Licence:** MIT

## Code signing provider

Free code signing provided by SignPath.io, certificate by SignPath Foundation.

Application and approval status: Pending SignPath Foundation approval.

## 1. Project ownership

Cricket League Auction is an open-source desktop application maintained by Aditya Kamath.

The maintainer is responsible for source code, dependencies, build scripts, releases and distribution.

## 2. Team roles

This is a single-maintainer project.

- Authors and committers: Aditya Kamath.
- Reviewers: Aditya Kamath. External contributions and pull requests are reviewed by the maintainer before merging.
- Approvers: Aditya Kamath. Every signing request requires explicit approval by the maintainer.

## 3. Build environment

Official releases are built using GitHub-hosted GitHub Actions runners.

Source code is checked out from the official public repository. Dependencies are installed using npm and the application is packaged using Electron Builder.

Only builds originating from the official repository and approved build workflow may be submitted for signing.

## 4. Files approved for signing

The following project-generated Windows artifacts may be submitted:

- CricketAuction.exe
- Official Windows installer executables produced by the release workflow.

Third-party upstream binaries will not be independently signed using this project's signing permission.

## 5. Signing security

Signing credentials and API tokens must be stored securely and must never be committed to the public repository.

Every release signing request requires manual approval from the project maintainer.

## 6. Privacy policy

This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

Third-party services and components may have their own privacy policies.

## 7. Release distribution

Official releases are distributed free of charge through:

https://github.com/AdiKam04/JKSHIM-League-Auction-App/releases

The application is licensed under the MIT License.

## 8. Incident handling

If signing credentials are suspected to be compromised, the maintainer will suspend signing and follow the signing provider's credential-revocation and recovery procedures.

## 9. Policy maintenance

This policy will be reviewed whenever project ownership, maintainership or signing procedures change.

**Policy owner:** Aditya Kamath  
**Last updated:** December 2026
