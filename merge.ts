import fs from 'fs';

const scraped = JSON.parse(fs.readFileSync('scraped_results.json', 'utf-8'));
let existingData = fs.readFileSync('src/data.ts', 'utf-8');

// The existing file exports `siteData` as a JS object.
// We can just parse it or reconstruct it.
// Actually, it's easier to just generate a new data.ts file with all the data.

const allData: Record<string, any> = {};

// Manually add the first 5 pages we already had
allData["Home"] = {
  title: "Home - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Your cybersecurity upgraded

For Growth-Stage technology-oriented companies, we replace multi-vendor, fragmented security with one accountable CISO leadership, compliance, and technical execution under one roof.

## Stop managing consultants. Start owning security
Traditional consultants deliver PDFs and move on. IT service providers close tickets without owning the broader context. The result is fragmented decisions, slow execution, and gaps that appear exactly where responsibility is unclear. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm brings senior CISO leadership backed by hands-on technical execution, ensuring that strategic decisions and external requirements are translated directly into policy, code, configuration, and hardened infrastructure.

## CISO as a service
Strategic leadership aligned with business goals. We define the roadmap, manage the budget, and face your board and investors-taking full responsibility.

## Compliance & Audit Readiness
End-to-end preparation for ISO 27001, SOC 2, GDPR, and HIPAA. We handle policy writing, risk assessments, and audit defense.

## AppSec, Cloud & GenAI
Deep technical execution. From hardening Kubernetes and CI/CD pipelines to securing GenAI adoption. We embed security directly into your R&D.

## Incident Response
24/7 readiness and real-time crisis management. We don’t just advise; we contain, remediate, and recover, minimizing impact.

## Expertise as a service
For organizations with internal security teams needing specialized support. We augment your capabilities with deep expertise across broad strategic initiatives like executive tabletops and comprehensive risk assessments, alongside niche technical domains such as Cloud Native security, Kubernetes hardening, and GenAI defense. We empower your team to move faster and securely.

## Strategic Risk Assessment & Threat Modeling
Identify, analyze, and evaluate potential cyber threats and vulnerabilities.

## Advanced Penetration Testing & Red Teaming
Assess network or product security from an internal and external perspective by simulating an attack by highly experienced offensive security experts.

## Advanced AppSec, Cloud & GenAI Security
Deep-dive architectural assessments and specialized security reviews. We augment your internal teams with niche expertise in Kubernetes, AI, and Complex Cloud Architectures.

## Governance, Risk & Compliance (GRC)
Guiding & actively leading the process towards achieving and maintaining governance, compliance and certification of multiple, information security and cyber laws and regulations.

## Human Risk Management & Advanced Training
Deploying phishing attack simulations to identify weaknesses and executing awareness education programs to promote awareness and readiness.

## Business Continuity & Disaster Recovery (BCP/DRP)
Developing and practically testing a set of policies and processes designed to ensure an organization can maintain minimal viable service and recover ASAP – during a major disruption.

## Leading the conversation
Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm spearheads CloudAppSec IL, a vibrant ecosystem of 1,800+ professionals. This community serves as our continuous source of real-world intelligence, benchmarking, and practical experience.
The Leadership Forum:
- For founders: Secure design partners, receive professional validation, and accelerate market fit.
- For CISOs & Cybersecurity Leaders: Gain early access to innovation, advisory roles, and investment opportunities.

## Expanding our capabilities: The technical execution arm
As part of Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm’s growth, we established Up Defense to provide pragmatic, hands-on SecOps & IR solutions for Cloud and SaaS security challenges. While Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm leads strategy and management, Up Defense serves as the dedicated technical arm, specializing in deep system integration, practical implementation, ongoing operations, and continuous improvement of defensive infrastructure.

## Ownership, not advice
We don’t just consult. We take responsibility for execution. Our methodology is centered on moving security initiatives from planning to delivery, working closely with clients to achieve meaningful outcomes. We stay involved end to end, ensuring security work is completed, not just recommended.

## Built for modern product companies
Our work is shaped by how modern technology companies actually operate. Cloud-native environments, fast-moving R&D teams, CI/CD pipelines, and the practical adoption of GenAI are at the center of what we do. This focus comes from years of hands-on work with SaaS and product organizations, combined with active leadership in one of Israel’s largest Cloud & AppSec professional communities.
`
};

allData["About Us"] = {
  title: "About us - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# About us

## Our Story
Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm was built through years of hands-on work with technology organizations.
Since 1999, Chen Sheffer has built practical security and IT capabilities grounded in real systems, real business constraints, and full delivery accountability. His experience spans integrators, distributors, consulting firms, and diverse software and hardware vendors—providing a balanced, field-proven perspective.
Today, Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm operates as a consulting firm. I work closely with founders, executives, and engineering teams, taking responsibility for security end to end and aligning it with how modern product companies actually operate.

## Professional Expertise
Chen Sheffer works with organizations and professionals across Israel’s homeland security and defense ecosystem, bringing a pragmatic, high-trust approach to cybersecurity and privacy. He helps businesses solve complex challenges and deliver measurable results across diverse industries.

## Our services
Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm offers two distinct models of engagement to meet the needs of organizations at different stages of cybersecurity maturity.

## Security as a Service
For organizations without an in-house CISO or security team, we serve as an all-in-one partner. From strategic leadership to operational execution, we provide comprehensive solutions to help you navigate cybersecurity challenges.

## Expertise as a Service
For organizations with established security teams, we offer specialized domain expertise to complement your existing capabilities. Whether you need support for risk assessments, compliance, or advanced technical challenges, our experts provide tailored insights and actionable solutions.

## Our culture
Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm operates as a close-knit, client-focused organization that values collaboration and innovation. As a family-owned business, we believe in creating meaningful partnerships with our clients, prioritizing their success as if it were our own.
Our philosophy is rooted in continuous improvement and adaptability. We set ambitious goals while embracing a culture of iteration and growth, ensuring that our clients remain resilient and prepared in the face of evolving cybersecurity threats.
`
};

allData["CISO as a Service"] = {
  title: "CISO as a Service - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# CISO as a Service

**The Value Prop – Ownership & Scale.** Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm provides a complete, scalable security office that replaces the need for a fragmented mix of vendors or an expensive full-time hire. We don’t just advise; we integrate directly into your management team, taking full accountability for your security posture. Our model ensures your security strategy evolves in lockstep with your business growth, funding rounds, and customer demands.

**The Differentiator – Built for Product Companies.** Our core expertise lies in securing growth-stage product companies running on modern tech stacks. Unlike traditional consultants who deliver reports and leave, we specialize in SaaS platforms, cloud-native architectures, and agile R&D environments. We ensure security is embedded into the product lifecycle and infrastructure, enabling you to sell to enterprise customers without slowing down development.

**The Model – Leadership + Execution.** This service delivers a “One-Stop-Shop” capability: A senior CISO to lead strategy and governance, backed by a multidisciplinary team of DevSecOps, GRC, and Cloud experts to handle execution. This means strategic decisions are immediately translated into action—whether it’s preparing for an audit, hardening Kubernetes clusters, or automating security within your CI/CD pipelines.

**The Outcome – Confidence.** By combining executive leadership with hands-on technical execution, Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm provides a proactive defense posture that satisfies investors, auditors, and board members. We manage the budget, handle the vendors, and own the risks, allowing your leadership team to focus entirely on building and scaling the business.

## Key tasks
- **Own the Roadmap:** Design and execute a cybersecurity strategy aligned with business goals and go-to-market needs.
- **Compliance Leadership:** Lead end-to-end preparation and maintenance for SOC 2, ISO 27001, GDPR, and HIPAA.
- **Risk Management:** Continuous identification and mitigation of risks across cloud, code, and organizational processes.
- **SecOps & DevSecOps:** Oversee daily security operations and the integration of security tools into the CI/CD pipeline.
- **Crisis Management:** 24/7 leadership for incident response (IR) and business continuity planning.
- **Board & Sales Support:** Represent the company’s security posture in front of the board, investors, and enterprise customers.
- **Vendor Management:** Assess and manage third-party risks and security vendors (TPRM).
`
};

allData["Compliance & Audit Readiness"] = {
  title: "Compliance & Audit Readiness - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Compliance & Audit Readiness

**Business Focus.** For growth-stage technology companies, compliance is not just about checking boxes; it is a critical gateway to enterprise sales. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm transforms compliance from a bureaucratic hurdle into a business accelerator. We take full ownership of the certification lifecycle, ensuring you meet the rigorous demands of your customers and regulators without slowing down your operations.

**End-to-End Ownership.** Unlike traditional consultants who leave you with a list of “gaps” to fix, our team executes the work. We write the policies, implement the controls, collect the evidence, and manage the audit platforms (such as Vanta or Drata). When the audit day comes, we are the ones in the room defending your posture in front of the auditor.

**Integrated GRC.** Our approach integrates Governance, Risk, and Compliance (GRC) directly into your company’s DNA. We align global standards (ISO 27001, SOC 2, GDPR, HIPAA) with your specific business logic and R&D processes. This ensures that maintaining compliance doesn’t become a friction point for your developers or operations teams.

**Beyond the Certificate.** Compliance is an ongoing commitment. We manage the continuous monitoring of your controls and handle the increasing flow of security questionnaires from your prospective clients. By managing Third-Party Risk (TPRM) and evolving regulations, we ensure your “trust badge” remains valid and effective year-round.

## Key tasks
- **Audit Readiness & Defense:** Lead end-to-end preparation for SOC 2, ISO 27001, and HIPAA, including representation during external audits.
- **Policy & Control Implementation:** Design, write, and implement tailored security policies that fit your specific tech stack and culture.
- **Sales Enablement:** Rapidly answer security questionnaires (RFPs) and represent your security posture in calls with enterprise prospects.
- **Third-Party Risk Management (TPRM):** Assess and monitor the security posture of your vendors and supply chain.
- **Privacy & GDPR/CCPA:** Implement privacy frameworks, data mapping, and Data Subject Request (DSR) workflows.
- **Continuous Monitoring:** Utilize automation tools to ensure controls remain effective 24/7, not just before an audit.
`
};

allData["Incident Response (IR)"] = {
  title: "Incident Response (IR) - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Incident Response (IR)

**The “911” for Tech Companies.** For a growth-stage company, a cyber incident can freeze business operations and damage trust. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm acts as your dedicated rapid response team, on standby 24/7. When a crisis hits, we step in immediately to assume command of the situation, providing the cool-headed leadership and technical expertise needed to navigate the chaos.

**Specialized in Modern Threats.** Traditional IR providers focus on office networks and endpoints. We specialize in the environments that matter most to you: Production Cloud, Kubernetes clusters, SaaS applications, and AI pipelines. Whether it’s a compromised AWS root account, a malicious code injection, or a data leak from an LLM, our team speaks the language of your infrastructure and knows exactly where to look.

**Proactive Preparation.** Effectiveness in a crisis is determined by preparation. As part of our managed service, we don’t just wait for the phone to ring. We build tailored Incident Response Plans (IRPs) specific to your tech stack, conduct “Tabletop” simulation exercises with your management, and ensure logging and monitoring are correctly configured to allow for rapid investigation when seconds count.

**Business Resilience.** Our goal is not just to stop the attack, but to get you back to business. We manage the entire lifecycle of the incident—from immediate containment and forensic root-cause analysis to complete eradication and recovery. We also support your communication strategy, helping you draft transparent updates for customers, partners, and investors.

## Key tasks
- **24/7 Emergency Response:** Immediate mobilization of expert teams to contain active breaches and minimize impact.
- **Cloud & App Investigation:** Specialized forensic analysis of AWS/Azure/GCP logs, CI/CD pipelines, and application code.
- **Containment & Eradication:** Active remediation to lock out attackers, patch vulnerabilities, and secure compromised assets.
- **Preparation & Drills:** Development of custom IR playbooks and execution of executive Tabletop exercises.
- **Root Cause Analysis (RCA):** Deep investigation to understand exactly how the breach happened and how to prevent recurrence.
- **Crisis Management Support:** Guidance on regulatory reporting (GDPR/SEC) and stakeholder communication during an event.
`
};

allData["Human Risk Management & Advanced Training"] = {
  title: "Human Risk Management & Advanced Training - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Human Risk Management & Advanced Training

Beyond basic phishing. We validate and harden your organization's "Human Operating System"—from user awareness and physical security to executive crisis drills and secure coding for R&D.

- Phishing simulations
- Threat and vulnerability education
- Policy and compliance awareness
- Incident response preparedness

**Strategic Culture Building.** For large enterprises, “Security Awareness” often becomes a compliance checkbox. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm changes the narrative. We treat the human factor as a critical attack surface that requires patching, just like your servers. We build a proactive security culture that empowers employees to recognize anomalies, not just fear them.

**Full-Spectrum Simulations.** Real attackers don’t stop at email. Neither do we. Our Red Team consultants conduct multi-vector social engineering campaigns tailored to your specific industry threats. This includes sophisticated Phishing, Smishing (SMS), and Vishing (Voice) attacks, as well as Physical Security assessments (Tailgating, badge cloning) to test your facility’s defenses against unauthorized entry.

**Role-Specific Technical Training.** Generic training doesn’t work for technical teams. We deliver specialized workshops for your R&D and DevOps units, focusing on Secure Coding, Cloud Security, and AI safety. Using hands-on platforms (like SecureFlag), we challenge your developers to fix real vulnerabilities in code, bridging the gap between security theory and daily engineering reality.

**Executive & Board Readiness.** Cyber resilience starts at the top. We facilitate high-stakes Executive Tabletop Exercises designed to test your management’s decision-making under fire. We simulate ransomware scenarios, data leaks, and PR crises to ensure your leadership team knows exactly how to communicate, decide, and act when a real incident occurs.

## Key tasks
- **Advanced Social Engineering:** Execute targeted Phishing, Smishing, and Vishing campaigns to test user vigilance.
- **Physical Red Teaming:** Conduct on-site physical infiltration tests to assess facility security and employee response.
- **Executive Tabletop Drills:** Facilitate crisis simulations for the C-Suite and Board to practice decision-making and communication.
- **Developer Security Training:** Deliver hands-on Secure Coding and Cloud Security workshops tailored to your tech stack.
- **GenAI Safety Workshops:** Train teams on the secure use of AI tools, focusing on data privacy and prompt injection risks.
- **Culture Strategy:** Design annual awareness roadmaps, digital campaigns, and internal policies to sustain long-term resilience.
`
};

allData["AppSec, Cloud & GenAI Security"] = {
  title: "AppSec, Cloud & GenAI Security - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# AppSec, Cloud & GenAI Security

Deep technical execution embedded directly into your R&D. We secure your Code, Kubernetes infrastructure, and AI pipelines without slowing down innovation.

- Secure SDLC
- Data security
- Cloud security
- Secure AI adoption

**Embedded Partnership.** For modern product companies, security cannot be a bottleneck. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm integrates directly into your R&D and DevOps processes, acting as your internal AppSec and Cloud Security engineers. We bridge the gap between security requirements and engineering reality, ensuring that your product is secure by design from the first line of code to production deployment.

**Cloud-Native & Kubernetes Mastery.** We live and breathe modern infrastructure. Our team specializes in hardening Kubernetes clusters, Container environments, and Multi-Cloud architectures (AWS/Azure/GCP). We move beyond basic configuration checks to implement robust “Infrastructure as Code” (IaC) scanning and real-time runtime protection, ensuring your foundation is solid and resilient against advanced attacks.

**GenAI & LLM Security.** As you adopt AI, new risks emerge. We provide specialized protection for your GenAI initiatives, from preventing Prompt Injection and Data Leakage in public LLMs to securing the MLOps pipelines of your internal models. We help you define usage policies and implement technical controls (like LLM Firewalls) that allow your team to leverage AI safely.

**Automation & Culture.** Manual security reviews don’t scale. We automate security testing (SAST/DAST/SCA) directly into your CI/CD pipelines, catching vulnerabilities before they merge. Beyond tools, we invest in your people. Through tailored hands-on training (using platforms like SecureFlag), we transform your developers into security champions, reducing the number of bugs introduced in the first place.

## Key tasks
- **Secure SDLC Implementation:** Embed automated security gates (SAST, DAST, SCA) into CI/CD pipelines (GitHub/GitLab/Jenkins).
- **Kubernetes Hardening:** Secure cluster configurations, manage network policies, and implement runtime defense for containerized workloads.
- **GenAI Risk Management:** Assess and mitigate risks associated with LLM adoption, including prompt injection, model theft, and data privacy.
- **Secure Architecture Reviews:** Partner with R&D architects during the design phase to identify threats (Threat Modeling) before coding begins.
- **Secrets Management:** Implement robust policies and tools to detect and prevent hardcoded credentials and API keys in code.
- **Developer Training:** Deliver role-specific, hands-on secure coding workshops to build a security-first engineering culture.
- **Cloud Security Posture (CSPM):** Continuous monitoring and remediation of cloud misconfigurations and compliance drifts.
`
};

allData["Business Continuity & Disaster Recovery (BCP/DRP)"] = {
  title: "Business Continuity & Disaster Recovery (BCP/DRP) - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Business Continuity & Disaster Recovery (BCP/DRP)

Operational resilience tested against real-world cyber threats. We turn static documents into actionable, battle-tested recovery playbooks.

- Business impact analysis
- Crisis management
- Plan development
- Testing and maintenance

**Cyber-Focused Resilience.** Traditional IT Disaster Recovery often fails in the face of modern cyber attacks. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm shifts the focus from simple “outage recovery” to Cyber Resilience. We help large enterprises design strategies specifically built to withstand and recover from destructive events like Ransomware, Wiper malware, and hostile insider threats, ensuring business survival when digital assets are compromised.

**Strategic Impact Analysis (BIA).** Resilience starts with understanding what matters most. We conduct deep Business Impact Analyses (BIA) to identify your organization’s “Crown Jewels” and critical dependencies. We don’t just map servers; we map business processes, defining realistic Recovery Time Objectives (RTO) and Recovery Point Objectives (RPO) that align with your actual risk tolerance and executive expectations.

**Validation Through Simulation.** A plan is only as good as its last test. We believe in rigorous validation. Our experts facilitate complex simulation exercises—from executive Tabletop simulations that test crisis decision-making to technical DR drills that verify backup integrity and system restoration. We expose the gaps in communication and technology before a crisis hits, not during one.

**Compliance & Evolution.** Regulatory pressure for resilience (such as DORA, ISO 22301, and GDPR) is increasing. We ensure your continuity frameworks meet global standards while remaining agile. As your infrastructure evolves to the cloud or adopts new technologies, we update your recovery strategies to ensure they remain effective and compliant, treating BCP as a living lifecycle rather than a one-time project.

## Key tasks
- **Cyber Recovery Strategy:** Design specialized recovery playbooks for Ransomware and destructive cyber events.
- **Business Impact Analysis (BIA):** Map critical business processes and define precise RTO/RPO metrics.
- **Simulation & Testing:** Execute realistic Tabletop exercises and technical DR drills to validate readiness.
- **Backup Integrity Reviews:** Assess the security and immutability of backup architectures against advanced threats.
- **Crisis Management Frameworks:** Define clear roles, responsibilities, and communication protocols for crisis scenarios.
- **Compliance Alignment:** Ensure BCP/DRP frameworks align with ISO 22301, DORA, and other regulatory standards.
`
};

allData["Governance, Risk & Compliance (GRC)"] = {
  title: "Governance, Risk & Compliance (GRC) - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Governance, Risk & Compliance (GRC)

Strategic Security Leadership backed by a Technical Execution Team. We own your security roadmap, compliance, and operations.

- GDPR: EU regulation
- ISO 27K family
- HIPAA: US healthcare regulation
- PCI DSS: Security standard

**Strategic Extension.** For Enterprise CISOs, the regulatory landscape is shifting faster than internal teams can adapt. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm acts as a specialized extension of your GRC office. We don’t just “check boxes”; we provide the high-level expertise needed to interpret complex emerging regulations and integrate them into your existing corporate governance frameworks without stifling business velocity.

**Navigating New Frontiers (AI & DORA).** New mandates require new expertise. We specialize in closing the knowledge gap for emerging standards such as the EU AI Act, NIST AI RMF, and DORA. We help you conduct specific gap analyses for these new domains, ensuring your organization is prepared for the next wave of enforcement regarding operational resilience and artificial intelligence.

**TPRM at Scale.** Managing Third-Party Risk for thousands of vendors is an operational nightmare. We help organizations move beyond manual questionnaires to build scalable Third-Party Risk Management (TPRM) programs. We design the methodology, categorize vendors by risk tier, and help implement automation tools that streamline the assessment process across the supply chain.

**Optimization & Automation.** We help mature organizations transition from spreadsheet-based compliance to automated GRC platforms. By optimizing your control frameworks and unifying cross-jurisdictional requirements (mapping GDPR, ISO, and NIST together), we reduce the “Compliance Fatigue” experienced by your technical teams and provide clearer visibility to the Board.

## Key tasks
- **Emerging Regulation Readiness:** Conduct Gap Analysis and readiness assessments for the EU AI Act, DORA, and SEC Cyber Rules.
- **TPRM Program Design:** Architect scalable Third-Party Risk Management frameworks and optimize vendor onboarding flows.
- **AI Governance:** Establish policies and controls for the safe and compliant adoption of GenAI across the enterprise.
- **Unified Control Frameworks:** Map and harmonize overlapping controls (ISO/NIST/SOC2) to reduce audit duplication.
- **Board Advisory & Reporting:** Develop metrics and executive dashboards to effectively communicate risk posture to stakeholders.
- **Internal Audit Support:** Provide specialized "Pre-Audit" validation for complex environments before the external auditors arrive.
`
};

allData["Advanced AppSec, Cloud & GenAI Security"] = {
  title: "Advanced AppSec, Cloud & GenAI Security - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Advanced AppSec, Cloud & GenAI Security

Deep-dive architectural assessments and specialized security reviews. We augment your internal teams with niche expertise in Kubernetes, AI, and Complex Cloud Architectures.

- Secure SDLC
- Data security
- Cloud security
- Secured AI adoption

**Specialized Force Multiplier.** Enterprise security teams are often stretched thin by daily operations. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm steps in as a specialized task force for your most complex challenges. Whether you are migrating a legacy core to the cloud, deploying a new GenAI customer agent, or refactoring your Kubernetes infrastructure, we provide the deep technical validation and architectural guidance that internal generalists often lack.

**Secure by Design Architecture.** Fixing vulnerabilities in production is costly. We partner with your Enterprise Architects during the design phase to perform rigorous Threat Modeling and secure architecture reviews. We identify logical flaws and structural weaknesses in your cloud-native applications before a single line of code is written, ensuring your new initiatives are built on a solid security foundation.

**GenAI Red Teaming & Risk.** Adopting AI at an enterprise scale introduces novel attack surfaces. We offer specialized AI Red Teaming services to test your LLM implementations against Prompt Injection, Jailbreaking, and Data Leakage. We help you define technical guardrails and governance policies, allowing the organization to innovate with AI without exposing sensitive corporate IP.

**Infrastructure & K8s Assessment.** Kubernetes is complex and easy to misconfigure. Our experts conduct deep-dive Kubernetes Security Assessments and Cloud Configuration Reviews (AWS/Azure/GCP). We move beyond automated CSPM alerts to analyze identity permissions, network segmentation, and container runtime configurations, delivering actionable roadmaps to harden your critical infrastructure against sophisticated attackers.

## Key tasks
- **Secure Architecture Reviews:** Deep analysis of system designs and cloud architectures to identify structural risks (Secure by Design).
- **GenAI Red Teaming:** Adversarial simulation against LLMs to uncover vulnerabilities like prompt injection and data extraction.
- **Kubernetes Hardening Assessments:** Comprehensive manual and automated reviews of K8s clusters and container environments.
- **Threat Modeling:** Structured workshops to identify threats and define mitigations for critical business applications.
- **SDLC Maturity Assessment:** Evaluate and improve your internal secure development lifecycle, tooling, and processes.
- **Cloud Security Deep Dives:** Advanced manual review of IAM policies, network configurations, and secret management strategies.
- **Secrets & Identity Strategy:** Design enterprise-grade strategies for non-human identity management and secrets governance.
`
};

allData["Advanced Penetration Testing & Red Teaming"] = {
  title: "Advanced Penetration Testing & Red Teaming - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Advanced Penetration Testing & Red Teaming

Beyond compliance checkboxes. We simulate sophisticated adversaries to validate your defenses across Cloud, APIs, IoT, and Critical Infrastructure.

- Penetration testing
- Social engineering testing
- White box / black box / gray box
- Red / blue / purple teaming

**Adversarial Mindset.** For mature organizations, standard vulnerability scans are not enough. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm delivers offensive security assessments driven by human creativity, not just automated tools. Our ethical hackers mimic the tactics, techniques, and procedures (TTPs) of real-world attackers, chaining together minor vulnerabilities to expose critical paths to your organization’s “Crown Jewels.”

**Modern Attack Surface (API & Cloud).** As architectures shift to microservices, APIs have become the primary attack vector. We specialize in deep API Exploitation simulations, moving beyond standard OWASP Top 10 checks to test for complex authorization flaws (BOLA/BFLA) and logic gaps. Whether it’s a cloud-native SaaS or a legacy internal network, we validate the integrity of your perimeter and internal segmentation.

**Specialized OT, IoT & SCADA.** Security doesn’t end at the IT network. We provide specialized assessments for IoT devices and SCADA/OT environments. Our team understands the delicate nature of operational technology, conducting rigorous testing to identify weaknesses in connected devices and industrial control systems without disrupting critical operational availability.

**Red Teaming & Blue Team Validation.** The ultimate test of your defense is a live fire drill. Our Red Team operations simulate a full-scope, stealthy attack—combining cyber, physical, and social engineering vectors—to test not just your walls, but your Blue Team’s ability to detect and respond. We provide a detailed “After Action Report” that turns a simulated breach into a powerful learning moment for your SOC.

## Key tasks
- **Application & API Penetration Testing:** Deep manual testing of Web, Mobile, and API logic (focus on Business Logic flaws).
- **Red Team Operations:** Full-scope adversarial simulations to test detection and response capabilities (Blue Team validation).
- **IoT & SCADA Assessments:** Specialized security testing for connected devices, firmware, and industrial control systems.
- **Cloud Infrastructure Testing:** Assessing AWS/Azure/GCP configurations and container escapes within complex environments.
- **Internal & External Network PT:** Validating network segmentation, Active Directory security, and perimeter resilience.
- **Remediation Guidance:** Providing developer-friendly reports with reproduction steps and verified re-testing.
`
};

allData["Strategic Risk Assessment & Threat Modeling"] = {
  title: "Strategic Risk Assessment & Threat Modeling - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Strategic Risk Assessment & Threat Modeling

Move beyond automated scanners. We map your attack surface to business criticality, helping you identify and prioritize the vulnerabilities that actually matter.

- Threat modeling
- Vulnerability assessment
- Security auditing
- Risk management frameworks

**Context Over Volume.** Enterprise security teams are often drowning in vulnerability data but starving for context. Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm shifts the focus from “counting bugs” to Risk Prioritization. We analyze your vulnerability landscape through the lens of business impact, distinguishing between theoretical risks and immediate threats that could disrupt your critical operations.

**Threat Modeling & Design.** Automated tools miss the biggest risks: logical flaws and architectural errors. Our consultants conduct structured Threat Modeling workshops for your critical applications and infrastructure. We deconstruct your system designs to identify inherent weaknesses—such as broken authorization logic or unencrypted data flows—before they can be exploited in production.

**Attack Surface Management.** Your perimeter is constantly expanding. We provide a holistic assessment of your External Attack Surface, mapping shadow IT, forgotten assets, and exposed APIs. We validate not just technical vulnerabilities, but also operational gaps in how your organization detects and responds to exposures in real-time.

**From Findings to Strategy.** A list of CVEs is not a strategy. We translate our findings into a pragmatic Remediation Roadmap. We help you categorize risks based on exploitability and asset value, providing your IT and R&D teams with clear, prioritized paths for mitigation that align with your available resources and maintenance windows.

## Key tasks
- **Contextual Vulnerability Analysis:** Validate and prioritize automated scan results based on environmental context and exploitability.
- **Structured Threat Modeling:** Conduct workshops to identify design flaws and logic gaps in critical systems (STRIDE/PASTA).
- **Attack Surface Mapping:** Discovery and analysis of internet-facing assets, Shadow IT, and exposed services.
- **Supply Chain Risk Assessment:** Evaluate the security posture of critical third-party dependencies and software components.
- **Security Maturity Assessment:** Benchmark your current posture against industry frameworks (NIST/CIS) and define a growth plan.
- **Remediation Roadmapping:** Develop actionable, phased plans to reduce technical debt and harden the environment.
`
};

allData["Contact Us"] = {
  title: "Contact Us - Chensheffer.com — Your trusted CISO & DPO advisory and consulting firm",
  content: `
# Contact Us

Ready to upgrade your cybersecurity? Get in touch with us today.

**Email:** info@chensheffer.com
**Phone:** +972-54-7566041
**Address:** yael rom 15 peth tikva

We look forward to hearing from you.
`
};

// Add the scraped ones only if they don't exist
for (const [key, value] of Object.entries(scraped)) {
  if (!allData[key]) {
    allData[key] = value;
  }
}

const fileContent = 'export const siteData = ' + JSON.stringify(allData, null, 2) + ';';
fs.writeFileSync('src/data.ts', fileContent);
console.log('Successfully updated src/data.ts');
