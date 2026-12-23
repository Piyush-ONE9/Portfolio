/*
 * Central portfolio data file for Piyush Kumar.
 * Edit links (GitHub, LinkedIn), add projects, or tweak text right here —
 * no HTML changes required.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Piyush Kumar",
    firstName: "Piyush",
    roleTag: "Data Analytics · B.Tech CSE '28",
    location: "Bhubaneswar, Odisha",
    email: "Thepiyushsingh9@gmail.com",
    phoneDisplay: "+91 82356 87968",
    phoneHref: "tel:+918235687968",
    university: "Kalinga Institute of Industrial Technology (KIIT University)",
    universityShort: "KIIT University",
    degree: "B.Tech, Computer Science & Engineering",
    years: "2024 – 2028",
    cgpa: "8.4 / 10",
    availability: "Open to Data Analytics & BI Internships",
    // Replace these with your real profile URLs once ready (set to null to hide a link)
    links: {
      linkedin: "https://www.linkedin.com/",
      github: "https://github.com/",
      linkedinIsPlaceholder: true,
      githubIsPlaceholder: true,
    },
    assets: {
      resumePdf: "assets/Piyush-Kumar-Resume.pdf",
      resumePreview: "assets/resume-preview.png",
      certificatePdf: "assets/Certificate-INTERN262680-Piyush-Kumar.pdf",
      certificatePreview: "assets/certificate-preview.png",
    },
  },

  certificate: {
    title: "Internship Completion Certificate",
    program: "Data Analytics — 2 Month Internship",
    issuer: "3Skill Training (3Skill EdTech Pvt. Ltd.)",
    issuerLocation: "Odisha, India",
    completedOn: "05 September 2026",
    id: "ID-INTERN262680",
    signatories: [
      { name: "Satyajit Swain", role: "Founder & CEO" },
      { name: "Adil Quadri", role: "Co-Founder & COO" },
    ],
    recognitions: ["DPIIT #startupindia", "ISO 9001:2015", "MSME Registered"],
  },

  // Synthetic dataset used strictly for the interactive portfolio workbench demo
  // Demonstrates Piyush's cleaning -> SQL/pandas -> Power BI visual workflow.
  workbench: {
    disclaimer:
      "Interactive demo using a synthetic retail dataset (INR) created to illustrate my cleaning, querying, and dashboard workflow — not employer or client data.",
    rawRows: [
      { id: "ORD-1041", date: "14/01/2026", quarter: "Q1", region: "east ", category: "Electronics", units: 4, price: "₹12,500", discount: "5%", issue: "trailing space + currency symbol" },
      { id: "ORD-1042", date: "2026-01-29", quarter: "Q1", region: "North", category: "office tech", units: 9, price: "3200", discount: null, issue: "lowercase category + null discount" },
      { id: "ORD-1042", date: "2026-01-29", quarter: "Q1", region: "North", category: "office tech", units: 9, price: "3200", discount: null, issue: "exact duplicate row" },
      { id: "ORD-1048", date: "02-17-2026", quarter: "Q1", region: "WEST", category: "Accessories", units: 16, price: "1450", discount: "0%", issue: "mixed date format + caps region" },
      { id: "ORD-1054", date: "2026-03-08", quarter: "Q1", region: "South", category: "Electronics", units: 3, price: "₹18,200", discount: "10%", issue: "currency symbol in numeric column" },
      { id: "ORD-1063", date: "11/04/2026", quarter: "Q2", region: "East", category: "Office Tech", units: 11, price: "4100", discount: "5%", issue: "dd/mm/yyyy date string" },
      { id: "ORD-1069", date: "2026-04-22", quarter: "Q2", region: "north", category: "Electronics", units: 5, price: "14800", discount: "", issue: "blank discount string" },
      { id: "ORD-1075", date: "2026-05-19", quarter: "Q2", region: "West", category: "Accessories", units: 21, price: "₹1,600", discount: "5%", issue: "comma + currency text" },
      { id: "ORD-1081", date: "2026-06-03", quarter: "Q2", region: "south ", category: "Office Tech", units: 8, price: "3900", discount: "0%", issue: "trailing whitespace" },
      { id: "ORD-1081", date: "2026-06-03", quarter: "Q2", region: "south ", category: "Office Tech", units: 8, price: "3900", discount: "0%", issue: "exact duplicate row" },
      { id: "ORD-1094", date: "2026-07-14", quarter: "Q3", region: "East", category: "Electronics", units: 6, price: "13600", discount: "8%", issue: "clean" },
      { id: "ORD-1102", date: "11/08/2026", quarter: "Q3", region: "West", category: "Office Tech", units: 14, price: "4400", discount: "5%", issue: "dd/mm/yyyy date string" },
      { id: "ORD-1109", date: "2026-08-27", quarter: "Q3", region: "North", category: "Accessories", units: 19, price: "1550", discount: null, issue: "null discount" },
      { id: "ORD-1116", date: "2026-09-12", quarter: "Q3", region: "South", category: "Electronics", units: 4, price: "₹19,500", discount: "5%", issue: "currency text" },
      { id: "ORD-1123", date: "2026-10-09", quarter: "Q4", region: "East", category: "Accessories", units: 24, price: "1700", discount: "0%", issue: "clean" },
      { id: "ORD-1129", date: "2026-11-02", quarter: "Q4", region: "West", category: "Electronics", units: 7, price: "15200", discount: "10%", issue: "clean" },
      { id: "ORD-1135", date: "2026-11-18", quarter: "Q4", region: "North", category: "Office Tech", units: 13, price: "₹4,600", discount: "5%", issue: "currency text" },
      { id: "ORD-1142", date: "2026-12-04", quarter: "Q4", region: "South", category: "Office Tech", units: 10, price: "4250", discount: "0%", issue: "clean" },
    ],
    // Standardized, deduplicated records matching the raw sample above
    // Net Revenue = units * unitPrice * (1 - discountPct / 100)
    cleanRows: [
      { id: "ORD-1041", date: "2026-01-14", quarter: "Q1", region: "East", category: "Electronics", units: 4, unitPrice: 12500, discountPct: 5 },
      { id: "ORD-1042", date: "2026-01-29", quarter: "Q1", region: "North", category: "Office Tech", units: 9, unitPrice: 3200, discountPct: 0 },
      { id: "ORD-1048", date: "2026-02-17", quarter: "Q1", region: "West", category: "Accessories", units: 16, unitPrice: 1450, discountPct: 0 },
      { id: "ORD-1054", date: "2026-03-08", quarter: "Q1", region: "South", category: "Electronics", units: 3, unitPrice: 18200, discountPct: 10 },
      { id: "ORD-1063", date: "2026-04-11", quarter: "Q2", region: "East", category: "Office Tech", units: 11, unitPrice: 4100, discountPct: 5 },
      { id: "ORD-1069", date: "2026-04-22", quarter: "Q2", region: "North", category: "Electronics", units: 5, unitPrice: 14800, discountPct: 0 },
      { id: "ORD-1075", date: "2026-05-19", quarter: "Q2", region: "West", category: "Accessories", units: 21, unitPrice: 1600, discountPct: 5 },
      { id: "ORD-1081", date: "2026-06-03", quarter: "Q2", region: "South", category: "Office Tech", units: 8, unitPrice: 3900, discountPct: 0 },
      { id: "ORD-1094", date: "2026-07-14", quarter: "Q3", region: "East", category: "Electronics", units: 6, unitPrice: 13600, discountPct: 8 },
      { id: "ORD-1102", date: "2026-08-11", quarter: "Q3", region: "West", category: "Office Tech", units: 14, unitPrice: 4400, discountPct: 5 },
      { id: "ORD-1109", date: "2026-08-27", quarter: "Q3", region: "North", category: "Accessories", units: 19, unitPrice: 1550, discountPct: 0 },
      { id: "ORD-1116", date: "2026-09-12", quarter: "Q3", region: "South", category: "Electronics", units: 4, unitPrice: 19500, discountPct: 5 },
      { id: "ORD-1123", date: "2026-10-09", quarter: "Q4", region: "East", category: "Accessories", units: 24, unitPrice: 1700, discountPct: 0 },
      { id: "ORD-1129", date: "2026-11-02", quarter: "Q4", region: "West", category: "Electronics", units: 7, unitPrice: 15200, discountPct: 10 },
      { id: "ORD-1135", date: "2026-11-18", quarter: "Q4", region: "North", category: "Office Tech", units: 13, unitPrice: 4600, discountPct: 5 },
      { id: "ORD-1142", date: "2026-12-04", quarter: "Q4", region: "South", category: "Office Tech", units: 10, unitPrice: 4250, discountPct: 0 },
    ],
    auditLog: [
      { step: "Deduplicate", detail: "Removed 2 exact duplicate Order IDs (ORD-1042, ORD-1081).", badge: "18 → 16 rows" },
      { step: "Normalize text", detail: "Trimmed trailing spaces and title-cased region and category fields.", badge: "5 cells fixed" },
      { step: "Parse dates", detail: "Converted mixed dd/mm/yyyy and mm-dd-yyyy strings to ISO YYYY-MM-DD.", badge: "4 dates aligned" },
      { step: "Coerce numerics", detail: "Stripped ₹ symbols, commas, and % signs into proper numeric types.", badge: "5 prices cleaned" },
      { step: "Impute nulls", detail: "Defaulted missing discount strings (null / empty) to 0% after check.", badge: "3 nulls handled" },
    ],
  },

  codeNotes: [
    {
      id: "pandas",
      filename: "01_clean_pipeline.py",
      lang: "Python · pandas & NumPy",
      note: "First pass in Jupyter before loading data into MySQL or Power BI.",
      code: `import pandas as pd
import numpy as np

raw = pd.read_csv("orders_raw.csv")

df = (
    raw.drop_duplicates(subset=["order_id"], keep="first")
       .assign(
           order_date=lambda d: pd.to_datetime(d["date"], format="mixed", dayfirst=True),
           region=lambda d: d["region"].str.strip().str.title(),
           category=lambda d: d["category"].str.strip().str.title(),
           unit_price=lambda d: (
               d["price"].astype(str)
                .str.replace(r"[₹,\\s]", "", regex=True)
                .astype(float)
           ),
           discount_pct=lambda d: (
               d["discount"].fillna("0%").replace("", "0%")
                .astype(str).str.rstrip("%").astype(float)
           ),
       )
)

df["net_revenue"] = np.round(
    df["units"] * df["unit_price"] * (1 - df["discount_pct"] / 100), 2
)
df.to_csv("orders_clean.csv", index=False)`,
    },
    {
      id: "sql",
      filename: "02_regional_summary.sql",
      lang: "MySQL 8",
      note: "Aggregates net revenue per region and ranks quarters with a window function.",
      code: `WITH clean_orders AS (
    SELECT
        order_id,
        CONCAT('Q', QUARTER(order_date)) AS quarter,
        TRIM(region)                     AS region,
        category,
        units,
        ROUND(units * unit_price * (1 - COALESCE(discount_pct, 0) / 100), 2) AS net_revenue
    FROM orders_clean
),
regional_totals AS (
    SELECT
        quarter,
        region,
        COUNT(DISTINCT order_id) AS orders,
        SUM(units)               AS units_sold,
        SUM(net_revenue)         AS revenue
    FROM clean_orders
    GROUP BY quarter, region
)
SELECT
    quarter,
    region,
    orders,
    units_sold,
    revenue,
    DENSE_RANK() OVER (PARTITION BY quarter ORDER BY revenue DESC) AS qtr_rank
FROM regional_totals
ORDER BY quarter, qtr_rank;`,
    },
    {
      id: "dax",
      filename: "03_dashboard_measures.dax",
      lang: "Power BI · DAX",
      note: "Lightweight explicit measures to keep KPI cards and slicers fast.",
      code: `Net Revenue =
SUMX (
    'orders_clean',
    'orders_clean'[units]
        * 'orders_clean'[unit_price]
        * ( 1 - DIVIDE ( 'orders_clean'[discount_pct], 100, 0 ) )
)

Total Orders =
DISTINCTCOUNT ( 'orders_clean'[order_id] )

Avg Order Value =
DIVIDE ( [Net Revenue], [Total Orders], 0 )

Revenue Share % =
DIVIDE (
    [Net Revenue],
    CALCULATE ( [Net Revenue], ALLSELECTED ( 'orders_clean'[region] ) ),
    0
)`,
    },
  ],

  skills: [
    {
      category: "Languages",
      tools: ["Python", "Java", "C"],
      usage: "Data manipulation and scripting in Python; core computer science coursework, DSA, and structured programming in Java and C.",
    },
    {
      category: "Databases",
      tools: ["MySQL"],
      usage: "Writing joins, aggregations, CTEs, and window queries to validate datasets and shape analysis-ready tables.",
    },
    {
      category: "Python Libraries",
      tools: ["pandas", "NumPy"],
      usage: "Cleaning messy CSVs, handling missing values, deduplication, date parsing, and fast vectorized calculations.",
    },
    {
      category: "BI & Spreadsheets",
      tools: ["Power BI", "Excel"],
      usage: "Building interactive dashboards, slicers, summary tables, pivot analyses, and stakeholder-ready reports.",
    },
    {
      category: "Developer Tools",
      tools: ["Jupyter Notebook"],
      usage: "Exploratory analysis, step-by-step data auditing, and documenting findings alongside reproducible code.",
    },
  ],

  upcomingProjects: [
    {
      status: "In Progress",
      title: "SQL Case Study: Multi-Table Sales Audit",
      summary: "End-to-end MySQL exploration across normalized orders, products, and customer tables to document cohort retention and revenue anomalies.",
      stack: ["MySQL", "Jupyter Notebook"],
    },
    {
      status: "Planned",
      title: "Excel → Power BI Reporting Template",
      summary: "Reusable workbook with automated Power Query cleaning steps that feeds directly into a compact executive Power BI layout.",
      stack: ["Excel", "Power BI"],
    },
  ],
};
