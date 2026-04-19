# GitHub Repository Setup Guide

## Repository Information

### Basic Details
```
Repository Name:      physics-sandbox
Owner:                Nihara Dayarathne
Email:                shniharard@gmail.com
Repository URL:       https://github.com/shniharard/physics-sandbox
GitHub Handle:        @shniharard
```

### Repository Description

**Short Description (60 chars max):**
```
Interactive 3D physics sandbox with creature evolution
```

**Full Description:**
```
An advanced web-based 3D physics simulation engine featuring three 
interactive modes: a sandbox builder for creating structures, a 
creature designer for creating organisms with neural networks, and 
an evolution simulator using genetic algorithms. Built with Three.js, 
Rapier3D physics engine, and React for real-time simulation in your 
browser.
```

**Website/Homepage:**
```
https://physics-sandbox.vercel.app
```

---

## Repository Topics

Add these topics to improve discoverability:

- `physics-simulation`
- `three-js`
- `rapier3d`
- `genetic-algorithms`
- `neural-networks`
- `creature-evolution`
- `webgl`
- `next-js`
- `react`
- `interactive-3d`
- `browser-game`
- `educational`
- `simulation`
- `typescript`

---

## Repository Structure

```
physics-sandbox/
├── .github/
│   ├── README.md                 # GitHub-optimized README
│   ├── REPO_INFO.md             # This setup guide
│   ├── workflows/
│   │   ├── build.yml            # CI build workflow
│   │   └── deploy.yml           # CD deployment workflow
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md        # Bug report template
│   │   └── feature_request.md   # Feature request template
│   └── pull_request_template.md # PR template
├── .gitignore
├── README.md                     # Main README
├── CHANGELOG.md                  # Version history
├── CONTRIBUTING.md              # Contribution guidelines
├── CODE_OF_CONDUCT.md           # Community guidelines
├── GITHUB_SETUP.md              # This file
├── DEPLOYMENT.md                # Deployment instructions
├── LICENSE                      # License file
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── ModeSelector.tsx
│   ├── PhysicsScene.tsx
│   ├── StatsDisplay.tsx
│   ├── modes/
│   │   ├── SandboxMode.tsx
│   │   ├── CreatureDesignerMode.tsx
│   │   └── EvolutionMode.tsx
│   └── sandbox/
│       ├── SandboxToolbar.tsx
│       └── SandboxProperties.tsx
├── lib/
│   ├── types.ts
│   ├── store.ts
│   ├── physics-utils.ts
│   └── genetics.ts
├── public/
│   ├── icon.svg
│   ├── icon-dark-32x32.png
│   └── icon-light-32x32.png
└── scripts/
    └── (utility scripts)
```

---

## GitHub Settings Configuration

### General Settings

#### Repository Details
- ✅ **Public** repository
- ✅ **Include in GitHub search results**
- ✅ **Include in fork network**
- ✅ **Discussions** enabled
- ✅ **Sponsorships** enabled (optional)

#### Default Behavior
- **Default branch**: `main`
- **Main branch protection**: Enabled
- **Automatically delete head branches**: Yes
- **Merge button**: ✅ Allow squash merging

#### Features
- ✅ **Issues**: Enabled
- ✅ **Projects**: Enabled
- ✅ **Discussions**: Enabled
- ✅ **Releases**: Enabled
- ✅ **Packages**: Enabled (optional)
- ❌ **Wikis**: Disabled
- ❌ **Pages**: Use Vercel for deployment

---

## Branch Protection Rules

### For `main` Branch

Create a branch protection rule:

1. **Require a pull request before merging**
   - ✅ Require approvals: 1 reviewer
   - ✅ Dismiss stale pull request approvals
   - ✅ Require review from Code Owners
   - ✅ Require status checks to pass before merging

2. **Require status checks to pass**
   - ✅ TypeScript type check
   - ✅ Build check
   - ✅ Linting check (future)

3. **Require branches to be up to date**
   - ✅ Require branches to be up to date before merging

4. **Require conversation resolution before merging**
   - ✅ Enabled

5. **Allow force pushes**
   - ❌ Disabled

---

## Secrets & Environment Variables

Add these GitHub Secrets for automated deployment:

### For Vercel Deployment

1. **VERCEL_TOKEN**
   - Get from Vercel Settings → Tokens
   - Type: Secret
   - Environment: Production, Staging

2. **VERCEL_ORG_ID**
   - Get from Vercel account settings
   - Type: Secret
   - Environment: Production, Staging

3. **VERCEL_PROJECT_ID**
   - Get from Vercel project settings
   - Type: Secret
   - Environment: Production, Staging

### For Future Use

When adding more services:
- GitHub token for automated releases
- npm token for publishing packages
- Database credentials (use carefully!)
- API keys (use GitHub Secrets Manager)

---

## Issue Templates

### Bug Report Template
Location: `.github/ISSUE_TEMPLATE/bug_report.md`

```yaml
name: 🐛 Bug Report
description: Report a bug to help us improve
labels: ['bug', 'needs-triage']
```

### Feature Request Template
Location: `.github/ISSUE_TEMPLATE/feature_request.md`

```yaml
name: ✨ Feature Request
description: Suggest an enhancement
labels: ['enhancement', 'needs-triage']
```

### Pull Request Template
Location: `.github/pull_request_template.md`

Include:
- Description of changes
- Related issues
- Type of change
- Testing performed
- Checklist

---

## Labels

Create these labels for organization:

| Label | Color | Description |
|-------|-------|-------------|
| `bug` | #d73a49 | Something isn't working |
| `enhancement` | #a2eeef | New feature or request |
| `documentation` | #0075ca | Improvements to documentation |
| `good first issue` | #7057ff | Good for newcomers |
| `help wanted` | #008672 | Extra attention is needed |
| `performance` | #fdbb63 | Performance improvements |
| `wontfix` | #ffffff | This will not be worked on |
| `physics` | #f5a442 | Physics engine related |
| `ui` | #2dcc6a | User interface |
| `genetics` | #d4af37 | Genetic algorithms |
| `needs-triage` | #cccccc | Needs initial review |

---

## GitHub Actions Workflows

### Build Workflow
Location: `.github/workflows/build.yml`

Triggers on:
- Push to `main`, `develop`
- Pull requests to `main`

Jobs:
1. Install dependencies
2. TypeScript check
3. Build project
4. Upload artifacts

### Deploy Workflow
Location: `.github/workflows/deploy.yml`

Triggers on:
- Push to `main` branch only

Jobs:
1. Build project
2. Deploy to Vercel
3. Run smoke tests
4. Notify on completion

---

## Releasing Versions

### Release Checklist

1. **Update version**
   ```bash
   npm version minor  # or major/patch
   ```

2. **Update CHANGELOG.md**
   - Document all changes
   - Categorize by type (Added, Fixed, etc.)
   - Add release date

3. **Create git tag**
   ```bash
   git tag -a v1.0.1 -m "Release v1.0.1"
   git push origin v1.0.1
   ```

4. **Create GitHub Release**
   - Go to Releases → Draft new release
   - Select tag
   - Add release notes from CHANGELOG
   - Attach any binaries/artifacts
   - Publish release

5. **Deploy to production**
   - Push to main (if not already)
   - Verify Vercel deployment
   - Monitor for issues

---

## Community Management

### Code of Conduct
- Location: `CODE_OF_CONDUCT.md`
- Enforced by maintainers
- Actions: Warning → Discussion → Ban (if severe)

### Contributing Guidelines
- Location: `CONTRIBUTING.md`
- Covers development setup
- Style guides
- Pull request process

### Support
- Issues: GitHub Issues
- Discussions: GitHub Discussions
- Email: shniharard@gmail.com

---

## Security

### Dependabot
1. Enable Dependabot alerts
2. Enable automatic security fixes
3. Configure dependency version updates
4. Review and merge regularly

### Code Scanning
1. Enable CodeQL analysis
2. Review security alerts
3. Fix high-severity issues promptly

### Secret Scanning
- ✅ GitHub will alert on exposed secrets
- ✅ Immediately revoke any exposed secrets
- ✅ Rotate credentials

---

## Analytics & Insights

### GitHub Analytics
- Insights → Traffic: Monitor visitors
- Insights → Clones: Track downloads
- Insights → Network: View repository topology
- Insights → Community: Check contributor metrics

### Engagement Metrics
- Watch → Know how many are watching
- Stars → Popularity indicator
- Forks → Community adoption
- Issues/PRs → Activity level

---

## Initial Setup Steps

1. **Create Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Physics Sandbox v1.0.0"
   git branch -M main
   git remote add origin https://github.com/shniharard/physics-sandbox.git
   git push -u origin main
   ```

2. **Configure Repository Settings**
   - Set description and topics
   - Enable discussions
   - Configure branch protection
   - Add repository secrets

3. **Add GitHub Files**
   - `README.md` (main)
   - `.github/README.md` (GitHub-optimized)
   - `.github/CONTRIBUTING.md`
   - `.github/CODE_OF_CONDUCT.md`
   - Issue and PR templates
   - GitHub Actions workflows

4. **Create First Release**
   - Tag: `v1.0.0`
   - Release notes: Add comprehensive changelog
   - Publish release

5. **Enable GitHub Pages** (optional)
   - Settings → Pages
   - Branch: `gh-pages` (if using static export)
   - Enable custom domain

6. **Set Up CI/CD**
   - Add GitHub Secrets
   - Deploy workflows
   - Test deployments

7. **Promote Project**
   - Share in relevant communities
   - Add to awesome lists
   - Write blog post
   - Share on social media

---

## Maintenance Schedule

### Daily
- Monitor issues and PRs
- Address critical bugs
- Respond to community questions

### Weekly
- Review pull requests
- Update dependencies
- Check analytics

### Monthly
- Release updates
- Review roadmap
- Plan next features
- Engage with community

### Quarterly
- Major feature releases
- Roadmap updates
- Community surveys
- Year planning

---

## Links & Resources

### Official
- GitHub: https://github.com/shniharard/physics-sandbox
- Live Demo: https://physics-sandbox.vercel.app
- Vercel: https://vercel.com

### Documentation
- README: `/README.md`
- Changelog: `/CHANGELOG.md`
- Contributing: `/.github/CONTRIBUTING.md`
- Deployment: `/.github/DEPLOYMENT.md`

### Technologies
- Three.js: https://threejs.org/
- React Three Fiber: https://docs.pmnd.rs/react-three-fiber/
- Rapier3D: https://rapier.rs/
- Next.js: https://nextjs.org/
- Zustand: https://github.com/pmndrs/zustand

---

## Contact & Support

**Creator**: Nihara Dayarathne  
**Email**: shniharard@gmail.com  
**GitHub**: [@shniharard](https://github.com/shniharard)

---

**Last Updated**: April 2026  
**Status**: Ready for GitHub Publication  
**Version**: 1.0.0
