// lib/ceoDashboardData.ts

// --- Types ---

export type TaskStatus =
    | "INBOX"
    | "THIS_WEEK"
    | "IN_PROGRESS"
    | "BLOCKED"
    | "DONE";

export type TaskType = "ADMIN" | "PRODUCT" | "SALES" | "OPS" | "FINANCE";

export interface Task {
    id: string;
    title: string;
    type: TaskType;
    status: TaskStatus;
    dueDate?: string; // YYYY-MM-DD
    notes?: string;
    priority?: "LOW" | "MEDIUM" | "HIGH";
}

export type DealStage = "LEAD" | "PROPOSAL" | "NEGOTIATION" | "WON";

export interface Deal {
    id: string;
    name: string;
    stage: DealStage;
    value: number;
    source: "GOV" | "FREELANCE" | "DIRECT";
    probability: number; // 0–1
}

export interface Product {
    id: string;
    code: string;
    name: string;
    description: string;
    stage: "IDEA" | "BUILDING" | "LAUNCHED" | "ON_HOLD";
    health: "GREEN" | "YELLOW" | "RED";
    currentFocus?: string;
    nextStep?: string;
}

export interface AdminStatus {
    llcActive: boolean;
    einActive: boolean;
    navyFedStatus: "ACTIVE" | "PENDING" | "NOT_STARTED";
    samStatus: "ACTIVE" | "IN_REVIEW" | "NOT_STARTED";
    vsobStatus: "ACTIVE" | "PLANNED" | "NOT_STARTED";
    upcomingDates: { label: string; date: string }[];
    riskFlags: string[];
}

export type DecisionArea =
    | "PRODUCT"
    | "GOV"
    | "OPS"
    | "FINANCE"
    | "BRAND"
    | "OTHER";

export interface DecisionEntry {
    id: string;
    date: string; // YYYY-MM-DD
    title: string;
    details?: string;
    area: DecisionArea;
    impact: "LOW" | "MEDIUM" | "HIGH";
}

// --- Finance-specific types ---

export type RevenueStreamType = "APPS" | "FREELANCE" | "GOV" | "OTHER";

export interface RevenueStream {
    id: string;
    label: string;
    type: RevenueStreamType;
    last30d: number;
    mrr?: number;
}

export interface ExpenseCategory {
    id: string;
    label: string;
    last30d: number;
    recurringMonthly: number;
}

// --- Meetings / calendar types ---

export type MeetingType = "CLIENT" | "INTERNAL" | "GOV" | "OTHER";
export type MeetingChannel = "CALL" | "VIDEO" | "IN_PERSON";

export interface Meeting {
    id: string;
    title: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:MM local
    type: MeetingType;
    channel: MeetingChannel;
    relatedTo?: "DEAL" | "PRODUCT" | "ADMIN";
    notes?: string;
}

// --- Mock data ---

export const mockProducts: Product[] = [
    {
        id: "pennywize",
        code: "PW",
        name: "PennyWize",
        description:
            "Penny stock intel + notifications with future social layer around the data.",
        stage: "BUILDING",
        health: "GREEN",
        currentFocus: "Landing page + data model",
        nextStep: "Scraper prototype + notifications pipeline"
    },
    {
        id: "dropsignal",
        code: "DS",
        name: "DropSignal",
        description:
            "Sneaker & streetwear price-drop bot (assist mode first, grown-up add-to-cart later).",
        stage: "BUILDING",
        health: "YELLOW",
        currentFocus: "Retailer integrations + roadmap copy",
        nextStep: "MVP notifications rules for top retailers"
    },
    {
        id: "hypewatch",
        code: "HW",
        name: "HypeWatch",
        description:
            "Collectibles & display pieces price tracker (cards, figures, magazines, watches).",
        stage: "IDEA",
        health: "YELLOW",
        currentFocus: "Clarify niche vs DropSignal",
        nextStep: "Wireframe monitoring views"
    },
    {
        id: "ops-toys",
        code: "OT",
        name: "Custos",
        description:
            "Internal drawer of infra, logging, and dev workflow automation tools for DH.",
        stage: "BUILDING",
        health: "GREEN",
        currentFocus: "Define automation inventory",
        nextStep: "Prioritize 1–2 toys for MVP"
    }
];

export const mockTasks: Task[] = [
    {
        id: "t-1",
        title: "Finish CEO dashboard shell + navigation",
        type: "PRODUCT",
        status: "IN_PROGRESS",
        dueDate: "2025-12-05",
        notes: "Main snapshot, tasks, pipeline, admin snapshot."
    },
    {
        id: "t-2",
        title: "Navy Federal business account follow-up",
        type: "ADMIN",
        status: "THIS_WEEK",
        dueDate: "2025-12-06",
        notes: "Check approval status and confirm limits.",
        priority: "HIGH"
    },
    {
        id: "t-3",
        title: "SAM.gov entity review + documentation",
        type: "ADMIN",
        status: "INBOX",
        notes: "Capture notes on NAICS, UEI and renewal schedule."
    },
    {
        id: "t-4",
        title: "Define PennyWize MVP feature list",
        type: "PRODUCT",
        status: "THIS_WEEK",
        dueDate: "2025-12-07",
        notes: "Focus on scraper + notifications; social later."
    },
    {
        id: "t-5",
        title: "Map revenue model across apps + freelance",
        type: "FINANCE",
        status: "IN_PROGRESS",
        notes: "Gov contracts, Gun.io, Upwork, direct clients."
    },
    {
        id: "t-6",
        title: "Custos: shortlist internal automations",
        type: "OPS",
        status: "INBOX",
        notes: "Logging, deploy helpers, health checks."
    },
    {
        id: "t-7",
        title: "Write /privacy and /terms pass 1",
        type: "ADMIN",
        status: "BLOCKED",
        notes: "Waiting on final product wording and data flows.",
        priority: "MEDIUM"
    },
    {
        id: "t-8",
        title: "Outline AI assistant capabilities",
        type: "PRODUCT",
        status: "DONE",
        notes: "Strategy, ops, code refactor, gov bid support."
    }
];

export const mockDeals: Deal[] = [
    {
        id: "d-1",
        name: "Small SAM.gov web/app modernization",
        stage: "LEAD",
        value: 15000,
        source: "GOV",
        probability: 0.25
    },
    {
        id: "d-2",
        name: "Gun.io senior engineer slot",
        stage: "PROPOSAL",
        value: 28000,
        source: "FREELANCE",
        probability: 0.5
    },
    {
        id: "d-3",
        name: "Upwork booking-style app build",
        stage: "NEGOTIATION",
        value: 18000,
        source: "FREELANCE",
        probability: 0.6
    },
    {
        id: "d-4",
        name: "Direct client: internal dashboard",
        stage: "WON",
        value: 12000,
        source: "DIRECT",
        probability: 1
    }
];

export const mockAdminStatus: AdminStatus = {
    llcActive: true,
    einActive: true,
    navyFedStatus: "PENDING",
    samStatus: "IN_REVIEW",
    vsobStatus: "PLANNED",
    upcomingDates: [
        { label: "SAM.gov follow-up", date: "2025-12-10" },
        { label: "Navy Federal review", date: "2025-12-12" }
    ],
    riskFlags: ["SAM.gov still in review", "Navy Federal account pending approval"]
};

export const mockDecisions: DecisionEntry[] = [
    {
        id: "dec-1",
        date: "2025-11-30",
        title: "Registered Digital Hooligan LLC and committed to gov work track.",
        details:
            "Set NAICS focus around 541511 with flexibility to expand as the brand grows.",
        area: "GOV",
        impact: "HIGH"
    },
    {
        id: "dec-2",
        date: "2025-12-01",
        title: "Chose CEO dashboard as the core internal product.",
        details:
            "Dashboard will be the control center for apps, revenue streams, and admin status.",
        area: "PRODUCT",
        impact: "HIGH"
    },
    {
        id: "dec-3",
        date: "2025-12-02",
        title: "Planned multi-stream revenue: apps, bots, freelance, and contracts.",
        details:
            "Short/medium-term focus on small contracts and freelance while apps ramp up.",
        area: "FINANCE",
        impact: "MEDIUM"
    },
    {
        id: "dec-4",
        date: "2025-12-03",
        title: "Committed to AI assistants as first-class tools, not gimmicks.",
        details:
            "Strategy AI & Ops AI will plug into real CEO data, with clear guardrails in settings.",
        area: "OTHER",
        impact: "MEDIUM"
    }
];

// --- Finance mock data ---

export const mockRevenueStreams: RevenueStream[] = [
    {
        id: "rev-apps",
        label: "Apps & bots (Digital Hooligan stack)",
        type: "APPS",
        last30d: 1500,
        mrr: 1500
    },
    {
        id: "rev-freelance",
        label: "Freelance (Gun.io, Upwork, direct dev work)",
        type: "FREELANCE",
        last30d: 2000,
        mrr: 0
    },
    {
        id: "rev-gov",
        label: "Gov work (small SAM.gov-style contracts)",
        type: "GOV",
        last30d: 700,
        mrr: 0
    }
];

export const mockExpenseCategories: ExpenseCategory[] = [
    {
        id: "exp-infra",
        label: "Infra (Vercel, Cloudflare, storage, domains)",
        last30d: 800,
        recurringMonthly: 900
    },
    {
        id: "exp-tools",
        label: "Tools (design, AI, IDEs, subscriptions)",
        last30d: 300,
        recurringMonthly: 300
    },
    {
        id: "exp-misc",
        label: "Misc + admin (fees, filings, small purchases)",
        last30d: 250,
        recurringMonthly: 250
    }
];

export const mockCashOnHand = 12000;

// --- Meetings / calendar mock data ---

export const mockMeetings: Meeting[] = [
    {
        id: "m-1",
        title: "Intro call – small gov web/app modernization",
        date: "2025-12-04",
        time: "10:00",
        type: "GOV",
        channel: "VIDEO",
        relatedTo: "DEAL",
        notes: "Discovery on requirements and schedule."
    },
    {
        id: "m-2",
        title: "Gun.io talent manager check-in",
        date: "2025-12-05",
        time: "14:30",
        type: "CLIENT",
        channel: "VIDEO",
        relatedTo: "DEAL",
        notes: "Align on availability and ideal contracts."
    },
    {
        id: "m-3",
        title: "Direct client dashboard scoping call",
        date: "2025-12-06",
        time: "16:00",
        type: "CLIENT",
        channel: "CALL",
        relatedTo: "PRODUCT",
        notes: "Clarify KPIs and data sources."
    },
    {
        id: "m-4",
        title: "Internal: PennyWize roadmap review",
        date: "2025-12-07",
        time: "11:00",
        type: "INTERNAL",
        channel: "VIDEO",
        relatedTo: "PRODUCT",
        notes: "Lock next 2 sprints."
    }
];

// --- Helpers used by CEO dashboard ---

export function getRevenueLast30Days(): number {
    return mockRevenueStreams.reduce((sum, s) => sum + s.last30d, 0);
}

export function getExpensesLast30Days(): number {
    return mockExpenseCategories.reduce((sum, c) => sum + c.last30d, 0);
}

export function getMonthlyBurnRate(): number {
    return mockExpenseCategories.reduce((sum, c) => sum + c.recurringMonthly, 0);
}

export function getCashRunwayMonths(cashOnHand: number): number {
    const burn = getMonthlyBurnRate();
    if (burn <= 0) return Infinity;
    return cashOnHand / burn;
}

export function getActiveProjectsCount(products: Product[]): number {
    return products.filter(
        (p) => p.stage === "BUILDING" || p.stage === "LAUNCHED"
    ).length;
}

export function getOpenDealsCount(deals: Deal[]): number {
    return deals.filter((d) => d.stage !== "WON").length;
}

export function getTasksDueToday(tasks: Task[], todayIso: string): number {
    return tasks.filter((t) => t.dueDate === todayIso).length;
}

export function getTopFocusTasks(tasks: Task[]): Task[] {
    const inProgress = tasks.filter((t) => t.status === "IN_PROGRESS");
    const thisWeek = tasks.filter((t) => t.status === "THIS_WEEK");
    const inbox = tasks.filter((t) => t.status === "INBOX");

    const combined = [...inProgress, ...thisWeek, ...inbox];
    const unique: Task[] = [];
    const seen = new Set<string>();

    for (const t of combined) {
        if (!seen.has(t.id)) {
            seen.add(t.id);
            unique.push(t);
        }
        if (unique.length >= 4) break;
    }

    return unique;
}

export function groupDealsByStage(
    deals: Deal[]
): Record<DealStage, Deal[]> {
    return {
        LEAD: deals.filter((d) => d.stage === "LEAD"),
        PROPOSAL: deals.filter((d) => d.stage === "PROPOSAL"),
        NEGOTIATION: deals.filter((d) => d.stage === "NEGOTIATION"),
        WON: deals.filter((d) => d.stage === "WON")
    };
}

export function calculatePipelineValue(deals: Deal[]): number {
    return deals.reduce(
        (sum, deal) => sum + deal.value * deal.probability,
        0
    );
}

export function groupTasksByStatus(
    tasks: Task[]
): Record<TaskStatus, Task[]> {
    return {
        INBOX: tasks.filter((t) => t.status === "INBOX"),
        THIS_WEEK: tasks.filter((t) => t.status === "THIS_WEEK"),
        IN_PROGRESS: tasks.filter((t) => t.status === "IN_PROGRESS"),
        BLOCKED: tasks.filter((t) => t.status === "BLOCKED"),
        DONE: tasks.filter((t) => t.status === "DONE")
    };
}

export function groupMeetingsByDate(
    meetings: Meeting[]
): Record<string, Meeting[]> {
    return meetings.reduce<Record<string, Meeting[]>>((acc, m) => {
        if (!acc[m.date]) acc[m.date] = [];
        acc[m.date].push(m);
        return acc;
    }, {});
}