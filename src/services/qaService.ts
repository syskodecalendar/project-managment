import { TestCase, TestCaseStatus, PriorityLevel, TestCaseSeverity } from '../types';
import { mockTestCases } from '../data/mockData';
import { activityService } from './activityService';

const STORAGE_KEY = 'syskode_qa_testcases_store';
import { databaseService, createDatabaseId } from './databaseService';

function loadTestCases(): TestCase[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch (e) {}
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockTestCases));
  return mockTestCases;
}

function saveTestCases(cases: TestCase[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
  databaseService.queueSync(STORAGE_KEY, cases);
}

export const qaService = {
  getTestCases(): TestCase[] {
    return loadTestCases();
  },

  getTestCasesByProject(projectId: string): TestCase[] {
    return loadTestCases().filter(tc => tc.projectId === projectId);
  },

  createTestCase(data: Omit<TestCase, 'id' | 'testCaseId'>): TestCase {
    const cases = loadTestCases();
    const id = createDatabaseId();
    const testCaseId = `SYS-TC-${id.slice(0, 8).toUpperCase()}`;

    const newCase: TestCase = {
      ...data,
      id,
      testCaseId
    };

    cases.unshift(newCase);
    saveTestCases(cases);

    activityService.logActivity(
      data.assignedQA || 'QA Engineer',
      'Test Case Created',
      'testCase',
      newCase.id,
      `Created test case ${testCaseId} for module "${data.module}"`
    );

    return newCase;
  },

  importBulkTestCases(casesToImport: Omit<TestCase, 'id' | 'testCaseId'>[]): TestCase[] {
    const existing = loadTestCases();
    const imported: TestCase[] = [];

    casesToImport.forEach((data, index) => {
      const id = createDatabaseId();
      const testCaseId = `SYS-TC-${id.slice(0, 8).toUpperCase()}`;
      const tc: TestCase = { ...data, id, testCaseId };
      imported.push(tc);
    });

    const updated = [...imported, ...existing];
    saveTestCases(updated);

    activityService.logActivity(
      'QA Lead',
      'Bulk Test Cases Imported',
      'testCase',
      'bulk',
      `Imported ${imported.length} test cases via template / AI generator`
    );

    return imported;
  },

  updateTestResult(
    id: string,
    status: TestCaseStatus,
    actualResult?: string,
    comments?: string,
    qaName?: string
  ): TestCase {
    const cases = loadTestCases();
    const idx = cases.findIndex(c => c.id === id);
    if (idx === -1) throw new Error('Test case not found');

    cases[idx].status = status;
    if (actualResult) cases[idx].actualResult = actualResult;
    if (comments) cases[idx].comments = comments;
    cases[idx].testedDate = new Date().toISOString().split('T')[0];

    saveTestCases(cases);

    activityService.logActivity(
      qaName || cases[idx].assignedQA || 'QA Engineer',
      'Test Case Status Updated',
      'testCase',
      id,
      `Marked test case ${cases[idx].testCaseId} as ${status}`
    );

    return cases[idx];
  },

  deleteTestCase(id: string) {
    const cases = loadTestCases().filter(c => c.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cases));
    databaseService.queueDelete('test_cases', id);
  },

  getQAStats(projectId?: string) {
    const cases = projectId
      ? this.getTestCasesByProject(projectId)
      : this.getTestCases();

    const total = cases.length;
    const passed = cases.filter(c => c.status === 'Passed').length;
    const failed = cases.filter(c => c.status === 'Failed').length;
    const blocked = cases.filter(c => c.status === 'Blocked').length;
    const retest = cases.filter(c => c.status === 'Retest').length;
    const notTested = cases.filter(c => c.status === 'Not Tested').length;

    const passPercentage = total > 0 ? Math.round((passed / total) * 100) : 0;
    const criticalDefects = cases.filter(c => c.status === 'Failed' && (c.severity === 'Critical' || c.severity === 'Blocker')).length;

    return { total, passed, failed, blocked, retest, notTested, passPercentage, criticalDefects };
  },

  generateTemplateTestCases(projectType: string, projectId: string): Omit<TestCase, 'id' | 'testCaseId'>[] {
    const templates: Omit<TestCase, 'id' | 'testCaseId'>[] = [
      {
        projectId,
        module: 'Responsive Design',
        feature: 'Cross-Device Layout',
        scenario: 'Verify mobile layout (390px) without horizontal scrollbar',
        steps: ['1. Load app on mobile 390px', '2. Scroll top to bottom', '3. Open side drawer'],
        expectedResult: 'Clean responsive layout without horizontal scrollbar',
        status: 'Not Tested',
        priority: 'High',
        severity: 'Major',
        assignedQA: 'Sara Al-Mannai'
      },
      {
        projectId,
        module: 'UI Alignment & Styling',
        feature: 'Typography & Padding',
        scenario: 'Verify button padding and contrast meet WCAG standards',
        steps: ['1. Inspect buttons', '2. Verify font scaling and hover state'],
        expectedResult: 'Smooth micro-interactions and sharp typography contrast',
        status: 'Not Tested',
        priority: 'Medium',
        severity: 'Minor',
        assignedQA: 'Sara Al-Mannai'
      },
      {
        projectId,
        module: 'Forms & Inputs',
        feature: 'Validation & Spam Protection',
        scenario: 'Verify required fields throw clean error messages when left blank',
        steps: ['1. Open form modal', '2. Leave required fields empty', '3. Click Submit'],
        expectedResult: 'Form highlights required inputs with user-friendly red border and inline label',
        status: 'Not Tested',
        priority: 'High',
        severity: 'Major',
        assignedQA: 'Sara Al-Mannai'
      },
      {
        projectId,
        module: 'Security',
        feature: 'XSS & SQL Injection',
        scenario: 'Verify input sanitization on all search bars and text areas',
        steps: ['1. Enter `<script>alert("XSS")</script>` into input', '2. Submit search'],
        expectedResult: 'Input is safely escaped without code execution',
        status: 'Not Tested',
        priority: 'Critical',
        severity: 'Critical',
        assignedQA: 'Sara Al-Mannai'
      }
    ];

    if (projectType.toLowerCase().includes('e-commerce') || projectType.toLowerCase().includes('retail')) {
      templates.push(
        {
          projectId,
          module: 'Checkout & Payments',
          feature: 'Tap / BenefitPay Integration',
          scenario: 'Verify successful payment redirect and order status update',
          steps: ['1. Add item to cart', '2. Select Tap payment', '3. Complete test gateway transaction'],
          expectedResult: 'Redirects to order confirmation with status = Paid',
          status: 'Not Tested',
          priority: 'Critical',
          severity: 'Blocker',
          assignedQA: 'Sara Al-Mannai'
        },
        {
          projectId,
          module: 'Cart & Inventory',
          feature: 'Stock Deduction',
          scenario: 'Verify stock count decreases automatically upon order payment',
          steps: ['1. Note stock count (e.g. 10)', '2. Place order for 2 items', '3. Verify product stock = 8'],
          expectedResult: 'Stock count immediately updates in database',
          status: 'Not Tested',
          priority: 'High',
          severity: 'Major',
          assignedQA: 'Sara Al-Mannai'
        }
      );
    }

    return templates;
  }
};
