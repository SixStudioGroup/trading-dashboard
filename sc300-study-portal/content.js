window.SC300={
domains:["1 Identities","2 Authentication & access","3 Workload identities","4 Governance"],
labs:["Set up lab resources","Manage user roles","Working with tenant properties","Assign licences by group membership","Configure external collaboration settings","Add guest users to the directory","Add a federated identity provider","Hybrid identity with Entra Connect","Enable Entra multifactor authentication","Configure and deploy self-service password reset","Entra authentication for Windows and Linux VMs","Assign Azure resource roles in PIM","Manage smart lockout values","Implement and test a Conditional Access policy","Enable sign-in risk policy","Configure MFA registration policy","Use Key Vault for managed identities","Defender for Cloud Apps discovery and restrictions","Defender for Cloud Apps access policies","Register an application","Implement access management for apps","Grant tenant-wide admin consent","Entitlement management catalogue","Terms of use acceptance reporting","Lifecycle of external users in identity governance","Create access reviews for users","Configure PIM for Entra roles","Sentinel Kusto queries","Monitor Identity Secure Score"],
sheets:[
{id:"start",group:"Get Started",title:"Welcome & how to use this portal",study:1,html:`
<p>Zero-to-hero path for <b>SC-300: Microsoft Identity and Access Administrator</b> (Microsoft Entra). Work top to bottom: read a sheet, write notes in the Study Desk, tick it off, then test yourself in Practice.</p>
<p><b>Method:</b> KNOW the feature → RECOGNISE the scenario → DECIDE the right tool → DEFEND why the alternatives are wrong.</p>
<div class="tip">Press <code>Ctrl/Cmd + K</code> to jump to any sheet by name or keyword.</div>
<p>Note: Azure AD is now <b>Microsoft Entra ID</b>. Older labs and notes still say Azure AD; treat them as the same service.</p>`},
{id:"exam",group:"Get Started",title:"Exam overview & skills weighting",study:1,html:`
<table><tr><th>Skill area</th><th>Approx. weight</th></tr>
<tr><td>Implement and manage identities (users, groups, external, hybrid)</td><td>20–25%</td></tr>
<tr><td>Implement authentication and access management</td><td>25–30%</td></tr>
<tr><td>Plan and implement workload identities / app access</td><td>20–25%</td></tr>
<tr><td>Plan and implement identity governance</td><td>20–25%</td></tr></table>
<div class="trap">Weightings change between exam revisions. Confirm the current skills outline at <a href="https://learn.microsoft.com/credentials/certifications/exams/sc-300/">learn.microsoft.com/credentials/certifications/exams/sc-300</a> before you plan your time.</div>
<ul><li>Roughly 40–60 questions, ~100 minutes; pass mark 700/1000.</li><li>Question types: single/multi-choice, drag-and-drop, case studies, hot-area.</li><li>Microsoft Learn is open-book during the exam on some deliveries — confirm your provider's rules.</li></ul>`},
{id:"plan",group:"Get Started",title:"6-week study plan",study:1,html:`
<table><tr><th>Week</th><th>Focus</th><th>Labs</th></tr>
<tr><td>1</td><td>Tenant, roles, users, groups, licensing</td><td>00–03</td></tr>
<tr><td>2</td><td>External identities, hybrid identity</td><td>04–07</td></tr>
<tr><td>3</td><td>MFA, SSPR, password protection, Conditional Access</td><td>08–15</td></tr>
<tr><td>4</td><td>Identity Protection, app registration, SSO, managed identities, MCAS</td><td>16–21</td></tr>
<tr><td>5</td><td>Entitlement management, access reviews, PIM, ToU, lifecycle</td><td>22–26</td></tr>
<tr><td>6</td><td>Monitoring (KQL), secure score, full practice runs, weak-spot review</td><td>27–28</td></tr></table>
<p>Daily rhythm: 45 min read, 45 min lab, 10 min flashcards, weekend quiz run.</p>`},

{id:"tenant",group:"1 · Identities",title:"Tenant, domains & admin roles",study:1,html:`
<h2>Tenant basics</h2><ul><li>A <b>tenant</b> is a dedicated Entra instance; the initial domain is <code>*.onmicrosoft.com</code>.</li><li>Add <b>custom domains</b>: add → TXT/MX verification record at registrar → verify. Only one primary domain; users' UPN suffix follows.</li><li>Tenant-wide settings: user can register apps, restrict portal access, LinkedIn connections, guest invite settings, device settings.</li></ul>
<h2>Roles</h2>
<table><tr><th>Role</th><th>Use</th></tr>
<tr><td>Global Administrator</td><td>Everything; keep to &lt;5, use break-glass accounts</td></tr>
<tr><td>Privileged Role Administrator</td><td>Manage role assignments and PIM</td></tr>
<tr><td>User Administrator</td><td>Users, groups, licences (not privileged admins)</td></tr>
<tr><td>Security Administrator / Reader</td><td>Security config / read-only</td></tr>
<tr><td>Conditional Access Administrator</td><td>Manage CA policies only</td></tr>
<tr><td>Application Administrator / Cloud App Administrator</td><td>Manage apps; the latter cannot manage App Proxy</td></tr></table>
<h2>Scoping</h2><ul><li><b>Administrative units</b>: scope a role to a subset of users/groups/devices (e.g. one department/region).</li><li><b>Custom roles</b>: needs Entra ID P1; pick permitted actions, assign at tenant, AU or app scope.</li><li><b>Role-assignable groups</b>: set <code>isAssignableToRole</code> at creation; can't be changed later; members can't be managed by non-privileged admins.</li></ul>
<div class="tip">"Least privilege" answers: pick the narrowest built-in role, then scope it with an administrative unit.</div>
<div class="trap">Break-glass accounts should be cloud-only, excluded from Conditional Access, with long passwords and alerting on sign-in.</div>
<div class="lab">Labs 01 Manage user roles · 02 Tenant properties</div>`},
{id:"users",group:"1 · Identities",title:"Users, groups & licensing",study:1,html:`
<h2>Users</h2><ul><li>Member vs guest; cloud-only vs synced; bulk create/invite via CSV; restore deleted users within 30 days.</li><li>Devices: <b>Entra joined</b> (cloud), <b>hybrid joined</b> (on-prem AD + Entra), <b>registered</b> (BYOD).</li></ul>
<h2>Groups</h2>
<table><tr><th>Type</th><th>Notes</th></tr><tr><td>Security</td><td>Access to resources; can be role-assignable</td></tr><tr><td>Microsoft 365</td><td>Mailbox, Teams, SharePoint collaboration</td></tr>
<tr><td>Assigned</td><td>Manual membership</td></tr><tr><td>Dynamic user / device</td><td>Rule-based (e.g. <code>user.department -eq "Sales"</code>); needs P1; a group can't be both user and device dynamic</td></tr></table>
<h2>Licensing</h2><ul><li><b>Group-based licensing</b> assigns SKUs to a group; use dynamic group for automation. Needs P1.</li><li>Conflicts / missing usage location produce licence errors; fix then <b>reprocess</b>.</li><li>Users must have a <b>usage location</b> before a licence is assigned.</li></ul>
<div class="tip">If a scenario says "automatically assign licences when department changes" → dynamic group + group-based licensing.</div>
<div class="lab">Lab 03 Assign licences by group membership</div>`},
{id:"external",group:"1 · Identities",title:"External identities (B2B)",study:1,html:`
<ul><li><b>B2B collaboration</b>: guests use their own identity (Entra, Microsoft account, Google, email one-time passcode, SAML/WS-Fed IdP).</li><li><b>External collaboration settings</b>: who can invite (everyone / members / specific admin roles / no one), allow/deny domain lists.</li><li><b>Cross-tenant access settings</b>: inbound/outbound per tenant or organisation; trust MFA / compliant device claims from partner tenant; <b>cross-tenant synchronisation</b> for multi-tenant orgs.</li><li><b>B2B direct connect</b>: Teams shared channels without guest objects.</li><li><b>External ID for customers</b> (B2C successor): separate customer tenant, user flows, social sign-in.</li></ul>
<h2>Guest lifecycle</h2><p>Invite → redeem → licence/access via groups or access packages → review with access reviews → remove when no longer needed.</p>
<div class="trap">Allow-list and deny-list of domains are mutually exclusive in collaboration restrictions.</div>
<div class="lab">Labs 04 External collaboration · 05 Add guests · 06 Federated IdP</div>`},
{id:"hybrid",group:"1 · Identities",title:"Hybrid identity & Entra Connect",study:1,html:`
<table><tr><th>Method</th><th>Where auth happens</th><th>Notes</th></tr>
<tr><td>Password hash sync (PHS)</td><td>Cloud</td><td>Simplest; backup for others; leaked-credential detection works</td></tr>
<tr><td>Pass-through authentication (PTA)</td><td>On-prem agent validates</td><td>Needs agents (3+ for HA); no hash in cloud</td></tr>
<tr><td>Federation (AD FS)</td><td>On-prem STS</td><td>Smartcard/3rd-party MFA legacy needs; most infrastructure</td></tr></table>
<ul><li><b>Entra Connect Sync</b>: server-based, sync rules, filtering by OU/domain/attribute, staging server for DR.</li><li><b>Cloud Sync</b>: lightweight agent, multi-forest/disconnected, runs alongside Connect.</li><li><b>Seamless SSO</b>: Kerberos for domain-joined devices with PHS/PTA.</li><li><b>Password writeback</b>: required for SSPR to change on-prem passwords (needs P1).</li><li>Sync cycle every 30 min; force with <code>Start-ADSyncSyncCycle -PolicyType Delta</code>.</li><li><b>Connect Health</b> monitors sync/AD FS.</li></ul>
<div class="tip">"Reduce on-prem footprint but keep on-prem password validation" → PTA. "Simplest + resilient" → PHS.</div>
<div class="lab">Lab 07 Hybrid identity with Entra Connect</div>`},

{id:"mfa",group:"2 · Authentication & Access",title:"MFA & authentication methods",study:1,html:`
<ul><li><b>Authentication methods policy</b> is the modern central place: enable methods per group (Authenticator, FIDO2, Windows Hello for Business, certificate-based auth, TAP, SMS, voice, OATH tokens).</li><li><b>Strength order</b>: passwordless phishing-resistant (FIDO2, WHfB, CBA) &gt; Authenticator push with number matching &gt; OTP &gt; SMS/voice.</li><li><b>Authentication strengths</b> in Conditional Access can require phishing-resistant MFA.</li><li><b>Temporary Access Pass (TAP)</b>: time-limited code to bootstrap passwordless registration.</li><li><b>Combined registration</b> covers MFA + SSPR in one flow.</li><li><b>Per-user MFA</b> is legacy; prefer Conditional Access or Security Defaults (free baseline).</li><li>Features: number matching, additional context (app/location), fraud alert, trusted IPs, remember MFA on trusted device.</li></ul>
<div class="trap">Security defaults and Conditional Access can't be used together — disable defaults before creating CA policies.</div>
<div class="lab">Labs 08 Enable MFA · 15 MFA registration policy</div>`},
{id:"sspr",group:"2 · Authentication & Access",title:"SSPR, password protection & lockout",study:1,html:`
<ul><li><b>SSPR</b>: scope to None/Selected/All; choose 1 or 2 methods required; registration enforcement; notify users/admins. Admins always need 2 methods.</li><li><b>On-prem writeback</b> via Entra Connect for hybrid users.</li><li><b>Password protection</b>: global banned list + custom banned list (up to 1000 terms); extend on-prem with proxy + DC agent.</li><li><b>Smart lockout</b>: default 10 failures (cloud), 60s lockout; tune threshold/duration; known locations distinguish attacker from user.</li><li>Entra password expiry: set "never expire" when using modern guidance.</li></ul>
<div class="tip">"Block passwords like Company123" → custom banned password list.</div>
<div class="lab">Labs 09 SSPR · 12 Smart lockout</div>`},
{id:"ca",group:"2 · Authentication & Access",title:"Conditional Access",study:1,html:`
<p>If-then policies evaluated <b>after</b> first-factor authentication. Needs P1.</p>
<table><tr><th>Signals (if)</th><th>Controls (then)</th></tr>
<tr><td>Users/groups/roles, workload identities</td><td>Block</td></tr>
<tr><td>Target resource / app / user actions</td><td>Grant: require MFA, auth strength, compliant device, hybrid joined, approved app, app protection policy, password change, ToU</td></tr>
<tr><td>Conditions: location, device platform, client app, sign-in risk, user risk, device filter</td><td>Session: sign-in frequency, persistent browser, app-enforced restrictions, CAE, token protection</td></tr></table>
<ul><li>Use <b>named locations</b> (IP ranges/countries) and mark trusted.</li><li><b>Report-only</b> mode and the <b>What If</b> tool before enforcing.</li><li>Always exclude break-glass accounts; block legacy authentication.</li><li>Multiple grant controls: "require all" vs "require one".</li><li><b>Continuous access evaluation (CAE)</b> revokes tokens near-real-time on critical events.</li><li>Block policies win over grant policies.</li></ul>
<div class="trap">Locking yourself out: test in report-only, exclude emergency accounts, and check Sign-in logs → Conditional Access tab.</div>
<div class="lab">Lab 13 Implement and test a CA policy</div>`},
{id:"idp",group:"2 · Authentication & Access",title:"Identity Protection",study:1,html:`
<ul><li><b>User risk</b> (account compromised): leaked credentials, threat intelligence → remediate by <b>secure password change</b>.</li><li><b>Sign-in risk</b> (this attempt not the owner): anonymous IP, atypical travel, unfamiliar properties, password spray → require <b>MFA</b>.</li><li>Risk levels: low / medium / high. Needs <b>P2</b>.</li><li>Implement via <b>Conditional Access</b> risk conditions (older built-in policies are retired).</li><li>Reports: risky users, risky sign-ins, risk detections; admins can confirm safe/compromised, dismiss.</li><li>Exports to SIEM; <b>workload identity</b> risk also supported.</li></ul>
<div class="tip">User risk → password change; sign-in risk → MFA. Memorise.</div>
<div class="lab">Lab 14 Enable sign-in risk policy</div>`},

{id:"apps",group:"3 · Workload Identities",title:"App registrations & consent",study:1,html:`
<ul><li><b>App registration</b> = the global definition (client ID, redirect URIs, credentials, API permissions). <b>Enterprise application</b> (service principal) = the instance in your tenant.</li><li>Credentials: prefer <b>certificates</b> or <b>federated credentials</b> over client secrets; secrets expire.</li><li><b>Delegated</b> permissions (act as signed-in user) vs <b>application</b> permissions (app acts alone; always admin consent).</li><li>Consent: user consent settings, <b>admin consent workflow</b>, publisher verification, consent policies.</li><li>Expose an API with scopes and app roles; <b>app roles</b> assigned to users/groups.</li><li>Single vs multi-tenant; <b>owners</b> manage app registration.</li></ul>
<div class="trap">Application permissions need admin consent; a normal user can never grant them.</div>
<div class="lab">Labs 19 Register an app · 21 Grant tenant-wide admin consent</div>`},
{id:"sso",group:"3 · Workload Identities",title:"Enterprise apps & SSO",study:1,html:`
<table><tr><th>Protocol</th><th>Typical use</th></tr><tr><td>SAML</td><td>Most SaaS, enterprise apps</td></tr><tr><td>OIDC / OAuth 2.0</td><td>Modern web/mobile/API apps</td></tr><tr><td>Password-based</td><td>Legacy web apps with form login</td></tr><tr><td>Linked</td><td>Link to existing portal</td></tr><tr><td>Header-based / Kerberos</td><td>On-prem via Application Proxy</td></tr></table>
<ul><li>Gallery apps for quick setup; assignment required toggle; user/group assignment and app roles.</li><li><b>Application Proxy</b>: publish on-prem web apps outward; connector group with outbound-only connections; pre-authentication through Entra; <b>Kerberos Constrained Delegation</b> for IWA SSO.</li><li><b>My Apps</b> portal, collections, user assignments, self-service app access.</li><li><b>Provisioning</b> (SCIM) automates user lifecycle into SaaS.</li><li><b>Automatic user provisioning</b> and attribute mapping.</li></ul>
<div class="lab">Lab 20 Access management for apps</div>`},
{id:"mi",group:"3 · Workload Identities",title:"Managed identities & workload identities",study:1,html:`
<table><tr><th></th><th>System-assigned</th><th>User-assigned</th></tr><tr><td>Lifecycle</td><td>Tied to resource, deleted with it</td><td>Independent resource</td></tr><tr><td>Sharing</td><td>One resource only</td><td>Many resources</td></tr></table>
<ul><li>Managed identities remove stored secrets: assign RBAC role (e.g. Key Vault Secrets User) to the identity.</li><li><b>Workload identity federation</b>: GitHub Actions/Kubernetes trust external tokens without secrets.</li><li><b>Service principals</b>: avoid secrets, scope RBAC tightly, review with access reviews.</li><li>Conditional Access for workload identities needs Workload ID Premium.</li></ul>
<div class="tip">"Azure VM must read Key Vault with no credentials in code" → managed identity + RBAC.</div>
<div class="lab">Labs 10 VM sign-in · 16 Key Vault & managed identities</div>`},
{id:"mcas",group:"3 · Workload Identities",title:"Defender for Cloud Apps",study:1,html:`
<ul><li><b>Cloud Discovery</b>: analyse firewall/proxy logs or Defender for Endpoint signals to find shadow IT; risk score per app; sanction/unsanction.</li><li><b>App connectors</b> via API for deep visibility into M365, Salesforce, etc.</li><li><b>Conditional Access App Control</b> (reverse proxy): session policies to monitor/block downloads in real time. Requires a CA policy with "Use Conditional Access App Control".</li><li>Policy types: access, session, activity, file, anomaly detection, app discovery.</li><li><b>OAuth app governance</b> detects risky consent grants.</li></ul>
<div class="lab">Labs 17 Discovery and restrictions · 18 Access policies</div>`},

{id:"ent",group:"4 · Identity Governance",title:"Entitlement management",study:1,html:`
<ul><li>Hierarchy: <b>Catalogue</b> (resources) → <b>Access package</b> (bundle of groups, apps, SharePoint sites) → <b>Policy</b> (who can request, approvers, lifespan, reviews).</li><li>Policy scopes: internal users, specific connected orgs, all external users.</li><li>Multi-stage approval, alternate approvers, justification, questions, expiry and extension, auto-removal of guests when last package ends.</li><li><b>Connected organisations</b> = external partner tenants/domains.</li><li>Roles: catalogue owner, access package manager, access package assignment manager.</li><li>Needs P2 / Entra ID Governance.</li></ul>
<div class="tip">"Partner staff request access via self-service, manager approves, expires in 90 days" → access package.</div>
<div class="lab">Lab 22 Catalogue of resources</div>`},
{id:"reviews",group:"4 · Identity Governance",title:"Access reviews",study:1,html:`
<ul><li>Review: groups/teams, app assignments, access packages, Entra roles, Azure resource roles.</li><li><b>Reviewers</b>: owners, selected users, members (self-review), managers; fallback reviewers.</li><li><b>Auto-apply results</b>; if reviewers don't respond choose: no change / remove / approve / take recommendations.</li><li>Recommendations from last sign-in activity; <b>inactive guests</b> reviews.</li><li>Recurrence one-off or scheduled; multi-stage reviews.</li><li>Guest-only reviews with "review guest users only" scope.</li></ul>
<div class="lab">Lab 25 Create access reviews for users</div>`},
{id:"pim",group:"4 · Identity Governance",title:"Privileged Identity Management",study:1,html:`
<ul><li><b>Eligible</b> vs <b>Active</b> assignments; <b>time-bound</b> activation; just-in-time.</li><li>Role settings: max duration, require MFA, justification, ticket info, approval, notification.</li><li>Covers <b>Entra roles</b>, <b>Azure resource roles</b>, and <b>PIM for Groups</b>.</li><li>Access reviews for privileged roles; alerts for too many Global Admins, roles not used, etc.</li><li>Needs P2/Governance; <b>Privileged Role Administrator</b> manages assignments.</li><li>Audit history in PIM logs.</li></ul>
<div class="trap">Permanent active Global Admin assignments are exactly what PIM is meant to eliminate.</div>
<div class="lab">Labs 11 Azure resource roles in PIM · 26 PIM for Entra roles</div>`},
{id:"lifecycle",group:"4 · Identity Governance",title:"Terms of use & lifecycle workflows",study:1,html:`
<ul><li><b>Terms of use</b>: PDF, languages, require expand/ acceptance on every device, expiry/reacceptance; enforced via Conditional Access grant control; acceptance reports and audit.</li><li><b>Lifecycle workflows</b>: joiner/mover/leaver automation (e.g. send welcome email, TAP, add to group; disable on leave) triggered by employeeHireDate/leave dates. Needs Entra ID Governance.</li><li>External user lifecycle settings in identity governance: remove guests after last access package.</li></ul>
<div class="lab">Labs 23 Terms of use · 24 External user lifecycle</div>`},
{id:"monitor",group:"4 · Identity Governance",title:"Monitoring, logs, KQL & Secure Score",study:1,html:`
<ul><li><b>Sign-in logs</b> (interactive, non-interactive, service principal, managed identity) and <b>audit logs</b>; default 7 days (free) / 30 days (P1/P2).</li><li>Export via <b>diagnostic settings</b> to Log Analytics, storage, Event Hub, SIEM.</li><li><b>Workbooks</b> and <b>Usage &amp; insights</b>; Conditional Access insights workbook.</li><li><b>Identity Secure Score</b>: percentage of recommended identity controls implemented.</li><li><b>Microsoft Sentinel</b> / Log Analytics queries in <b>KQL</b>.</li></ul>
<pre>SigninLogs
| where TimeGenerated &gt; ago(7d)
| where ResultType != 0
| summarize Failures = count() by UserPrincipalName
| top 10 by Failures desc</pre>
<div class="lab">Labs 27 Sentinel Kusto queries · 28 Identity Secure Score</div>`},

{id:"quiz",group:"Practice",title:"Quiz",kind:"quiz",html:"<p>15 random questions per run; multi-select questions are scored strictly. Original practice questions written for this portal.</p>"},
{id:"cards",group:"Practice",title:"Flashcards",kind:"cards",html:"<p>Click the card to flip. Marked-known cards are remembered.</p>"},
{id:"labs",group:"Practice",title:"Lab tracker",kind:"labs",html:""},
{id:"progress",group:"Progress",title:"My progress",kind:"progress",html:""},
{id:"links",group:"Reference",title:"Official resources",html:`
<ul><li><a href="https://learn.microsoft.com/credentials/certifications/exams/sc-300/">SC-300 exam page &amp; skills outline</a></li><li><a href="https://learn.microsoft.com/training/courses/sc-300t00">SC-300 course on Microsoft Learn</a></li><li><a href="https://github.com/MicrosoftLearning/SC-300-Identity-and-Access-Administrator">Official lab repo</a></li><li><a href="https://github.com/timothywarner/sc300">Tim Warner crash-course materials</a></li><li><a href="https://github.com/realniraj/sc300-study-notes">Community study notes</a></li><li><a href="https://github.com/weslbo/sc-300">Study guide linking to Microsoft Docs</a></li><li><a href="https://learn.microsoft.com/entra/identity/">Microsoft Entra documentation</a></li></ul>`}
],
quiz:[
{d:"1 Identities",q:"Which role should you assign to manage only users in the Sales department?",o:["User Administrator scoped to an administrative unit","Global Administrator","Security Reader","Helpdesk Administrator at tenant scope"],a:[0],w:"Scope a role with an administrative unit for least privilege."},
{d:"1 Identities",q:"You need licences to be assigned automatically when users join Finance. What do you use?",o:["Dynamic group with group-based licensing","Per-user PowerShell script weekly","Role-assignable group","Administrative unit"],a:[0],w:"Dynamic membership + group-based licensing automates it."},
{d:"1 Identities",q:"A group must be assignable to Entra roles. When must this be set?",o:["At group creation","Any time later","Only for Microsoft 365 groups","After enabling PIM"],a:[0],w:"isAssignableToRole can only be set when the group is created."},
{d:"1 Identities",q:"Which TWO are valid ways to invite guests whose organisation has no Entra tenant?",o:["Email one-time passcode","Google federation","Seamless SSO","Pass-through authentication"],a:[0,1],w:"OTP and Google federation work for non-Entra identities."},
{d:"1 Identities",q:"Which hybrid method validates passwords against on-premises AD without storing hashes in the cloud?",o:["Pass-through authentication","Password hash sync","Cloud-only","Cross-tenant sync"],a:[0],w:"PTA agents validate on-prem."},
{d:"1 Identities",q:"SSPR for hybrid users must change on-prem passwords. What is required?",o:["Password writeback","Seamless SSO","AD FS","Smart lockout"],a:[0],w:"Writeback via Entra Connect (P1+)."},
{d:"1 Identities",q:"Which stops guests being invited from contoso.com only?",o:["Collaboration restriction deny list","Dynamic group","CA named location","Terms of use"],a:[0],w:"Deny list in external collaboration settings."},
{d:"1 Identities",q:"Which tool provides lightweight multi-forest sync with a lightweight agent?",o:["Entra Cloud Sync","AD FS","Application Proxy","Connect Health"],a:[0],w:"Cloud Sync uses lightweight provisioning agents."},
{d:"2 Authentication & access",q:"Identity Protection flags HIGH user risk. Typical remediation?",o:["Require secure password change","Require MFA only","Block legacy auth","Assign licence"],a:[0],w:"User risk → password change; sign-in risk → MFA."},
{d:"2 Authentication & access",q:"Which is phishing-resistant? Choose two.",o:["FIDO2 security key","Windows Hello for Business","SMS code","Voice call"],a:[0,1],w:"FIDO2 and WHfB bind to origin/device."},
{d:"2 Authentication & access",q:"What can you use to test a CA policy impact without enforcing it?",o:["Report-only mode","Block mode","Security defaults","PIM"],a:[0],w:"Report-only plus the What If tool."},
{d:"2 Authentication & access",q:"Security defaults are on. You want custom Conditional Access. First step?",o:["Disable security defaults","Enable PIM","Add custom domain","Create AU"],a:[0],w:"They can't coexist."},
{d:"2 Authentication & access",q:"Which gives a time-limited credential to onboard passwordless methods?",o:["Temporary Access Pass","Backup codes","Smart lockout","App password"],a:[0],w:"TAP bootstraps registration."},
{d:"2 Authentication & access",q:"A sign-in comes from an anonymous IP. Which risk type?",o:["Sign-in risk","User risk","App risk","Device risk"],a:[0],w:"Anonymous IP is a sign-in risk detection."},
{d:"2 Authentication & access",q:"You must block passwords containing 'Contoso'. Use:",o:["Custom banned password list","Smart lockout","SSPR","Named locations"],a:[0],w:"Custom banned list in password protection."},
{d:"2 Authentication & access",q:"Emergency access (break-glass) accounts should be:",o:["Excluded from CA policies and monitored","Covered by all MFA policies","Synced from AD","Assigned eligible only"],a:[0],w:"Prevent tenant lockout; alert on use."},
{d:"3 Workload identities",q:"A daemon app with no user needs Graph access. Permission type?",o:["Application permission with admin consent","Delegated permission","User consent","Guest invite"],a:[0],w:"Application permissions always need admin consent."},
{d:"3 Workload identities",q:"Azure Function reads Key Vault with no secrets in code. Use:",o:["Managed identity","Client secret","Shared access key","Guest user"],a:[0],w:"Managed identity + RBAC role."},
{d:"3 Workload identities",q:"Which identity can be shared by many resources?",o:["User-assigned managed identity","System-assigned managed identity","Guest user","Break-glass"],a:[0],w:"User-assigned is independent."},
{d:"3 Workload identities",q:"Publish an on-prem IIS app externally with Entra pre-authentication:",o:["Application Proxy","Cloud Sync","Smart lockout","Terms of use"],a:[0],w:"Connectors make outbound connections only."},
{d:"3 Workload identities",q:"You want real-time session monitoring and download blocking for a SaaS app. Use:",o:["Conditional Access App Control with Defender for Cloud Apps","Smart lockout","Access reviews","PIM"],a:[0],w:"Session policies via reverse proxy."},
{d:"3 Workload identities",q:"Which protocol typically provides SSO to most SaaS gallery apps?",o:["SAML","LDAP","NTLM","POP3"],a:[0],w:"SAML / OIDC are the main SSO protocols."},
{d:"3 Workload identities",q:"GitHub Actions deploys to Azure without stored secrets. Use:",o:["Workload identity federation","Client secret in repo","Shared password","SMS MFA"],a:[0],w:"Federated credentials trust GitHub's OIDC token."},
{d:"3 Workload identities",q:"The enterprise application object is also called a:",o:["Service principal","App registration","Tenant","Role-assignable group"],a:[0],w:"Registration = definition; enterprise app = service principal."},
{d:"4 Governance",q:"Which bundles groups, apps and sites for self-service request and approval?",o:["Access package","Access review","Terms of use","Custom role"],a:[0],w:"Entitlement management access packages."},
{d:"4 Governance",q:"Admins must activate Global Administrator for 4 hours with MFA and justification:",o:["PIM eligible assignment","Permanent active role","Admin unit","Dynamic group"],a:[0],w:"PIM JIT eligibility."},
{d:"4 Governance",q:"Quarterly check that guests still need access to a Team:",o:["Recurring access review of the group","One-time review of PIM","Terms of use","SSPR"],a:[0],w:"Group access review for guests."},
{d:"4 Governance",q:"Which license-related feature automates joiner/mover/leaver tasks?",o:["Lifecycle workflows","SSPR","Smart lockout","App Proxy"],a:[0],w:"Part of Entra ID Governance."},
{d:"4 Governance",q:"Users must accept a legal PDF before accessing an app:",o:["Terms of use with CA grant control","MFA registration","Smart lockout","Entitlement catalogue"],a:[0],w:"ToU enforced through Conditional Access."},
{d:"4 Governance",q:"Which service ships identity logs to Log Analytics?",o:["Diagnostic settings","Access packages","SSPR","App roles"],a:[0],w:"Export sign-in/audit logs via diagnostic settings."},
{d:"4 Governance",q:"Which KQL table holds Entra sign-in events in Log Analytics?",o:["SigninLogs","AuditLogs only","SecurityEvent","Heartbeat"],a:[0],w:"SigninLogs (plus non-interactive tables)."},
{d:"4 Governance",q:"Access review reviewers don't respond. Which setting handles this?",o:["If reviewers don't respond action","Fallback password","Smart lockout","Recurrence"],a:[0],w:"Choose no change/remove/approve/take recommendations."}
],
cards:[
["Azure AD is now called…","Microsoft Entra ID."],
["Min licence for Conditional Access?","Entra ID P1."],
["Min licence for Identity Protection / PIM?","Entra ID P2 (or Entra ID Governance for governance features)."],
["User risk remediation?","Secure password change."],
["Sign-in risk remediation?","Require MFA."],
["Dynamic groups need which licence?","Entra ID P1."],
["Smart lockout defaults?","10 failed attempts then 60-second lockout (cloud)."],
["Entitlement management hierarchy?","Catalogue → Access package → Policy."],
["PIM eligible vs active?","Eligible must activate (JIT); active is usable now."],
["System vs user-assigned managed identity?","System: tied to one resource. User: separate, shareable."],
["Delegated vs application permission?","Delegated acts as the user; application acts as the app and needs admin consent."],
["App registration vs enterprise app?","Registration = definition; enterprise app = service principal instance in a tenant."],
["PTA vs PHS?","PTA validates on-prem via agents; PHS syncs hashes to cloud."],
["What does password writeback enable?","SSPR changes flowing back to on-prem AD."],
["Security defaults vs Conditional Access?","Mutually exclusive; defaults are free baseline."],
["Temporary Access Pass?","Time-limited credential to set up passwordless methods."],
["Phishing-resistant methods?","FIDO2, Windows Hello for Business, certificate-based auth."],
["Application Proxy needs…?","A connector (outbound-only) on-prem."],
["Cloud Discovery does what?","Finds shadow IT from traffic logs and scores app risk."],
["CA App Control gives…?","Real-time session monitoring and control via reverse proxy."],
["Admin units do what?","Scope admin roles to a subset of directory objects."],
["Role-assignable group rule?","Must be set at creation; can't be changed."],
["Guest invite restriction types?","Allow list or deny list of domains, not both."],
["Cross-tenant sync?","Automates B2B user provisioning between tenants in one organisation."],
["Access review auto-apply?","Applies decisions automatically at review end."],
["Log retention in Entra?","7 days free, 30 days P1/P2; export for longer."],
["Identity Secure Score?","Percentage score of implemented identity recommendations."],
["Lifecycle workflows?","Automate joiner/mover/leaver tasks (Entra ID Governance)."],
["Break-glass accounts?","Cloud-only emergency Global Admins excluded from CA, monitored."],
["CAE?","Continuous access evaluation: near-real-time token revocation."]
]};
