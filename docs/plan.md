# Portfolio plan

This plan develops the existing [AI Career Fieldnotes research portfolio](/) into a clear career portfolio. It is a public project plan; the personal career reflection belongs in Canvas and is not included here.

## Target, reader, and goal

- **Target role:** Forward-Deployed Engineer (FDE), with AI solutions engineering and AI operations as adjacent paths. The research describes FDE work as combining software implementation, customer problem solving, and deployment in real environments. I will use the job-market snapshot to validate what employers actually request at internship, entry, mid-level, and senior stages.
- **Primary reader:** A recruiter or hiring manager for an AI or software role in New York or New Jersey. A classmate or instructor should also be able to understand the project and follow its evidence.
- **Goal:** In a few minutes, a reader can understand the research question, see what I contributed to each project, inspect the source code, and find my résumé and professional profiles.

## Layout options and choice

| Layout | Strengths | Tradeoffs | Tools that fit |
| --- | --- | --- | --- |
| Editorial case-study site with a short introduction, project pages, evidence, and clear navigation | Gives each project room for context, decisions, contribution, and reflection; works well for reading research and showing process | Needs concise writing and consistent page structure | VitePress and Markdown for the site; GitHub for source and version history; Figma for a wireframe if needed |
| Visual dashboard or card grid with project tiles, skill tags, and résumé links | Fast to scan; makes several projects visible at once | Can hide what I personally did and why the work matters; dense cards can be awkward on small screens | Figma or Canva for a mockup; HTML/CSS or a site builder for implementation |

**Choice:** Keep the editorial case-study approach and add a compact project index near the top. The restrained typography, consistent headings, source links, and generous spacing should make the work feel careful, credible, and technically grounded. The research portfolio already uses this structure, so it can be extended without losing its evidence trail. Use the same page pattern for both project stories: purpose, my role, process, tools, result, code, and what I learned.

## User stories and checks

| User story | Check for success |
| --- | --- |
| As a recruiter, I want to understand the AI career research and see its sources so I can judge its relevance and care. | From the home page, open the Plan and research pages; confirm the question, NY/NJ focus, career stages, and dated sources are understandable. |
| As a classmate, I want to see the group project, understand my contribution, and open its code so I can review the work. | The group project story names my specific contribution and links to the group repository; open that link on desktop and phone and confirm the repository loads. |
| As a reader, I want to understand the T-shirt project and how it was made so I can see a second kind of work. | The T-shirt story includes its goal, my role, process, tools, outcome, and a working link to its repository. |
| As a hiring manager, I want to find the résumé, real GitHub, LinkedIn, and project repositories without searching so I can check the candidate's work. | Every link is visible from the portfolio navigation or a contact section, uses the correct public URL, and opens successfully. |
| As a phone user or keyboard user, I want to browse the stories and open code links without a mouse so I can use the portfolio on my device. | At a narrow phone width, no page content overflows horizontally; using Tab, Shift+Tab, Enter, and visible focus outlines reaches and opens each navigation item and project link. |

### Portfolio contents to plan

This assignment asks me to plan what the portfolio should contain; it does not require me to publish personal account details or attach private documents to this public planning page. In the finished portfolio, I would organize these materials so readers can understand the work and reach approved code:

| Portfolio item | Plan for presenting it |
| --- | --- |
| T-shirt project story | A case study describing its goal, my contribution, process, tools, outcome, and what I learned. Include a link to the T-shirt project repository. |
| Group project story | A case study identifying the group goal and my specific contribution, with a link to the group repository. Check that the repository is accessible to the intended reader. |
| AI career research story | Present this existing research portfolio as another project and link to its [repository](https://github.com/jo373-droid/is117005-ai-career-research). |
| Résumé | Plan a résumé section or approved link for a hiring reader. Review it for private contact or identifying details before deciding whether to publish it. |
| GitHub profile | Plan a link to my real profile so a reader can browse my public code and repositories. |
| LinkedIn profile | Plan a link to my real professional profile for readers who want to learn about my experience. |

The phone-focused story check is: can a reader open the group project story on a phone, understand what I built, and follow its code link to the intended repository? Apply the same check to the T-shirt story. The exact links and whether the résumé is public are decisions for the final portfolio; this reflection does not need those personal details.

## React idea applied to this site

A reusable component is a page piece that can be used in more than one place. On this site, each career profile follows the same pattern: role summary, responsibilities, skills, entry routes, and evidence. In a React version, that repeated profile layout could be one `CareerProfile` component fed different role data, so the structure stays consistent while the content changes.

State is information that changes while someone uses a page. For example, a React career directory could keep the reader's search text and selected career stage (internship, entry, mid-level, or senior) as state, then filter the job cards when those choices change. The current VitePress research pages are static documents; this describes a possible interactive extension rather than claiming that filter already exists.

## AI-assisted review, checks, and measurement

I will use AI to review one decision at a time: first whether the target role follows from the research; next whether the two layout options fit the readers; then whether each story has a testable check; and finally whether accessibility and privacy are covered. I will compare each suggestion with the sources and the actual project, revise or reject suggestions that do not fit, and only ask for code after the plan is settled. AI suggestions are drafts, not evidence about job growth or a substitute for peer feedback.

- **Keyboard check:** Navigate every page with Tab and Shift+Tab; activate links with Enter; confirm the current focus is visible and the navigation order makes sense.
- **Phone check:** Inspect the published site at a narrow viewport (about 375 CSS pixels); check readable text, working menus and links, and no sideways page scrolling.
- **Private-data check:** Keep the career reflection in Canvas only. Before publishing, check résumé and project pages for a home address, personal phone number, private email, student ID, API keys, credentials, and classmates' details or work shared without permission. Link only to public profiles and approved project artifacts.
- **One measure:** Measure the **project-code link success rate** in a short usability check: of the project repository links tested, how many open the intended repository on the first try? Record the numerator and denominator. A simple checklist or spreadsheet is enough; this plan does not claim that a measurement has been performed.

## Peer review and revision record

Ask one classmate to explain one story in their own words and describe how they would test it. Ask what they expect to happen when they follow its code link. Then revise the story or check based on what they say.

**Feedback status:** Not yet recorded. No classmate feedback was present in the project materials, so this section is deliberately left for real feedback rather than a fabricated response.

| Record | Add after the classmate review |
| --- | --- |
| Story reviewed |  |
| What the classmate understood |  |
| How they would test it |  |
| Confusion or suggestion |  |
| Revision made to this plan |  |

After recording the review, publish the revised plan at this same page and submit its direct link in the project record.
