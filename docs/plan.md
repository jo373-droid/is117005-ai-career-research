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


## Plain white T-shirt store plan

This section plans a small demonstration store for the plain white T-shirt project. The store is a prototype: checkout uses demo data only and does not accept payment.

**Store prototype:** [View OFFTRAIL / GOODS](https://jo373-droid.github.io/is117005-ai-career-research/tshirt-store/) · [Browse its source code](https://github.com/jo373-droid/is117005-ai-career-research/tree/main/tshirt-store)

### Shopper, promise, and honest persuasion

- **Shopper:** A college-age shopper in the New York / New Jersey area looking for a simple, affordable everyday white T-shirt. They want a reliable fit, know what the shirt is made of, and want the final price to be clear before choosing.
- **Brand promise:** “A straightforward white tee, with clear fit and fabric details and no surprises at checkout.” The store will make only product claims that match the shirt and its specifications.
- **Honest way to persuade 1 — reduce fit uncertainty:** Show the actual size range, garment measurements, fit description, and clear size-selection controls. Use truthful photos of the shirt and, if available, an accurate scale or fit reference. Product-page research identifies size and visual detail as important decision points; Baymard recommends visible button controls for sizes rather than hiding them in a dropdown ([product-page UX findings](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux?r=0)).
- **Honest way to persuade 2 — show value plainly:** State the fabric composition, care information, price, and any demo shipping/tax assumptions together. Use a real product photo and a short, factual description. Do not invent reviews, sustainability claims, limited stock, or countdowns. FTC guidance says advertising claims should be truthful and supported; fake scarcity can mislead shoppers ([FTC advertising guidance](https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business), [FTC dark-pattern report](https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf)).

These are design hypotheses based on common shopping concerns and usability guidance, not results from interviews with actual customers. A classmate review will help test whether the promise and information are understandable.

### Two store designs and tool choice

| Design | What it looks like | Strength | Tradeoff |
| --- | --- | --- | --- |
| Product-first editorial page | One large shirt image, short brand promise, price, color, size buttons, size/fit details, fabric/care, and a clear demo checkout action | Keeps attention on one product and answers fit and material questions before checkout | Longer page; details need clear headings and spacing |
| Catalog-first grid | Several shirt cards with image, title, price, and quick-add controls, followed by a compact cart | Makes multiple options easy to compare and is familiar to store shoppers | If the project sells one plain white tee, it adds little value and can bury fit and fabric details |

**Choice:** Use the product-first page. With one core product, the shopper should see its appearance, available sizes, fit information, material, price, and demo status without navigating between cards. Use a clean black-and-white palette, readable sans-serif type, high-contrast buttons, generous whitespace, and real product photography on a neutral background. Keep the page welcoming and practical rather than implying luxury or performance claims the product cannot prove.

**Tools:** Build the interactive store as a small React app with Vite and publish the static files through GitHub Pages. Use GitHub for source control and the public demo. Keep this assignment plan in the existing VitePress documentation site. React fits the product because size selection, cart quantity, order summary, and confirmation need interactive state; plain HTML/CSS/JavaScript would also work, but React components can keep those repeated UI pieces consistent.

### User stories and checks

| User story | How I will tell it works |
| --- | --- |
| As a shopper, I want to see the shirt, fabric, fit, and size measurements so I can decide whether it is right for me. | Open the product page and confirm the photo, fabric/care details, price, size range, and readable measurement guide appear before checkout. |
| As a shopper, I want to select a size and quantity and see the order total so I can check my choices before ordering. | Choose two sizes in separate test orders and change quantity; verify the selected values and calculated total in the summary update correctly. |
| As a shopper, I want to place a demo order and see a reference number so I can tell that the prototype completed the flow. | Submit the demo checkout and confirm the screen labels it as a demo, shows a reference and total, and clearly states no payment was taken. |
| As a returning shopper, I want the same demo order reference and total after reloading so I can verify that the confirmation is saved. | Record the reference and total, reload the same GitHub Pages URL, and confirm the restored order displays exactly the same values. |
| As a phone or keyboard user, I want to choose a size and finish the demo checkout without a mouse so I can use the store on my device. | At a 375 CSS-pixel viewport check that content fits without horizontal scrolling; use Tab, Shift+Tab, arrow keys where appropriate, and Enter/Space to reach and operate each control, with a visible focus indicator. |

### Demo checkout data and reload behavior

GitHub Pages serves static files, so this prototype will not have a server or process real orders. JavaScript will calculate the total from a fixed demo product price, selected quantity, and any clearly labeled demo fee assumptions. On “Place demo order,” it will create one order object with a generated reference (for example, a TEE- prefix plus a timestamp/random suffix), selected size, quantity, and calculated total. It will serialize that object as JSON and save it with localStorage.setItem using the key white-tee-demo-order.

On page load, JavaScript will call localStorage.getItem for white-tee-demo-order, parse the saved JSON, and display the reference and total from that saved object. The test is to record both values, reload the same site origin, and compare them character-for-character and amount-for-amount. A “Clear demo order” control can remove the saved test order. The UI must say **Demo only — no payment is collected** at checkout and confirmation. The Web Storage API documentation explains that localStorage persists across page loads and browser restarts ([MDN: Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API)).

The saved data will contain only mock product/order details: reference, size, quantity, and total. It will not request or store a shopper's name, address, email, phone number, or card details. localStorage is browser storage, not a secure payment system, so it must never be used for credentials or sensitive personal data.

### React idea applied to this store

A **component** is a reusable piece of a page. This store could use a SizeSelector component for the size buttons and an OrderSummary component to show size, quantity, and total. Keeping them as components makes the same selection and summary UI consistent wherever the cart appears.

**State** is information that can change while someone uses the page. The selected shirt size, quantity, and current order are state: when the shopper chooses “M” instead of “S,” React updates the selection and recalculates the summary. When the demo order is submitted, JavaScript saves the confirmed values in localStorage; on reload, the app restores them to the page. React state handles the current interaction, while local storage preserves the demo confirmation across reloads.

### AI review, accessibility, privacy, and measurement

I will use AI to review one decision at a time: first the shopper and brand promise, then the two page layouts, then each story and its check, and finally the demo-order and privacy plan. I will compare suggestions with the cited guidance and the actual project, revise or reject anything unsupported, and ask for code only after the plan is settled. AI suggestions are drafts; they are not customer research or proof that shoppers prefer a design.

- **Keyboard check:** Complete product selection and demo checkout using only the keyboard. Check logical focus order, visible focus, labels for size controls, and understandable errors.
- **Phone check:** At about 375 CSS pixels, check legibility, touch targets, size selection, order summary, checkout, and confirmation. Confirm nothing requires horizontal scrolling.
- **Private-data check:** Use mock order values only. Do not request or store payment information or real customer contact details. Check the repository and screenshots for personal or classmate data before publishing.
- **One measure:** Measure **demo-order restoration success**: of 5 reload trials, how many restore the exact same reference and total? Record the count (for example, 5/5) in a simple spreadsheet or checklist. This is a planned measure; no trials have been run yet.

### Peer review and revision record

Ask a classmate to explain the shopper story about selecting a size and placing a demo order, then ask how they would test that the order survives a reload. Use what they say to revise the story, screen wording, or check.

**Feedback status:** Not yet recorded. This section needs a real classmate response before the peer-review requirement is complete.

| Record | Add after the classmate review |
| --- | --- |
| Story reviewed |  |
| What the classmate understood |  |
| How they would test it |  |
| Confusion or suggestion |  |
| Revision made to this plan |  |
