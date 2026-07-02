# Contributing Guidelines

First off, thank you for taking the time to contribute to HireFlow! We appreciate your efforts to help improve the platform.

---

## Code of Conduct
By participating in this project, you agree to abide by the terms of our [Code of Conduct](./CODE_OF_CONDUCT.md).

---

## Local Development Setup
For developer setup instructions and environment requirements, please refer to the [Setup Guide](./docs/setup/guide.md).

---

## Pull Request Process

1. **Fork the Repository**: Create a personal fork on GitHub.
2. **Clone & Setup**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/HireFlow-Agentic-MicroServices.git
   cd HireFlow-Agentic-MicroServices
   ./scripts/build.sh
   ```
3. **Create a Feature Branch**:
   Use standard prefixes matching the scope of your work:
   - `feature/your-feature-name`
   - `bugfix/issue-description`
   - `hotfix/critical-patch`
4. **Develop**:
   - Write clean, modular components.
   - Update related documentation inside the `./docs/` directories.
5. **Commit Conventions**:
   Always write descriptive, medium-sized commit messages. Start your commit message with a lowercase letter and **do not** use conventional prefixes (e.g. avoid `feat:`, `fix:`).
   - *Example*: `added the mock interview room scheduler and candidate portal link`
6. **Open a PR**:
   - Push your branch to GitHub and open a Pull Request.
   - Fill out the PR template checklist completely.
   - All automated CI pipelines must pass before approval.
