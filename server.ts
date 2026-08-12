import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Google GenAI client if GEMINI_API_KEY is available
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    company: "Syskode Technologies W.L.L.",
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// AI Endpoint: Summarize Proposal
app.post("/api/ai/summarize-proposal", async (req, res) => {
  try {
    const { proposalText, documentName, leadName } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({
        success: false,
        isFallback: true,
        summary: {
          executiveSummary: `[Fallback Analysis for ${documentName || "Proposal"}] Modern enterprise solution designed for ${leadName || "the client"} with high availability architecture, modular services, and scalable database backends.`,
          customerRequirements: [
            "Centralized web platform with role-based access",
            "Real-time operational dashboard & status notifications",
            "Third-party payment gateway and ERP integrations",
            "Mobile-responsive portal for end users"
          ],
          projectScope: "Full end-to-end development including UI/UX design, core software engineering, integration, QA testing, deployment, and 12-month AMC support.",
          deliverables: [
            "Production Web & Mobile Applications",
            "REST API & Database Schemas",
            "QA Test Case Suites & Execution Reports",
            "User Documentation & System Admin Guides"
          ],
          technologyStack: ["React", "Node.js", "PostgreSQL", "Supabase", "REST/GraphQL APIs", "AWS Cloud"],
          integrations: ["Payment Gateway (BenefitPay/Tap)", "ERP/Zoho Sync", "SMS & Email Notifications"],
          timeline: "12 Weeks (Phase 1: 4 weeks design & specs, Phase 2: 6 weeks core dev & QA, Phase 3: 2 weeks deployment & UAT)",
          commercialTerms: "Standard 40% initial deposit, 40% on UAT signoff, 20% on final production deployment.",
          clientResponsibilities: [
            "Provide brand assets, typography, and logo files",
            "Timely feedback within 3 business days for milestones",
            "Access to client staging servers and domain DNS management"
          ],
          syskodeResponsibilities: [
            "Complete end-to-end development & QA compliance",
            "Weekly sprint progress reporting & staging demos",
            "Deployment to production cloud hosting and 1-year bug fix warranty"
          ],
          exclusions: [
            "Third-party API license fees and SMS gateway costs",
            "Unspecified custom integrations not listed in functional specs"
          ],
          risks: [
            "Dependency on third-party client API response times",
            "Scope expansion if additional payment gateways are requested later"
          ],
          importantClauses: [
            "Warranty valid for 12 months post go-live",
            "IP ownership transfers to client upon 100% invoice settlement"
          ],
          recommendedNextActions: [
            "Schedule technical alignment call with client IT leads",
            "Obtain signed commercial agreement for Phase 1 kickoff"
          ]
        }
      });
    }

    const prompt = `You are a senior IT technical proposal analyst for Syskode Technologies W.L.L.
Analyze the following proposal document for lead "${leadName || "Client"}" (Document: "${documentName || "Proposal.pdf"}"):

Text / Details provided:
${proposalText || "Standard Syskode proposal for enterprise web application development"}

Extract and summarize in JSON format with the following keys:
- executiveSummary (string)
- customerRequirements (array of strings)
- projectScope (string)
- deliverables (array of strings)
- technologyStack (array of strings)
- integrations (array of strings)
- timeline (string)
- commercialTerms (string)
- clientResponsibilities (array of strings)
- syskodeResponsibilities (array of strings)
- exclusions (array of strings)
- risks (array of strings)
- importantClauses (array of strings)
- recommendedNextActions (array of strings)
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const resultText = response.text || "{}";
    const summary = JSON.parse(resultText);

    res.json({
      success: true,
      summary,
    });
  } catch (error: any) {
    console.error("Error in summarize-proposal:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Endpoint: Compare Proposals (Syskode vs Vendor)
app.post("/api/ai/compare-proposals", async (req, res) => {
  try {
    const { syskodeProposal, syskodePricing, competitorName, vendorProposal, vendorPricing } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({
        success: false,
        isFallback: true,
        comparison: {
          matrix: [
            { area: "Development Scope", syskode: "Complete custom full-stack React + Node.js architecture with source code ownership", competitor: "Template-based CMS framework with generic plugins", difference: "Syskode provides custom performance architecture with 0 lock-in" },
            { area: "Core Features", syskode: "Includes multi-user portal, custom workflow, and automated notifications", competitor: "Basic CRUD features without custom workflows", difference: "Syskode covers 100% of requested client requirements" },
            { area: "Technology", syskode: "React 19, TypeScript, PostgreSQL / Supabase, Express, AWS Cloud", competitor: "Legacy PHP / WordPress with heavy plugin dependency", difference: "Syskode offers modern security and micro-latency execution" },
            { area: "Timeline", syskode: "10 Weeks with 2-week agile sprint demos", competitor: "16 Weeks with single end delivery", difference: "Syskode is 37% faster with continuous milestone visibility" },
            { area: "Warranty & AMC", syskode: "12 Months full warranty + 24/7 dedicated SLA support", competitor: "3 Months limited warranty", difference: "Syskode offers 4x longer operational protection" },
            { area: "Pricing & Commercials", syskode: `${syskodePricing ? syskodePricing.finalAmount + " " + syskodePricing.currency : "BHD 4,500"} (All-inclusive)`, competitor: `${vendorPricing ? vendorPricing.finalPrice + " " + vendorPricing.currency : "BHD 5,200"} (Excludes annual license fees)`, difference: "Syskode is more cost-effective with transparent zero hidden fee policy" }
          ],
          syskodeAdvantages: [
            "100% Custom tailored software architecture without third-party plugin license costs",
            "4x longer post-delivery support and warranty period (12 months vs 3 months)",
            "37% faster delivery timeline with agile sprint demos every 2 weeks"
          ],
          competitorAdvantages: [
            "Competitor has pre-built template for faster mock prototyping"
          ],
          missingFeaturesInCompetitor: [
            "No automated background notifications",
            "Missing granular Role-Based Access Control (RBAC)",
            "No dedicated Mobile-Responsive PWA mode"
          ],
          priceDifference: "Syskode is approximately 13.5% lower in total cost while delivering superior custom code and longer support.",
          commercialRisks: [
            "Competitor proposal leaves hosting & domain renewal charges open-ended",
            "Competitor charges extra for API integration post go-live"
          ],
          negotiationStrategy: [
            "Emphasize total cost of ownership (TCO) over 3 years",
            "Highlight Syskode's local Bahrain team and fast SLA response time",
            "Offer complimentary initial 6-month cloud hosting maintenance to close contract"
          ],
          salesTalkingPoints: [
            "We build on enterprise React/Node.js, not brittle website templates.",
            "Our 12-month warranty guarantees zero unexpected maintenance costs for year one.",
            "You get direct weekly access to Syskode project engineers."
          ]
        }
      });
    }

    const prompt = `You are a competitive sales strategy consultant for Syskode Technologies W.L.L.
Compare Syskode's Proposal/Pricing against Competitor/Vendor "${competitorName || "Competitor"}" proposal/pricing:

Syskode Proposal Details: ${JSON.stringify(syskodeProposal || {})}
Syskode Pricing Details: ${JSON.stringify(syskodePricing || {})}

Competitor Proposal Details: ${JSON.stringify(vendorProposal || {})}
Competitor Pricing Details: ${JSON.stringify(vendorPricing || {})}

Generate a structured JSON response with keys:
- matrix (array of objects with { area, syskode, competitor, difference })
- syskodeAdvantages (array of strings)
- competitorAdvantages (array of strings)
- missingFeaturesInCompetitor (array of strings)
- priceDifference (string)
- commercialRisks (array of strings)
- negotiationStrategy (array of strings)
- salesTalkingPoints (array of strings)
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const comparison = JSON.parse(response.text || "{}");
    res.json({ success: true, comparison });
  } catch (error: any) {
    console.error("Error in compare-proposals:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Endpoint: Generate Test Cases
app.post("/api/ai/generate-test-cases", async (req, res) => {
  try {
    const { projectType, projectDescription, modules, websiteUrl } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({
        success: false,
        isFallback: true,
        testCases: [
          {
            module: "Authentication & Roles",
            feature: "User Login",
            scenario: "Verify successful login with valid admin credentials",
            preconditions: "User exists with active Admin role",
            steps: ["Navigate to login page", "Enter valid email and password", "Click Login button"],
            expectedResult: "User is redirected to Dashboard with Admin role permissions active",
            priority: "Critical",
            severity: "Blocker"
          },
          {
            module: "Responsive Design",
            feature: "Mobile Navigation",
            scenario: "Verify menu drawer collapses on mobile resolution (390px)",
            preconditions: "Viewport width set to 390px",
            steps: ["Open application on mobile viewport", "Tap hamburger menu icon", "Select a module item"],
            expectedResult: "Menu drawer smoothly opens, navigates to target view, and closes",
            priority: "High",
            severity: "Major"
          },
          {
            module: "CRUD Operations",
            feature: "Data Persistence",
            scenario: "Verify creating and saving new record with required fields",
            preconditions: "User logged in with write permissions",
            steps: ["Click Quick Add button", "Fill in required fields", "Submit form"],
            expectedResult: "Record is saved, toast notification appears, and table list updates immediately",
            priority: "High",
            severity: "Major"
          },
          {
            module: "Security & Validation",
            feature: "Input Sanitization",
            scenario: "Verify form prevents script injection in text input fields",
            preconditions: "Form modal open",
            steps: ["Enter malicious script tag in text field", "Submit form"],
            expectedResult: "Input is sanitized or safely rendered as plain string without script execution",
            priority: "Critical",
            severity: "Critical"
          },
          {
            module: "Performance",
            feature: "Page Loading",
            scenario: "Verify table rendering completes within 1.5 seconds for 100 items",
            preconditions: "Database populated with 100 records",
            steps: ["Open table view", "Apply filter search"],
            expectedResult: "Results render smoothly with skeleton state during fetch and no layout shift",
            priority: "Medium",
            severity: "Minor"
          }
        ]
      });
    }

    const prompt = `You are a QA lead engineer at Syskode Technologies W.L.L.
Generate structured test cases for project type: "${projectType || "Web Application"}"
Description: "${projectDescription || "Enterprise management portal"}"
Modules specified: ${JSON.stringify(modules || ["Auth", "Dashboard", "CRUD", "Forms", "Security"])}
Target URL/Specs: "${websiteUrl || "N/A"}"

Return JSON as an array of test case objects, each containing:
- module (string)
- feature (string)
- scenario (string)
- preconditions (string)
- steps (array of strings)
- expectedResult (string)
- priority ("Low" | "Medium" | "High" | "Critical")
- severity ("Minor" | "Major" | "Critical" | "Blocker")
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const testCases = JSON.parse(response.text || "[]");
    res.json({ success: true, testCases });
  } catch (error: any) {
    console.error("Error in generate-test-cases:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Endpoint: Project Assistant Analysis
app.post("/api/ai/project-assistant", async (req, res) => {
  try {
    const { action, projectDetails } = req.body;
    const ai = getAIClient();

    if (!ai) {
      return res.json({
        success: false,
        isFallback: true,
        analysis: {
          title: `Project Analysis (${action || "Summary"})`,
          summary: `Project "${projectDetails?.name || "Active Project"}" is currently in ${projectDetails?.status || "Development"} phase with ${projectDetails?.progressPercentage || 65}% progress. Primary deliverables on track with core team assigned.`,
          keyRisks: [
            "Pending client sign-off on staging environment access",
            "3 test cases flagged with major severity requiring developer retest",
            "Domain renewal due in 28 days"
          ],
          recommendedActions: [
            "Schedule mid-sprint client check-in for milestone signoff",
            "Assign lead developer to resolve open QA defect items",
            "Verify SSL auto-renewal status with registrar"
          ],
          checklists: [
            "Verify database backup policy and encryption at rest",
            "Perform cross-browser responsive testing on Safari and Mobile Chrome",
            "Confirm client admin credentials handed over securely"
          ]
        }
      });
    }

    const prompt = `You are the Syskode AI Project Assistant.
Action requested: "${action}"
Project Data: ${JSON.stringify(projectDetails || {})}

Provide a comprehensive JSON response containing:
- title (string)
- summary (string)
- keyRisks (array of strings)
- recommendedActions (array of strings)
- checklists (array of strings)
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const analysis = JSON.parse(response.text || "{}");
    res.json({ success: true, analysis });
  } catch (error: any) {
    console.error("Error in project-assistant:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});


// -----------------------------------------------------------------------------
// Employee / Role / Permission Administration
// Uses the Supabase service-role key ONLY on the Node server. Never expose this
// key through a VITE_* variable or send it to the browser.
// -----------------------------------------------------------------------------
let adminSupabase: SupabaseClient | null = null;

function getAdminSupabase(): SupabaseClient {
  if (adminSupabase) return adminSupabase;
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error("Employee management requires SUPABASE_SERVICE_ROLE_KEY and SUPABASE_URL (or VITE_SUPABASE_URL) in the server .env file.");
  }
  adminSupabase = createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  return adminSupabase;
}

const validRoles = new Set(["Admin", "Management", "Sales", "Project Manager", "Developer", "QA"]);

function profileToClient(row: any) {
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    email: row.email,
    role: row.role,
    department: row.department || undefined,
    phone: row.phone || undefined,
    avatar: row.avatar_url || undefined,
    jobTitle: row.job_title || undefined,
    employeeCode: row.employee_code || undefined,
    status: row.status || "Active",
    permissions: Array.isArray(row.permissions) ? row.permissions : [],
    permissionsCustomized: Boolean(row.permissions_customized)
  };
}

async function requireUserManager(req: any, res: any, next: any) {
  try {
    const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    if (!token) return res.status(401).json({ error: "Missing authenticated session." });
    const admin = getAdminSupabase();
    const { data: authData, error: authError } = await admin.auth.getUser(token);
    if (authError || !authData.user) return res.status(401).json({ error: "Invalid or expired session." });

    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("*")
      .eq("user_id", authData.user.id)
      .maybeSingle();
    if (profileError || !profile) return res.status(403).json({ error: "No employee profile is linked to this account." });
    if (profile.status === "Inactive") return res.status(403).json({ error: "This employee account is inactive." });

    const customPermissions = Array.isArray(profile.permissions) ? profile.permissions : [];
    const canManage = profile.role === "Admin" || (
      profile.permissions_customized
        ? customPermissions.includes("manage_users")
        : profile.role === "Management"
    );
    if (!canManage) return res.status(403).json({ error: "You do not have permission to manage employees." });

    req.syskodeRequester = { authUser: authData.user, profile };
    next();
  } catch (error: any) {
    res.status(500).json({ error: error?.message || "Unable to validate employee management permission." });
  }
}

app.get("/api/admin/users", requireUserManager, async (_req, res) => {
  try {
    const admin = getAdminSupabase();
    const { data, error } = await admin.from("profiles").select("*").order("name");
    if (error) throw error;
    res.json({ users: (data || []).map(profileToClient) });
  } catch (error: any) {
    res.status(500).json({ error: error?.message || "Unable to load employees." });
  }
});

app.post("/api/admin/users", requireUserManager, async (req, res) => {
  try {
    const admin = getAdminSupabase();
    const {
      name, email, password, role = "Sales", department, phone, jobTitle,
      employeeCode, status = "Active", permissions = [], permissionsCustomized = true
    } = req.body || {};

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ error: "Name, email and temporary password are required." });
    }
    if (String(password).length < 8) return res.status(400).json({ error: "Password must be at least 8 characters." });
    if (!validRoles.has(role)) return res.status(400).json({ error: "Invalid employee role." });

    const { data: created, error: createError } = await admin.auth.admin.createUser({
      email: String(email).trim().toLowerCase(),
      password: String(password),
      email_confirm: true,
      user_metadata: { name: String(name).trim() }
    });
    if (createError) throw createError;
    if (!created.user) throw new Error("Supabase did not return the new user.");

    const profilePayload = {
      user_id: created.user.id,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      role,
      department: department || null,
      phone: phone || null,
      job_title: jobTitle || null,
      employee_code: employeeCode || null,
      status: status === "Inactive" ? "Inactive" : "Active",
      permissions: Array.isArray(permissions) ? permissions : [],
      permissions_customized: Boolean(permissionsCustomized)
    };

    let { data: profile, error: updateError } = await admin
      .from("profiles")
      .update(profilePayload)
      .eq("user_id", created.user.id)
      .select("*")
      .maybeSingle();

    if (updateError) throw updateError;
    if (!profile) {
      const inserted = await admin.from("profiles").insert(profilePayload).select("*").single();
      if (inserted.error) throw inserted.error;
      profile = inserted.data;
    }

    res.status(201).json({ user: profileToClient(profile) });
  } catch (error: any) {
    res.status(400).json({ error: error?.message || "Unable to create employee." });
  }
});

app.patch("/api/admin/users/:profileId", requireUserManager, async (req: any, res) => {
  try {
    const admin = getAdminSupabase();
    const { data: existing, error: existingError } = await admin
      .from("profiles").select("*").eq("id", req.params.profileId).maybeSingle();
    if (existingError) throw existingError;
    if (!existing) return res.status(404).json({ error: "Employee not found." });

    const body = req.body || {};
    if (body.role && !validRoles.has(body.role)) return res.status(400).json({ error: "Invalid employee role." });

    const authChanges: any = {};
    if (body.email && body.email !== existing.email) {
      authChanges.email = String(body.email).trim().toLowerCase();
      authChanges.email_confirm = true;
    }
    if (body.password) {
      if (String(body.password).length < 8) return res.status(400).json({ error: "Password must be at least 8 characters." });
      authChanges.password = String(body.password);
    }
    if (Object.keys(authChanges).length) {
      const { error } = await admin.auth.admin.updateUserById(existing.user_id, authChanges);
      if (error) throw error;
    }

    const update: any = {};
    const mappings: Record<string, string> = {
      name: "name", email: "email", role: "role", department: "department", phone: "phone",
      jobTitle: "job_title", employeeCode: "employee_code", status: "status",
      permissions: "permissions", permissionsCustomized: "permissions_customized"
    };
    for (const [clientKey, dbKey] of Object.entries(mappings)) {
      if (body[clientKey] !== undefined) update[dbKey] = body[clientKey];
    }
    if (update.email) update.email = String(update.email).trim().toLowerCase();
    update.updated_at = new Date().toISOString();

    const { data: profile, error } = await admin.from("profiles").update(update).eq("id", existing.id).select("*").single();
    if (error) throw error;
    res.json({ user: profileToClient(profile) });
  } catch (error: any) {
    res.status(400).json({ error: error?.message || "Unable to update employee." });
  }
});

app.delete("/api/admin/users/:profileId", requireUserManager, async (req: any, res) => {
  try {
    const admin = getAdminSupabase();
    const { data: existing, error } = await admin.from("profiles").select("*").eq("id", req.params.profileId).maybeSingle();
    if (error) throw error;
    if (!existing) return res.status(404).json({ error: "Employee not found." });
    if (existing.user_id === req.syskodeRequester.authUser.id) {
      return res.status(400).json({ error: "You cannot delete the account you are currently signed in with." });
    }
    const deleted = await admin.auth.admin.deleteUser(existing.user_id);
    if (deleted.error) throw deleted.error;
    res.json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error?.message || "Unable to delete employee." });
  }
});

// Vite middleware in development or static serve in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Syskode Project Hub server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
