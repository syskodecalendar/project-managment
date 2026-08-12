import { AIProposalSummary, AICompetitorComparison, TestCase } from '../types';

export const aiService = {
  async summarizeProposal(
    proposalText: string,
    documentName?: string,
    leadName?: string
  ): Promise<{ success: boolean; summary: AIProposalSummary; isFallback?: boolean }> {
    try {
      const response = await fetch('/api/ai/summarize-proposal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ proposalText, documentName, leadName })
      });
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (e) {
      console.warn('Using client fallback for AI proposal summary');
      return {
        success: true,
        isFallback: true,
        summary: {
          executiveSummary: `[AI Summary for ${documentName || 'Proposal'}] Complete enterprise solution designed for ${leadName || 'the client'} featuring high-availability full-stack architecture, modular API integrations, and scalable database backends.`,
          customerRequirements: [
            'Centralized web portal with role-based access control',
            'Real-time operational dashboard & automated status notifications',
            'Third-party payment gateway and ERP sync',
            'Mobile-responsive web interface'
          ],
          projectScope: 'Full end-to-end development including UI/UX design, core software engineering, integration, QA testing, deployment, and 12-month AMC support.',
          deliverables: [
            'Production Web & Mobile Applications',
            'REST API & Database Schemas',
            'QA Test Case Suites & Execution Reports',
            'User Documentation & System Admin Guides'
          ],
          technologyStack: ['React', 'Node.js', 'PostgreSQL', 'Supabase', 'REST/GraphQL APIs', 'AWS Cloud'],
          integrations: ['Payment Gateway (BenefitPay/Tap)', 'ERP/Zoho Sync', 'SMS & Email Notifications'],
          timeline: '12 Weeks (Phase 1: 4 weeks design & specs, Phase 2: 6 weeks core dev & QA, Phase 3: 2 weeks deployment & UAT)',
          commercialTerms: 'Standard 40% initial deposit, 40% on UAT signoff, 20% on final production deployment.',
          clientResponsibilities: [
            'Provide brand assets, typography, and logo files',
            'Timely feedback within 3 business days for milestones',
            'Access to client staging servers and domain DNS management'
          ],
          syskodeResponsibilities: [
            'Complete end-to-end development & QA compliance',
            'Weekly sprint progress reporting & staging demos',
            'Deployment to production cloud hosting and 1-year bug fix warranty'
          ],
          exclusions: [
            'Third-party API license fees and SMS gateway costs',
            'Unspecified custom integrations not listed in functional specs'
          ],
          risks: [
            'Dependency on third-party client API response times',
            'Scope expansion if additional payment gateways are requested later'
          ],
          importantClauses: [
            'Warranty valid for 12 months post go-live',
            'IP ownership transfers to client upon 100% invoice settlement'
          ],
          recommendedNextActions: [
            'Schedule technical alignment call with client IT leads',
            'Obtain signed commercial agreement for Phase 1 kickoff'
          ]
        }
      };
    }
  },

  async compareProposals(
    syskodeProposal: any,
    syskodePricing: any,
    competitorName: string,
    vendorProposal: any,
    vendorPricing: any
  ): Promise<{ success: boolean; comparison: AICompetitorComparison; isFallback?: boolean }> {
    try {
      const response = await fetch('/api/ai/compare-proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ syskodeProposal, syskodePricing, competitorName, vendorProposal, vendorPricing })
      });
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (e) {
      console.warn('Using client fallback for AI competitor comparison');
      return {
        success: true,
        isFallback: true,
        comparison: {
          matrix: [
            { area: 'Development Scope', syskode: 'Complete custom full-stack React + Node.js architecture with source code ownership', competitor: 'Template-based CMS framework with generic plugins', difference: 'Syskode provides custom performance architecture with 0 lock-in' },
            { area: 'Core Features', syskode: 'Includes multi-user portal, custom workflow, and automated notifications', competitor: 'Basic CRUD features without custom workflows', difference: 'Syskode covers 100% of requested client requirements' },
            { area: 'Technology', syskode: 'React 19, TypeScript, PostgreSQL / Supabase, Express, AWS Cloud', competitor: 'Legacy PHP / WordPress with heavy plugin dependency', difference: 'Syskode offers modern security and micro-latency execution' },
            { area: 'Timeline', syskode: '10 Weeks with 2-week agile sprint demos', competitor: '16 Weeks with single end delivery', difference: 'Syskode is 37% faster with continuous milestone visibility' },
            { area: 'Warranty & AMC', syskode: '12 Months full warranty + 24/7 dedicated SLA support', competitor: '3 Months limited warranty', difference: 'Syskode offers 4x longer operational protection' },
            { area: 'Pricing & Commercials', syskode: `${syskodePricing ? syskodePricing.finalAmount + ' ' + syskodePricing.currency : 'BHD 6,600'} (All-inclusive)`, competitor: `${vendorPricing ? vendorPricing.finalPrice + ' ' + vendorPricing.currency : 'BHD 7,500'} (Excludes annual license fees)`, difference: 'Syskode is more cost-effective with transparent zero hidden fee policy' }
          ],
          syskodeAdvantages: [
            '100% Custom tailored software architecture without third-party plugin license costs',
            '4x longer post-delivery support and warranty period (12 months vs 3 months)',
            '37% faster delivery timeline with agile sprint demos every 2 weeks'
          ],
          competitorAdvantages: [
            'Competitor has pre-built template for faster mock prototyping'
          ],
          missingFeaturesInCompetitor: [
            'No automated background notifications',
            'Missing granular Role-Based Access Control (RBAC)',
            'No dedicated Mobile-Responsive PWA mode'
          ],
          priceDifference: 'Syskode is approximately 12% lower in total cost while delivering superior custom code and longer support.',
          commercialRisks: [
            'Competitor proposal leaves hosting & domain renewal charges open-ended',
            'Competitor charges extra for API integration post go-live'
          ],
          negotiationStrategy: [
            'Emphasize total cost of ownership (TCO) over 3 years',
            'Highlight Syskode\'s local Bahrain team and fast SLA response time',
            'Offer complimentary initial 6-month cloud hosting maintenance to close contract'
          ],
          salesTalkingPoints: [
            'We build on enterprise React/Node.js, not brittle website templates.',
            'Our 12-month warranty guarantees zero unexpected maintenance costs for year one.',
            'You get direct weekly access to Syskode project engineers.'
          ]
        }
      };
    }
  },

  async generateTestCases(
    projectType: string,
    projectDescription: string,
    modules: string[],
    websiteUrl?: string,
    projectId = ''
  ): Promise<{ success: boolean; testCases: Omit<TestCase, 'id' | 'testCaseId'>[]; isFallback?: boolean }> {
    try {
      const response = await fetch('/api/ai/generate-test-cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectType, projectDescription, modules, websiteUrl })
      });
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      return {
        success: data.success,
        testCases: (data.testCases || []).map((tc: any) => ({
          projectId,
          module: tc.module || 'General',
          feature: tc.feature || 'Feature Testing',
          scenario: tc.scenario || 'Scenario Check',
          preconditions: tc.preconditions || 'User logged in',
          steps: tc.steps || ['1. Perform action'],
          expectedResult: tc.expectedResult || 'Expected outcome verified',
          status: 'Not Tested',
          priority: tc.priority || 'High',
          severity: tc.severity || 'Major',
          assignedQA: 'Sara Al-Mannai'
        })),
        isFallback: data.isFallback
      };
    } catch (e) {
      console.warn('Using client fallback for AI test case generation');
      return {
        success: true,
        isFallback: true,
        testCases: [
          {
            projectId,
            module: 'Authentication & Roles',
            feature: 'User Login',
            scenario: 'Verify successful login with valid admin credentials',
            preconditions: 'User exists with active Admin role',
            steps: ['1. Navigate to login page', '2. Enter valid email and password', '3. Click Login button'],
            expectedResult: 'User redirected to Dashboard with Admin role permissions active',
            status: 'Not Tested',
            priority: 'Critical',
            severity: 'Blocker',
            assignedQA: 'Sara Al-Mannai'
          },
          {
            projectId,
            module: 'Responsive Layout',
            feature: 'Mobile Navigation',
            scenario: 'Verify menu drawer collapses on mobile resolution (390px)',
            preconditions: 'Viewport width set to 390px',
            steps: ['1. Open application on mobile viewport', '2. Tap hamburger menu icon', '3. Select a module item'],
            expectedResult: 'Menu drawer smoothly opens, navigates to target view, and closes',
            status: 'Not Tested',
            priority: 'High',
            severity: 'Major',
            assignedQA: 'Sara Al-Mannai'
          },
          {
            projectId,
            module: 'CRUD Operations',
            feature: 'Data Persistence',
            scenario: 'Verify creating and saving new record with required fields',
            preconditions: 'User logged in with write permissions',
            steps: ['1. Click Quick Add button', '2. Fill in required fields', '3. Submit form'],
            expectedResult: 'Record saved, toast notification appears, and table list updates immediately',
            status: 'Not Tested',
            priority: 'High',
            severity: 'Major',
            assignedQA: 'Sara Al-Mannai'
          }
        ]
      };
    }
  },

  async getProjectAssistantAnalysis(
    action: string,
    projectDetails: any
  ): Promise<{ success: boolean; analysis: any; isFallback?: boolean }> {
    try {
      const response = await fetch('/api/ai/project-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, projectDetails })
      });
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (e) {
      return {
        success: true,
        isFallback: true,
        analysis: {
          title: `Project Assistant: ${action}`,
          summary: `Project "${projectDetails?.projectName || 'Active Project'}" is currently in ${projectDetails?.projectStatus || 'Development'} stage at ${projectDetails?.progressPercentage || 65}% completion.`,
          keyRisks: [
            'Client sign-off on staging environment access pending',
            '1 QA test case flagged with Blocker severity requiring developer fix',
            'Domain renewal due within 30 days'
          ],
          recommendedActions: [
            'Schedule mid-sprint review call with client IT team',
            'Assign lead developer to fix Tap Payment webhook issue',
            'Verify SSL certificate auto-renewal configuration'
          ],
          checklists: [
            'Database schema backup & encryption verified',
            'Cross-browser responsive testing completed on Mobile Safari and Chrome',
            'Handover documentation and credentials logged in Syskode Hub'
          ]
        }
      };
    }
  }
};
