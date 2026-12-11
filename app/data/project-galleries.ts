export type ShowcaseSlide = {
  label: string;
  file: string;
  title: string;
  desc: string;
  imageAlt: string;
  imageNote?: string;
  companion?: { file: string; imageAlt: string; width: number; height: number };
  bullets: string[];
  width: number;
  height: number;
};

export const projectGalleries = {
  "flowody": [
    {
      label: "Job Dashboard",
      file: "flowody-dashboard.webp",
      title: "See where every job stands",
      desc: "Follow jobs from enquiry and quote through scheduled work, completion and invoicing. Open the shared record to see the customer, site, documents and next steps.",
      imageAlt: "Flowody sample dashboard with job-stage totals, a searchable work list and quick actions",
      bullets: [
        "Organise larger jobs into phases and tasks with deadlines and priorities.",
        "Review team workload, job status, revenue and outstanding invoices from the dashboard.",
        "Search linked customer records, site contacts, job history and notes.",
      ],
      width: 1800,
      height: 891,
    },
    {
      label: "Booking Requests",
      file: "flowody-booking-request.webp",
      title: "Give customers a way to request their next visit",
      desc: "Create a secure booking request link for a customer and site. The customer can suggest service dates and provide details for the office to review before confirming a booking.",
      imageAlt: "Sample Flowody booking enquiry with customer, site, contact and email options",
      bullets: [
        "Review incoming requests in the workspace before scheduling the work.",
        "Use the same process for a new enquiry or a repeat service.",
      ],
      width: 1800,
      height: 1093,
    },
    {
      label: "Quotes",
      file: "flowody-branded-quote.webp",
      title: "Send a branded quote customers can review",
      desc: "This sample quote shows the business logo, customer and site details, the quote validity date, itemised work and the total including GST.",
      imageAlt: "Northstar Electrical sample quote with a logo, customer and site details, four priced line items, GST and a total",
      bullets: ["Build pricing from saved sections and service catalogue items.", "Share the quote so customers can review and accept it through a secure link."],
      width: 1800,
      height: 1093,
      imageNote: "Flowody document preview with fictional business and customer details.",
    },
    {
      label: "Scheduling",
      file: "flowody-calendar-team.webp",
      title: "Plan visits across the whole crew",
      desc: "See colour-coded bookings in day, week or month view. Drag jobs to a new slot, resize bookings in the day view and assign separate time blocks to crew members on multi-day jobs.",
      imageAlt: "Flowody demo team calendar with technician rows, colour-coded jobs and an unscheduled jobs list",
      bullets: [
        "Set team roles and keep office and field staff in sync with job updates and push notifications.",
        "Connect Google Calendar or Outlook and switch the workspace between light and dark themes.",
      ],
      width: 1800,
      height: 1110,
    },
    {
      label: "Visit Updates",
      file: "flowody-visit-reminders.webp",
      title: "Keep the site contact informed at each step",
      desc: "Choose when automatic appointment reminders go out and whether the designated site contact receives email or SMS. When a booking moves, the team can send an update, mark the contact already informed or leave a follow-up flag.",
      imageAlt: "Flowody customer appointment reminder controls showing channels and send timing",
      bullets: [
        "Optional arrival and departure updates can follow the first crew check-in and final checkout.",
        "Configure lead time and the company-local sending time. SMS uses paid credits.",
      ],
      width: 1800,
      height: 1125,
    },
    {
      label: "Forms & Site Records",
      file: "flowody-form-builder.webp",
      title: "Keep signed paperwork and site evidence with the job",
      desc: "Build reusable job sheets, handover forms or safety checklists in the web workspace by adding your own fields, options and signature boxes. The crew completes them on site, or the customer signs through a secure link.",
      imageAlt: "Flowody form template builder editing a site safety checklist, with yes/no questions, hazard options and the Add Sections field palette",
      bullets: [
        "Store photos, certificates, documents and reports alongside the job and its completed forms.",
        "GPS check-in records attendance and distance to the site, with labour and materials linked to the same record.",
        "Completed forms can be downloaded as a branded PDF.",
        "Use the responsive web workspace or the connected iOS and Android app.",
      ],
      width: 1800,
      height: 1062,
      imageNote: "Flowody web form builder with sample data.",
    },
    {
      label: "Purchasing",
      file: "flowody-purchase-order.webp",
      title: "Keep supplier purchases tied to the work",
      desc: "Order materials from suppliers, track each purchase order from draft to received and tie the cost back to the job.",
      imageAlt: "Flowody purchase orders list with status totals and seven sample orders from trade suppliers, several linked to jobs",
      bullets: [
        "Link purchase orders, supplier bills and expenses to the relevant job where applicable.",
        "Prepare orders with line items and delivery details, then send them as a PDF by email.",
        "Track draft, sent, partially received, received and cancelled orders at a glance.",
      ],
      width: 1800,
      height: 1125,
    },
    {
      label: "Job Costs & Reports",
      file: "flowody-cost-report.webp",
      title: "See what the work costs before you invoice",
      desc: "Compare recorded labour and materials with the quoted value. The cost report separates supplier bills, other expenses, labour, tax and open purchase orders.",
      imageAlt: "Flowody cost report showing total spend, supplier invoices, expenses, labour and GST credits with a breakdown by category",
      bullets: [
        "Break down costs by category, supplier, job or month and export the report to CSV.",
        "Review job margins alongside the financial summary and outstanding invoices.",
      ],
      width: 1800,
      height: 1125,
    },
    {
      label: "Invoicing",
      file: "flowody-branded-invoice.webp",
      title: "Turn an accepted quote into a branded invoice",
      desc: "Carry the agreed items into an editable draft, review labour, materials and tax, then publish. The sample invoice shows the logo, invoice number, due date, itemised charges and GST total.",
      imageAlt: "Northstar Electrical sample tax invoice with a logo, invoice number, due date, four priced line items, GST and a total",
      bullets: ["Combine multiple jobs on one invoice and attach relevant job files.", "Share the invoice by email, SMS or WhatsApp."],
      width: 1800,
      height: 1093,
      imageNote: "Flowody document preview with fictional business and customer details.",
    },
    {
      label: "Payments & Accounts",
      file: "flowody-payment-receipt.webp",
      title: "Record the payment and give the customer a receipt",
      desc: "Stripe payments update the invoice and trigger a branded receipt. For cash or bank transfers, record the payment in Flowody and email or download the receipt.",
      imageAlt: "Sample Northstar Electrical quote, tax invoice and payment receipt shown together, with the receipt on a phone",
      bullets: [
        "Connect Xero or QuickBooks for two-way accounting sync.",
        "Keep the receipt and payment history with the customer invoice.",
      ],
      width: 1400,
      height: 1200,
    },
    {
      label: "Renewal Reminders",
      file: "flowody-renewal-reminders.webp",
      title: "Follow up when recurring service comes due",
      desc: "Track upcoming tests, inspections and repeat maintenance by customer and site. Set a due date and recurrence, then choose how the office is notified.",
      imageAlt: "Flowody renewal reminders list with status filters and a sample upcoming due date",
      bullets: [
        "Notify the team in Flowody or by email, with optional customer SMS using paid credits.",
        "Send a booking request link when the customer is ready to choose their next visit.",
      ],
      width: 1800,
      height: 1055,
    },
    {
      label: "Email Campaigns",
      file: "flowody-campaign-templates.webp",
      title: "Prepare the message and choose who receives it",
      desc: "Send from a connected business mailbox. Build an audience from all customers, pricing profiles, saved groups or individual addresses and review it before sending.",
      imageAlt: "Flowody campaign template editor with personalisation fields, subject and sample message body",
      bullets: [
        "Save recipient groups for future campaigns and reuse branded templates with customer and company fields.",
        "Use separate templates for day-to-day job, quote, invoice and reminder emails.",
      ],
      width: 1800,
      height: 1125,
    },
  ],
  "flowody-mobile": [
    {
      label: "Job Details",
      file: "flowody-mobile-job.webp",
      title: "Get the details for the right visit",
      desc: "Open an assigned booking to see its customer, site, visit window and instructions. Call, text or email the relevant contact and open directions from the job.",
      imageAlt: "Flowody mobile demo job with contact actions, a visit window and a GPS check-in button",
      bullets: [
        "Review site and job notes, forms, files and photos before starting.",
        "Use the booking context to open the correct visit on a job with multiple appointments.",
      ],
      width: 590,
      height: 1282,
    },
    {
      label: "My Jobs",
      file: "flowody-mobile-schedule.webp",
      title: "See what’s booked for the day",
      desc: "Browse assigned jobs and visits by date, check their status and open a booking to see where to go and when to arrive.",
      imageAlt: "Flowody My Jobs screen with a date strip, three scheduled jobs and a crew card showing who is checked in",
      bullets: [
        "Work from the same schedule as the office and see where the crew is today.",
        "Open the visit to use site directions and check in on arrival.",
      ],
      width: 1000,
      height: 1369,
    },
    {
      label: "Attendance & Breaks",
      file: "flowody-mobile-attendance-light.webp",
      title: "Record attendance and correct a missed checkout",
      desc: "Check in and out on site with GPS-assisted attendance. Enter past labour manually for the right work date, or record the actual finish time if you missed a checkout.",
      imageAlt: "Flowody light-mode Edit Visit screen with GPS arrival, checkout time, a 30-minute unpaid break and four billable hours",
      bullets: [
        "Deduct unpaid breaks and see the resulting billable time.",
        "Record parts or materials used as part of the visit wrap-up.",
      ],
      width: 780,
      height: 1600,
      imageNote: "Light-mode app preview with a sample visit.",
    },
    {
      label: "Forms & Safety",
      file: "flowody-mobile-form-and-pdf.webp",
      title: "Complete checklists and collect signatures on site",
      desc: "Open a job’s safety or completion form, answer the checklist and add notes. Capture a signature on the device and keep the completed record with the job for office review.",
      imageAlt: "Flowody site safety checklist completed and signed on a phone, next to the branded PDF version of the same form",
      bullets: [
        "Complete job sheets, handover forms and safety checks assigned to the visit.",
        "Keep completed forms alongside the rest of the job record, with a branded PDF copy.",
      ],
      width: 1400,
      height: 1174,
      imageNote: "Phone and PDF preview with sample data.",
    },
    {
      label: "Files & Photos",
      file: "flowody-mobile-files.webp",
      title: "Keep site files and evidence with the job",
      desc: "Open site instructions, reports and shared documents from the job. Where your workspace allows uploads, take a site photo, add an existing image or attach a file with a note.",
      imageAlt: "Flowody Files and Photos screen with camera, photo and file actions and a sample document list",
      bullets: [
        "Use the shared job record to make site evidence available to the office.",
        "Access follows the workspace’s permissions and file visibility.",
      ],
      width: 780,
      height: 1120,
      imageNote: "Mobile interface preview with sample data.",
    },
    {
      label: "Timesheets",
      file: "flowody-mobile-timesheet-entries.webp",
      title: "Review hours by job and work date",
      desc: "See recorded job entries, start and finish times and hours for the selected day, or switch to the week view for a summary.",
      imageAlt: "Flowody Timesheet screen with a date selector, three sample entries and 7.5 booked hours",
      bullets: [
        "See entry status and hours booked before the office reviews labour records.",
        "Use the visit’s labour controls to record manual time or make a correction.",
      ],
      width: 693,
      height: 1500,
      imageNote: "Mobile interface preview with sample data.",
    },
    {
      label: "Tasks & Bulletins",
      file: "flowody-mobile-bulletins.webp",
      title: "See what needs attention before heading out",
      desc: "The home screen shows shift status, pinned company notices and assigned tasks together. Open a bulletin to read it and acknowledge it when required.",
      imageAlt: "Flowody mobile home screen with on-shift status, bulletin board notes and upcoming tasks with due dates",
      bullets: [
        "Track assigned tasks and see their status.",
        "Read company notices from the same account you use for jobs.",
      ],
      width: 900,
      height: 1957,
    },
    {
      label: "Notifications",
      file: "flowody-mobile-notifications.webp",
      title: "Get updates when the day changes",
      desc: "Push notifications help the crew keep up with assignments, schedule changes, tasks and company announcements. Open the notification feed to revisit an update.",
      imageAlt: "Flowody push notifications on an iPhone lock screen for a new job and a safety form, next to the in-app notifications feed",
      bullets: [
        "Review unread updates in one place.",
        "Choose your notification and light or dark theme preferences from the app settings.",
      ],
      width: 1000,
      height: 1304,
    },
    {
      label: "Admin Tools",
      file: "flowody-mobile-quote.webp",
      title: "Prepare quotes and organise work from the field",
      desc: "Owners and admins can create customers, sites and jobs, assign or schedule visits, and prepare quotes without returning to a desktop.",
      imageAlt: "Flowody mobile quote editor preview showing a named section, two line items and buttons for catalogue items and saved sections",
      bullets: [
        "Build quote sections from catalogue items or saved sections, then review the PDF and send when ready.",
        "Use role-based access for customer, scheduling and quoting tools.",
      ],
      width: 780,
      height: 1300,
      imageNote: "Mobile interface preview with sample data.",
    },
    {
      label: "Light & Dark Mode",
      file: "flowody-mobile-light-dark.webp",
      title: "Comfortable to use early, late and on site",
      desc: "The app follows the phone's light or dark setting. The home screen keeps the shift status, team bulletin board and upcoming tasks together in both themes.",
      imageAlt: "Flowody mobile home screen side by side in light and dark mode, showing the on-shift status, bulletin board notes and task list",
      bullets: [
        "Light and dark themes on iOS and Android.",
        "Pinned bulletin notes and tasks with due dates and assignees.",
      ],
      width: 1562,
      height: 1600,
      imageNote: "iPhone screens with sample data.",
    },
  ],
  "movivate": [
    {
      label: "Homepage",
      file: "movivate-web-home.webp",
      title: "A homepage that gets people moving",
      desc: "The marketing site introduces Movivate with a live workout preview: tap play and the timer, set counter and controls respond like the app.",
      imageAlt: "Movivate homepage hero with the headline Make room for movement and an interactive phone showing an Abdominal Crunch timer",
      bullets: ["Responsive Next.js site in English and Turkish.", "Feature landing pages for the custom workout builder, weekly planner and calorie tracker."],
      width: 1800,
      height: 963,
    },
    {
      label: "Build Your Own",
      file: "movivate-web-build-your-own.webp",
      title: "Explain custom programs step by step",
      desc: "The Make it yours section walks through building a program in six steps, from naming it and choosing exercises to setting sets, reps and rest, planning the week and tracking calories.",
      imageAlt: "Movivate homepage section Don't just follow a plan. Build your own, with six steps and a phone showing sets, reps and rest for Squats",
      bullets: ["Each step shows a matching app screen.", "Links to the custom workout builder, weekly planner, calorie tracker and exercise library pages."],
      width: 1800,
      height: 1125,
    },
    {
      label: "Feature Tour",
      file: "movivate-web-tour-program.webp",
      title: "Real app screens, explained",
      desc: "The feature tour uses real app screens with numbered callouts. Build your own shows how a program gets its name, cover and estimated length and calories.",
      imageAlt: "Movivate homepage feature tour on Build your own, with numbered callouts on the custom program screen",
      bullets: ["Six tabs: find a workout, learn every move, build your own, plan your week, log your food and see what you burn."],
      width: 1800,
      height: 1125,
    },
    {
      label: "Create a Program",
      file: "movivate-web-custom-program.webp",
      title: "Build a custom workout from individual exercises",
      desc: "In My Programs, choose New program and click Add exercise. Back in the editor, set the number of sets, reps or timed intervals, and rest for each movement.",
      imageAlt: "Movivate desktop New program editor with Add exercise and editable sets, reps, seconds and rest fields",
      bullets: ["Reorder exercises with the arrow controls.", "Save your custom workout with Pro and reuse it in your weekly plan."],
      width: 1800,
      height: 1095,
      imageNote: "Desktop web interface with demo data.",
    },
    {
      label: "Weekly Plan",
      file: "movivate-web-weekly-plan.webp",
      title: "Build a weekly training plan on the web",
      desc: "Arrange workouts, walks, sports and recovery days in the signed-in Pro planner. This week pairs three Movivate workouts with two walks, Saturday tennis and a Sunday rest day.",
      imageAlt: "Movivate desktop weekly planner with seven days, three workouts, two walks, tennis and rest",
      bullets: ["Set a duration or walking step target for individual days.", "Create a multi-week plan or add a week to an existing one. Saved changes sync to the app."],
      width: 1800,
      height: 1125,
      imageNote: "Desktop web interface with demo data.",
    },
    {
      label: "Add from Library",
      file: "movivate-web-workout-day.webp",
      title: "Add a library workout to a planned day",
      desc: "Open a workout day in the Pro weekly planner and click Choose from library. Pick a Free or Pro program to add its next unfinished session. Here, Wednesday is set to Day 1 of 7-Day Low-Impact Start.",
      imageAlt: "Wednesday’s workout editor with 7-Day Low-Impact Start selected and the Choose from library button visible",
      bullets: ["Click Save changes to sync the updated plan to the mobile app.", "Choose a saved custom workout to link the day to your routine."],
      width: 1800,
      height: 898,
      imageNote: "Desktop web interface with demo data.",
    },
    {
      label: "Meal Planner",
      file: "movivate-weekly-meal-planner.webp",
      title: "Plan the week’s meals on a larger screen",
      desc: "The Pro web workspace shows meals for the full week, with estimated calories and a clear distinction between planned meals and meals already eaten. The signed-in nutrition log syncs with the mobile app.",
      imageAlt: "Movivate Pro web nutrition calendar with demo meals across a week",
      bullets: ["Plan breakfast, lunch, dinner and snacks", "Reuse meals and review daily totals alongside the food log"],
      width: 1800,
      height: 1125,
    },
  ],
  "movivate-mobile": [
        {
            "label": "Custom Programs",
            "file": "movivate-mobile-store-custom-programs.webp",
            "title": "Build your own workout program",
            "desc": "Choose the exercises, sets, reps and rest for each program instead of following someone else's template. Movivate estimates the duration and calories as you build it.",
            "imageAlt": "Movivate on iPhone: custom program builder with callouts for your exercises, your sets and reps and your rest times",
            "bullets": [
                "Reorder exercises by dragging the handle.",
                "Programs and photos sync to your Movivate account."
            ],
            "width": 1000,
            "height": 1590
        },
        {
            "label": "Weekly Program",
            "file": "movivate-mobile-store-weekly-program.webp",
            "title": "Make the whole week yours",
            "desc": "Tap any day to set a workout, walk, sport or rest. The weekly program shows active days, planned workouts and progress at a glance.",
            "imageAlt": "Movivate on iPhone: Alex's weekly custom plan with a day picker and a week summary card showing active days, rest days and planned minutes",
            "bullets": [
                "Daily step targets with steps from Apple Health on iPhone.",
                "Changes save automatically."
            ],
            "width": 1000,
            "height": 1590
        },
        {
            "label": "Calories",
            "file": "movivate-mobile-store-calories.webp",
            "title": "Calories in. Calories out.",
            "desc": "See what you ate and what you burned side by side each day, with weekly average calories and protein against your goals.",
            "imageAlt": "Movivate on iPhone: activity screen with Apple Health and Movivate calories, overlaid with weekly average calories and protein against goals",
            "bullets": [
                "Burned calories from Apple Health on iPhone and Movivate workouts.",
                "Switch between day and week views."
            ],
            "width": 1000,
            "height": 1590
        },
        {
            "label": "Nutrition Plan",
            "file": "movivate-mobile-store-nutrition-plan.webp",
            "title": "Plan meals and track what you eat",
            "desc": "Log meals by day, mark planned meals as eaten and keep calories, protein, carbs and fat together in one daily view.",
            "imageAlt": "Movivate on iPhone: daily nutrition log with calories and protein, overlaid with the daily calorie and protein goal settings",
            "bullets": [
                "Pro meal planning for the whole week.",
                "Add foods to any meal from the daily log."
            ],
            "width": 1000,
            "height": 1590
        },
        {
            "label": "Guided Workout",
            "file": "movivate-mobile-store-guided-workouts.webp",
            "title": "Follow the movement and countdown",
            "desc": "The guided player combines an animated exercise demonstration with the timer, set information and playback controls.",
            "imageAlt": "Movivate on iPhone: guided workout player for Hip Hinge with a 3D demonstration, 28-second countdown and playback controls",
            "bullets": [
                "Pause, move back or skip from the workout player."
            ],
            "width": 1000,
            "height": 1590
        },
        {
            "label": "Pro",
            "file": "movivate-mobile-store-pro.webp",
            "title": "Unlimited programs with Pro",
            "desc": "Free users can follow the free programs. Pro unlocks unlimited custom programs, weekly workout plans, meal planning and every premium program, with a 30-day free trial.",
            "imageAlt": "Movivate on iPhone: Pro sheet over My Programs, Build your own programs with Pro, with a list of Pro features and a Start 30-day free trial button",
            "bullets": [
                "Subscriptions through the App Store and Google Play.",
                "Your programs saved on every device."
            ],
            "width": 1000,
            "height": 1404
        },
        {
            "label": "Explore",
            "file": "movivate-ios-01-explore.webp",
            "title": "Or start from a ready-made workout",
            "desc": "Browse Free and Pro workout programs and explore sessions by equipment.",
            "imageAlt": "Movivate on iPhone: Explore screen with Free and Pro program filters and equipment categories",
            "bullets": [
                "Add a library workout to any day of your weekly program."
            ],
            "width": 1206,
            "height": 2622
        },
        {
            "label": "Exercise Library",
            "file": "movivate-ios-03-exercise-library.webp",
            "title": "Find the movements for your routine",
            "desc": "Search the exercise library and filter by equipment when choosing movements for a custom program.",
            "imageAlt": "Movivate on iPhone: exercise library showing a search field, equipment filter and exercise list",
            "bullets": [
                "Browse individual exercises with illustrated previews."
            ],
            "width": 1206,
            "height": 2622
        },
        {
            "label": "Overview",
            "file": "movivate-mobile-store-overview.webp",
            "title": "Your workout plan, built by you",
            "desc": "The Movivate App Store overview: build custom programs, plan the week and track calories.",
            "imageAlt": "Movivate App Store overview: Your workout plan, built by you, with Plan, Build and Track phones",
            "bullets": [
                "Custom workout programs, weekly plans and calorie tracking."
            ],
            "width": 1000,
            "height": 2167
        }
    ],

} satisfies Record<string, ShowcaseSlide[]>;
