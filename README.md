# NimaStruct Insights

Build a complete, modern, responsive AI-assisted structural inspection and audit reporting web application called “NimaStruct”.

IMPORTANT:

I already have the SOP, PRD, TSD, and DSD for this project. Use them as the functional and technical requirements. The application must follow the design requirements below.

PROJECT PURPOSE

NimaStruct is an AI-assisted digital platform for structural engineers and inspectors. It helps users:

1. Create and manage structural inspections.

2. Enter building and inspection details.

3. Upload images of structural components.

4. Use AI to provide preliminary observations about visible structural conditions.

5. Allow engineers to review, edit, accept, or reject AI-generated observations.

6. Assign final severity levels.

7. Add professional recommendations.

8. Track inspection progress.

9. Generate structured structural inspection and audit reports.

10. View inspection analytics and history.

IMPORTANT SAFETY AND PROFESSIONAL RULE:

AI results must always be displayed as preliminary observations.

Show this disclaimer wherever AI analysis is displayed:

“AI-generated observations are preliminary and require verification by a qualified engineer. NimaStruct does not replace professional structural assessment.”

Do not display AI results as a final structural safety decision. The engineer must remain responsible for the final verified finding.

TECH STACK

Build the application using:

- React

- Vite

- JavaScript only

- Tailwind CSS

- shadcn/ui components

- Lucide React icons

- Supabase for authentication, PostgreSQL database, and storage

- Recharts for dashboard analytics

- jsPDF or a suitable React PDF library for report generation

Do not use TypeScript.

Use reusable React components and maintain a clean, scalable folder structure.

DESIGN DIRECTION

Create a premium modern SaaS dashboard inspired by the visual style of the reference UI I provided.

Do not copy the original marketing dashboard’s logo, content, branding, or exact implementation. Adapt the visual style for NimaStruct and structural inspection.

The visual style should include:

- Light gray application background

- White rounded cards

- Dark charcoal icon sidebar

- Bright orange as the primary accent color

- Dark charcoal buttons

- Soft shadows

- Thin light-gray borders

- Clean typography

- Spacious but compact layout

- Modern SaaS dashboard appearance

- Professional engineering-focused design

- Responsive layout

Use the following design tokens:

Primary orange: #FF4A1A

Orange hover: #E83A10

Soft orange: #FFF0EA

Application background: #F5F6F8

Card background: #FFFFFF

Primary text: #242429

Secondary text: #6B6B73

Border: #E7E7EA

Dark button: #25252B

Success: #3D9A62

Warning: #D98A22

Critical: #D94B45

Use the Inter font.

Use:

- 16–20 px border radius for cards

- 10–12 px border radius for inputs and buttons

- 16–24 px internal card padding

- Soft, subtle shadows

- Clear visual hierarchy

- Accessible color contrast

APPLICATION LAYOUT

Desktop layout:

1. Narrow dark vertical icon sidebar on the left.

2. Top header with page title, date filter, notifications, and user profile.

3. Main scrollable content area.

4. Responsive card grid.

5. Right-side contextual panel on the AI inspection workspace.

SIDEBAR NAVIGATION

Include these navigation items:

1. Dashboard

2. Inspections

3. AI Scanner

4. Reports

5. Analytics

6. Settings

Use Lucide icons.

The active navigation item should have a dark highlighted background with a clear active state.

Add tooltips when the user hovers over collapsed sidebar icons.

DASHBOARD PAGE

Create a polished dashboard with the following sections.

HEADER:

Left:

“Dashboard”

Right:

- Date-range dropdown

- Notification icon

- User avatar

- User profile menu

OVERVIEW CARDS:

Create four summary cards:

1. Total Inspections

Example:

24

+4 this month

2. Active Inspections

Example:

08

+12% this month

Make this card visually prominent using the orange accent.

3. High-Priority Findings

Example:

06

2 require review

4. Reports Generated

Example:

18

+3 this month

Each card should contain:

- Small icon

- Label

- Large statistic

- Small change indicator

- Minimal chart, trend, or visual pattern

INSPECTION FOCUS SECTION

Title:

“Inspection Focus”

Display inspection records with:

- Building name

- Inspection type

- Short description

- Status badge

- Priority badge

- Action button

Use realistic sample data such as:

Green View Society

Structural Audit

High Priority

View

Sunrise Towers

Crack Inspection

Needs Review

Review

Orchid Residency

Routine Inspection

Draft

Continue

AI INSIGHTS AND PRIORITY ACTIONS

Create a panel titled:

“AI Insights & Priority Actions”

Example:

“3 inspections require engineer verification.”

“Possible visible cracking detected in Green View Society.”

Add buttons:

“View Details”

“Review All”

Use a soft orange alert background.

START NEW INSPECTION CARD

Create a prominent orange feature card on the right.

Title:

“Start New Inspection”

Description:

“Add building details, upload inspection images, and receive AI-assisted preliminary observations.”

Primary button:

“Start Inspection”

Optional secondary action:

“Upload Image”

Add a subtle structural grid or geometric background pattern.

INSPECTION ANALYTICS

Create a section titled:

“Structural Inspection Analytics”

Add tabs:

- Inspections

- Defects

- Severity

- Reports

Use Recharts.

Display monthly inspection data and findings.

Add a date filter:

- Last 7 Days

- Last 30 Days

- Last 6 Months

- Last 12 Months

Use clean charts with subtle grid lines.

Use orange only for selected or important data.

INSPECTION SCHEDULE

Create a right-side schedule card.

Include:

- Month selector

- Previous and next controls

- Calendar

- Highlighted inspection dates

- “Add Inspection” button

Below the calendar, display upcoming inspections with:

- Building name

- Inspection type

- Date

- Time

- Status

- View or Edit action

RECENT INSPECTIONS

Create a searchable inspection table.

Include:

- Search input

- Filter button

- Status dropdown

Columns:

ID

Building Name

Inspection Type

Inspection Date

Findings

Status

Actions

Actions:

- View

- Edit

- Generate Report

Use status badges:

Completed

In Progress

Draft

Needs Review

High Priority

Critical

AI INSPECTION WORKSPACE

Create a complete AI-assisted inspection page.

Desktop layout:

Left panel:

Inspection history

Center panel:

Inspection workspace

Right panel:

Inspection summary and progress

LEFT PANEL

Include:

“+ New Inspection”

Search inspection history

Recent inspections:

- Green View Society

- Sunrise Towers

- Orchid Residency

- Lakeview Apartments

CENTER WORKSPACE

Create the following workflow sections.

SECTION 1:

“Building & Inspection Details”

Fields:

- Building name

- Building location

- Building type

- Building age

- Owner or responsible authority

- Inspection date

- Inspector name

Add a button:

“Improve Details with AI”

This feature may organize or improve entered text but must not invent engineering information.

SECTION 2:

“Structural Component”

Use selectable chips:

- Wall

- Column

- Beam

- Slab

- Ceiling

- Staircase

- Balcony

- Other

SECTION 3:

“Upload Structural Image”

Create a drag-and-drop upload area.

Text:

“Upload Structural Image”

“JPG, JPEG, PNG, or WEBP”

Add:

“Choose Image”

After upload, display:

- Image preview

- File name

- Remove button

- Analyze with AI button

SECTION 4:

“AI Preliminary Observation”

Display:

Possible visible condition

Suggested defect category

Suggested severity

AI confidence, if available

Add this warning:

“AI-generated observations are preliminary. Engineer verification is required.”

Actions:

- Accept

- Edit

- Reject

SECTION 5:

“Engineer Verification”

Fields:

- Verified observation

- Defect category

- Final severity

- Recommendation

- Engineer remarks

The engineer must be able to modify all AI-generated information.

Severity options:

- Low

- Moderate

- High

- Critical

SECTION 6:

“Inspection Progress”

Display a horizontal step indicator:

Building Details

→ Image Upload

→ AI Analysis

→ Engineer Verification

→ Report Generation

Use orange for the active step.

BOTTOM AI ASSISTANT

Add an input:

“Ask NimaStruct AI about this inspection…”

Add:

- Attach image icon

- Send button

Do not allow the AI assistant to issue a final structural safety certificate.

RIGHT INSPECTION SUMMARY PANEL

Display:

“Green View Society – Structural Audit”

Information tags:

Residential

15 Years Old

Mumbai

Display inspection workflow:

Building Details

Image Upload

AI Analysis

Engineer Review

Report Generation

Show completion percentage.

Example:

Inspection Progress

70%

Add:

- Save Draft

- Review Inspection

- Generate Report

REPORTS PAGE

Create a Reports page with:

- Search

- Date filter

- Report status filter

- Report cards or table

Display:

- Report ID

- Building name

- Inspection date

- Engineer

- Report status

- Generated date

Actions:

- View

- Download

- Regenerate

Create a report preview page.

The report should contain:

1. NimaStruct logo and report title

2. Building details

3. Inspection details

4. Inspector details

5. Inspection summary

6. Uploaded inspection images

7. AI preliminary observations

8. Engineer-verified findings

9. Defect categories

10. Final severity levels

11. Recommendations

12. Engineer remarks

13. Final report summary

14. Report generation date

Add:

“Download PDF”

ANALYTICS PAGE

Create an analytics dashboard containing:

- Total inspections

- Inspections by month

- Findings by defect category

- Findings by severity

- Inspection completion rate

- Report generation statistics

Use Recharts.

SUPABASE INTEGRATION

Set up Supabase for:

1. Authentication

2. Database

3. Image storage

4. Inspection records

5. Findings

6. Reports

Create these tables:

profiles

Fields:

- id

- full_name

- email

- role

- created_at

inspections

Fields:

- id

- building_name

- location

- building_type

- building_age

- owner_name

- inspection_date

- inspector_id

- status

- created_at

inspection_images

Fields:

- id

- inspection_id

- image_url

- component

- description

- uploaded_by

- created_at

findings

Fields:

- id

- inspection_id

- image_id

- ai_observation

- verified_observation

- defect_category

- preliminary_severity

- final_severity

- recommendation

- engineer_remarks

- verification_status

- verified_by

- created_at

reports

Fields:

- id

- inspection_id

- report_url

- generated_by

- approval_status

- generated_at

Create proper foreign-key relationships.

Implement Row Level Security.

Users should only access records they are authorized to view.

Create a secure Supabase Storage bucket for inspection images.

AI INTEGRATION

For the first version:

Create a clean AI analysis service interface.

If an AI API key is not available, use realistic mock AI responses so the complete user flow can be demonstrated.

Example mock output:

Observation:

“Possible visible surface crack detected.”

Defect category:

“Crack”

Preliminary severity:

“Moderate”

Confidence:

“82%”

Status:

“Preliminary — Engineer verification required.”

Do not hardcode AI results directly inside UI components.

Create a separate AI service file so a real vision API can be connected later.

IMPORTANT:

Do not expose secret API keys in frontend code.

Use environment variables.

AUTHENTICATION

Create:

- Login page

- Sign-up page

- Logout

- Protected routes

- User profile menu

ROLES

Support:

- Admin

- Engineer

- Inspector

- Viewer

Use role-based permissions.

RESPONSIVE DESIGN

Desktop:

- Full sidebar

- Four dashboard cards in one row

- Multi-column layout

- Three-column inspection workspace

Tablet:

- Collapsible sidebar

- Two cards per row

- Right inspection panel moves below the main workspace

Mobile:

- Hamburger navigation

- Single-column layout

- Full-width cards

- Full-width buttons

- Mobile-friendly forms

- Tables become horizontally scrollable or card-based

LOADING STATES

Add:

- Dashboard skeleton loaders

- Image-upload progress

- AI-analysis loading state

- Report-generation loading state

Example:

“Analyzing structural image…”

SUCCESS MESSAGES

Examples:

“Inspection created successfully.”

“Image uploaded successfully.”

“Finding verified successfully.”

“Report generated successfully.”

ERROR MESSAGES

Examples:

“Unable to upload the image. Please try again.”

“AI analysis could not be completed. Please try again.”

“Please complete the required inspection details.”

ACCESSIBILITY

Ensure:

- Good color contrast

- Keyboard navigation

- Visible focus states

- Accessible labels

- Tooltips for icon-only buttons

- Status is communicated using both color and text

- Responsive readable typography

CODE QUALITY

Use:

- Reusable components

- Clean component structure

- JavaScript only

- Clear file names

- No unnecessary duplicate code

- Proper loading and error states

- Modular services

- Reusable UI components

Do not create a single giant component.

Use a structure similar to:

src/

  components/

    dashboard/

    inspections/

    ai/

    reports/

    analytics/

    layout/

    ui/

  pages/

  services/

  hooks/

  lib/

  data/

  assets/

FIRST IMPLEMENTATION PRIORITY

Build the application in this order:

1. App layout and navigation

2. Dashboard UI

3. Inspection list

4. Create inspection form

5. AI inspection workspace

6. Image upload

7. Mock AI analysis

8. Engineer verification

9. Reports

10. Analytics

11. Supabase integration

12. Authentication

13. Responsive optimization

Begin by building the complete polished frontend with realistic sample data.

Do not wait for backend integration before completing the UI.

Make the application visually polished and presentation-ready.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6a3e8322-52a7-454a-aa82-3e8379c680b5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
