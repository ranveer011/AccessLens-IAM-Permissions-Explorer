# AccessLens — IAM Permissions Explorer
## Assignment submission brief

### 1. Problem statement
Security engineers managing multiple cloud environments often struggle to identify permissions that are broader than required or have not been used for a long time. Permission data can be distributed across cloud providers, identities, roles, and policy documents. This makes it difficult to prioritize the riskiest access, understand why it is flagged, and coordinate a safe remediation.

**Design goal:** Give a security engineer one clear workspace to find excessive or unused IAM permissions, understand the context behind each finding, and initiate a review before changing access.

### 2. User persona
**Riya Patel — Security engineer**
- Responsible for identity security across AWS, Azure, and GCP.
- Reviews access for employees and service accounts.
- Needs to quickly identify high-impact privilege risks without breaking production workloads.
- Pain points: fragmented cloud consoles, unclear permission ownership, noisy findings, and uncertainty about whether a permission is still needed.
- Primary need: actionable, explainable findings with enough context to safely route them to an owner.

### 3. Proposed experience and screens
**Screen 1 — Permissions Explorer (primary)**
- Four summary metrics communicate scale and potential impact.
- Search supports identity, role, provider, and permission.
- Risk, cloud provider, and finding-type filters narrow the review set.
- Findings table shows identity/role, provider, permission scope, last-used signal, risk, and finding type.
- Recommendation panel points to high-impact next steps.
- Row detail interaction summarizes the finding and suggests validation before revocation.
- CSV export supports offline review and collaboration.

**Screen 2 — Overview**
- Provides a high-level identity and risk snapshot.
- “Where to focus” list ranks privileged unused access, stale permissions, and broad wildcard policies.

**Screen 3 — Access Reviews**
- Shows campaigns, owners, identity counts, progress, and status.
- Starts a review campaign so access decisions can be validated with business owners.

### 4. Prioritization rationale
| Priority | Feature | Why it matters |
|---|---|---|
| P0 | Search and filters | Reduce time to locate a relevant identity or risky permission. |
| P0 | Risk and last-used context | Help engineers prioritize and understand the finding. |
| P0 | Findings table and detail | Keep the core workflow scannable while exposing remediation context. |
| P1 | Access review workflow | Supports safe validation before permission removal. |
| P1 | CSV export | Enables collaboration and evidence capture. |
| P2 | Overview and risk distribution | Helps communicate posture and guide attention. |
| P2 | Multi-cloud live connectors | Required for production data, but depends on backend integration and credentials. |

### 5. Success metrics
- **Mean time to triage:** median time from opening a finding to assigning an owner or review decision.
- **Remediation rate:** percentage of confirmed excessive/unused permissions removed or scoped down within the agreed SLA.
- **False-positive rate:** percentage of findings dismissed as valid access after owner review.
- **Review completion rate:** percentage of access review decisions completed by due date.
- **Privilege reduction:** reduction in wildcard, administrator, and unused permissions over time.
- **Workflow adoption:** weekly active security reviewers and findings processed per reviewer.

Baseline and targets should be established during a pilot rather than inventing targets before real usage data exists.

### 6. Development action items for engineering
1. Define normalized identity, role, policy, permission, resource, and finding schemas across cloud providers.
2. Integrate provider APIs and audit/activity logs; document required read-only permissions and credential rotation.
3. Implement least-privilege backend access, tenant isolation, SSO, RBAC, and audit trails.
4. Build finding detection rules for wildcard actions/resources, privileged roles, unused access, and stale credentials.
5. Make “last used” evidence explainable, timestamped, and provider-specific; distinguish unknown from never used.
6. Add owner mapping from cloud tags, identity directory, and service catalog.
7. Implement review state machine: open → assigned → approved/revoke/reduce → completed, with comments and due dates.
8. Add safe remediation preview, approval gates, rollback guidance, and dry-run validation before changing production IAM.
9. Add pagination, server-side filtering, API error states, loading states, and accessibility testing.
10. Instrument the success metrics above and validate with a small security-engineer pilot.

### 7. Assumptions and scope
- This deliverable is a front-end prototype with illustrative data.
- No live AWS, Azure, or GCP accounts are connected.
- The review action is simulated; it does not change real permissions.
- Production remediation must require owner approval, audit logging, and a reversible execution plan.
