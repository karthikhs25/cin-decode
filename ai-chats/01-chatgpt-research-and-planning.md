# CIN Checker Build Brief

> Conversation link : REDACTED-private-chat-link
> Model : GPT-6.3 astra
> Created : Dec 29, 2026, 11:28 AM
> Updated : Dec 29, 2026, 5:54 PM
> Messages : 10

## You — Dec 29, 2026, 11:28 AM

## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?  &#x20;

i nedd to do it go through it and explain me the project

## ChatGPT — Dec 29, 2026, 11:28 AM

# FileSure Internship Task – CIN & LLPIN Checker

I have gone through the complete task. FileSure wants you to build a **professional web application that validates and decodes Indian company and LLP identification numbers**.

This assignment is not just about developing a working application. They also want to evaluate your problem-solving ability, UI/UX design, system architecture, understanding of the project and how effectively you use AI tools such as ChatGPT and Codex.

The application is relatively straightforward technically, but the quality of implementation will determine how well your submission stands out.

## 1. What is the project?

You need to build a web application where users can enter multiple CINs and LLPINs and instantly receive meaningful information about each identification number.

### Project overview

| Parameter | Description |
|---|---|
| Suggested project name | CIN Decode |
| Project type | Business verification utility |
| Domain | FinTech / RegTech |
| Target users | Chartered accountants, lawyers and business owners |
| Input | Single or multiple CINs and LLPINs |
| Output | Validation and decoded business information |
| Deployment | Vercel, Netlify or GitHub Pages |
| Database | Not required for the core functionality |

## 2. What problem does this project solve?

Every registered Indian company has a unique Corporate Identity Number (CIN), and registered Limited Liability Partnerships have an LLP Identification Number (LLPIN).

These identification numbers contain encoded information, but most people cannot understand them just by looking at them.

For example, when someone sees `L17110MH1973PLC019786`, they may not know what each character represents.

Your application converts these complex identification numbers into simple, readable business information.

**Problem statement:**

Professionals such as chartered accountants, lawyers and business owners often need to interpret and validate corporate identification numbers. Manually decoding these numbers is time-consuming and prone to errors. The proposed application simplifies this process by providing instant bulk validation, detailed error reporting and structured information through a responsive, user-friendly interface.

## 3. Understanding the CIN format

According to the Ministry of Corporate Affairs (MCA), a CIN is a 21-character alphanumeric identifier consisting of six components. <Cite refs={["turn734809search24","turn734809search26"]}/>

<card gap={3}>
  <caption>Corporate Identity Number — 21 characters</caption>
  <svg viewBox="0 0 350 132" width="100%">
    {#each [{x:5,w:25,v:"L",c:"#2563eb",n:"Listing",p:"1"},{x:34,w:76,v:"17110",c:"#0d9488",n:"Industry",p:"2–6"},{x:114,w:36,v:"MH",c:"#9333ea",n:"State",p:"7–8"},{x:154,w:62,v:"1973",c:"#d97706",n:"Year",p:"9–12"},{x:220,w:48,v:"PLC",c:"#db2777",n:"Type",p:"13–15"},{x:272,w:73,v:"019786",c:"#64748b",n:"ROC No.",p:"16–21"}] as s}
      <rect x={s.x} y="15" width={s.w} height="38" rx="5" fill={s.c} opacity=".13"/>
      <text x={s.x+s.w/2} y="39" fontSize="15" fontWeight="bold" fontFamily="monospace" fill={s.c} textAnchor="middle">{s.v}</text>
      <path d={`M ${s.x+s.w/2} 57 V 76`} stroke={s.c} strokeWidth="1.2"/>
      <text x={s.x+s.w/2} y="90" fontSize="8.5" fill="currentColor" textAnchor="middle">{s.n}</text>
      <text x={s.x+s.w/2} y="105" fontSize="9" fill="currentColor" opacity=".6" textAnchor="middle">{s.p}</text>
    {/each}
  </svg>
  <divider/>
  <grid columns={2} gap={3}>
    {#each [["Listing status","Listed"],["Industry code","17110"],["State","Maharashtra"],["Incorporation year","1973"],["Company type","Public Limited Company"],["Registration number","019786"]] as item}
      <grid-item>
        <caption>{item[0]}</caption>
        **{item[1]}**
      </grid-item>
    {/each}
  </grid>
</card>

### Listing status codes

| Code | Meaning |
|---|---|
| L | Listed company |
| U | Unlisted company |

### State codes

| Code | State |
|---|---|
| KA | Karnataka |
| MH | Maharashtra |
| DL | Delhi |
| TN | Tamil Nadu |
| KL | Kerala |
| AP | Andhra Pradesh |
| TG | Telangana |
| GJ | Gujarat |
| RJ | Rajasthan |
| WB | West Bengal |

Your application should support all applicable state and union territory codes, including historical codes found in older CINs.

### Company type codes

| Code | Company type |
|---|---|
| PLC | Public Limited Company |
| PTC | Private Limited Company |
| OPC | One Person Company |
| GOI | Central Government Company |
| SGC | State Government Company |
| NPL | Not-for-profit Company |
| FLC | Public Limited Foreign Company incorporated in India |
| FTC | Private Limited Foreign Company incorporated in India |
| ULL | Public Unlimited Liability Company |
| ULT | Private Unlimited Liability Company |
| GAP | Guarantee and Association — Public |
| GAT | Guarantee and Association — Private |

These codes are documented in government reference materials and other CIN format guides. <Cite refs={["turn734809search26","turn734809search0"]}/>

Research references for your project:

- [MCA official metadata documentation](https://www.mcacdm.nic.in/docs/metadata.pdf)
- [Government Annual Survey of Industries instruction manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf)

## 4. Understanding the LLPIN format

LLPIN stands for Limited Liability Partnership Identification Number.

Unlike a CIN, an LLPIN follows a much simpler format.

<card gap={3}>
  <svg viewBox="0 0 320 100" width="100%">
    <rect x="58" y="8" width="88" height="42" rx="6" fill="#2563eb" opacity=".12"/>
    <rect x="174" y="8" width="88" height="42" rx="6" fill="#0d9488" opacity=".12"/>
    <text x="102" y="36" textAnchor="middle" fontSize="23" fontWeight="bold" fill="#2563eb" fontFamily="monospace">AAA</text>
    <text x="160" y="36" textAnchor="middle" fontSize="23" fill="currentColor">-</text>
    <text x="218" y="36" textAnchor="middle" fontSize="23" fontWeight="bold" fill="#0d9488" fontFamily="monospace">1234</text>
    <path d="M102 54 V68 M218 54 V68" stroke="currentColor" opacity=".4"/>
    <text x="102" y="83" fontSize="12" textAnchor="middle" fill="currentColor">3 letters</text>
    <text x="218" y="83" fontSize="12" textAnchor="middle" fill="currentColor">4 digits</text>
  </svg>
  <divider/>
  <row justify="between"><text color="secondary">Entity type</text> **LLP**</row>
  <row justify="between"><text color="secondary">Format</text> **Valid**</row>
  <row justify="between"><text color="secondary">Listing status</text> Not applicable</row>
  <row justify="between"><text color="secondary">State</text> Not encoded</row>
  <row justify="between"><text color="secondary">Incorporation year</text> Not encoded</row>
</card>

**Important:** An LLPIN does not encode the state, incorporation year or listing status like a CIN does.

Your application should display "Not encoded" or "Not applicable" instead of generating incorrect information. This is one of the important technical decisions you can explain during your interview.

## 5. How should the application look and work?

I recommend building a clean, professional, single-page application rather than a complicated dashboard.

Below is a small interactive prototype of the core functionality so you can understand how the finished application should behave.

{@body const [raw,setRaw] = DIL.useState("L17110MH1973PLC019786\nU72900KA2020PTC123456\nAAA-1234\nX72900KA2020PTC123456")}
{@body const states = {AN:"Andaman and Nicobar Islands",AP:"Andhra Pradesh",AR:"Arunachal Pradesh",AS:"Assam",BR:"Bihar",CH:"Chandigarh",CT:"Chhattisgarh",DD:"Daman and Diu",DN:"Dadra and Nagar Haveli",DL:"Delhi",GA:"Goa",GJ:"Gujarat",HR:"Haryana",HP:"Himachal Pradesh",JK:"Jammu and Kashmir",JH:"Jharkhand",KA:"Karnataka",KL:"Kerala",LD:"Lakshadweep",MP:"Madhya Pradesh",MH:"Maharashtra",MN:"Manipur",ML:"Meghalaya",MZ:"Mizoram",NL:"Nagaland",OR:"Odisha",PY:"Puducherry",PB:"Punjab",RJ:"Rajasthan",SK:"Sikkim",TN:"Tamil Nadu",TG:"Telangana",TR:"Tripura",UP:"Uttar Pradesh",UR:"Uttarakhand",WB:"West Bengal"}}
{@body const types={PLC:"Public Limited Company",PTC:"Private Limited Company",OPC:"One Person Company",GOI:"Central Government Company",SGC:"State Government Company",NPL:"Not-for-profit Company",FLC:"Public Limited Foreign Company",FTC:"Private Limited Foreign Company",ULL:"Public Unlimited Liability",ULT:"Private Unlimited Liability",GAP:"Guarantee and Association — Public",GAT:"Guarantee and Association — Private"}}
{@body const parse=(v)=>{const s=v.trim().toUpperCase();let errors=[];if(s.includes("-")||s.length===8){if(!/^[A-Z]{3}-[0-9]{4}$/.test(s))errors.push("LLPIN must contain 3 letters, a hyphen and 4 digits.");return {s,errors,entity:"LLP",listing:"Not applicable",state:"Not encoded",year:"Not encoded",type:"Limited Liability Partnership"};}if(s.length!==21)errors.push("CIN must contain exactly 21 characters; found "+s.length+".");else{if(!/^[LU]/.test(s))errors.push("Position 1: listing status must be L or U.");if(!/^\d{5}$/.test(s.slice(1,6)))errors.push("Positions 2–6: industry code must contain five digits.");if(!states[s.slice(6,8)])errors.push("Positions 7–8: unrecognized state code "+s.slice(6,8)+".");if(!/^\d{4}$/.test(s.slice(8,12))||Number(s.slice(8,12))>2026||Number(s.slice(8,12))===0)errors.push("Positions 9–12: invalid incorporation year.");if(!types[s.slice(12,15)])errors.push("Positions 13–15: unrecognized company type.");if(!/^\d{6}$/.test(s.slice(15)))errors.push("Positions 16–21: registration number must contain six digits.");}return {s,errors,entity:"Company",listing:s[0]==="L"?"Listed":"Unlisted",state:states[s.slice(6,8)],year:s.slice(8,12),type:types[s.slice(12,15)]};}}
{@body const [results,setResults]=DIL.useState(()=>raw.split("\n").map(parse))}
{@body const valid=results.filter(r=>!r.errors.length).length}
<card gap={4}>
  <row align="center">
    <box background="#143c35" radius="md" size="40px" align="center" justify="center"><icon name="shield-check" color="#ffffff" size="xl"/></box>
    <box gap=0>
      <title size="lg">CIN Decode</title>
      <caption>Corporate identity checker</caption>
    </box>
    <spacer/>
    <caption>Free utility</caption>
  </row>
  <divider/>
  <title size="2xl">Decode corporate identities.</title>
  Validate and understand Indian CINs and LLPINs in seconds.
  <label>Enter CINs or LLPINs</label>
  <textarea value={raw} onChange={setRaw} rows={5} placeholder="Paste one CIN or LLPIN per line"/>
  <row justify="between" align="center">
    <caption>{raw.split("\n").filter(s=>s.trim()).length} identifiers entered</caption>
    <button size="sm" color="secondary" variant="ghost" onClick={()=>{setRaw("");setResults([])}}>Clear all</button>
  </row>
  <button block onClick={()=>setResults(raw.split("\n").filter(s=>s.trim()).slice(0,1000).map(parse))}><icon name="scan-search"/> Check identifiers</button>
  {#if results.length>0}
    <grid columns={3} gap={2}>
      <grid-item><box border radius="md" padding={3}><caption>Total checked</caption><title size="2xl" tabularNums>{results.length}</title></box></grid-item>
      <grid-item><box border radius="md" padding={3}><caption>Valid format</caption><title size="2xl" color="success" tabularNums>{valid}</title></box></grid-item>
      <grid-item><box border radius="md" padding={3}><caption>Invalid</caption><title size="2xl" color="danger" tabularNums>{results.length-valid}</title></box></grid-item>
    </grid>
    <title>Validation results</title>
    <box maxHeight="460px" scrollable gap={2}>
      {#each results as r,i}
        <box border radius="lg" padding={3} key={i}>
          <row align="center">
            <text weight="medium" size="sm">{r.s}</text>
            <spacer/>
            {#if r.errors.length}<badge color="danger">Invalid</badge>{:else}<badge color="success">Valid format</badge>{/if}
          </row>
          {#if r.errors.length}
            {#each r.errors as e}
              <text color="danger" size="sm"><icon name="alert-circle" size="xs" inline/> {e}</text>
            {/each}
          {:else}
            <grid columns={2} gap={2}>
              {#each [["Entity",r.entity],["Listing status",r.listing],["State",r.state],["Incorporation",r.year],["Type",r.type]] as f}
                <grid-item><caption>{f[0]}</caption><text size="sm">{f[1]}</text></grid-item>
              {/each}
            </grid>
          {/if}
        </box>
      {/each}
    </box>
  {:else}
    <box align="center" padding={5} gap={2}>
      <icon name="file-search" size="3xl" color="secondary"/>
      **Ready to check**
      <caption>Enter an identifier to see its decoded details.</caption>
    </box>
  {/if}
  <caption><icon name="info" inline size="xs"/> Format validation only. Registration and active status are not verified against MCA records. This illustrative prototype has a limited code mapping and processes up to 1,000 entries.</caption>
</card>

You can edit the numbers above and click **Check identifiers** to try the basic functionality. This is a demonstration, not the final deployed project.

## 6. Features you should implement

### Mandatory features

- Bulk CIN and LLPIN input.
- Automatic identification of CIN and LLPIN.
- Format validation.
- Detailed field-level error messages.
- Listing status detection.
- State identification.
- Incorporation year extraction.
- Company type identification.
- Responsive mobile and desktop interface.
- Empty input and large input handling.

### Additional features to make your project stand out

| Feature | Purpose |
|---|---|
| CSV export | Download results for professional use |
| Copy results | Easily share decoded information |
| Search and filter | Filter valid and invalid identifiers |
| Duplicate detection | Identify repeated entries |
| Load sample data | Help first-time visitors |
| Automatic normalization | Handle lowercase and surrounding spaces |
| Summary statistics | Show total, valid and invalid entries |
| CIN breakdown | Visually explain each component |
| Privacy-first processing | Keep user input inside the browser |
| MCA verification link | Help users independently verify registration |

I would prioritize accuracy, usability and error handling before adding extra features.

## 7. Recommended technology stack

Unlike your previous MERN-based application, this project does not require a database or backend for its core functionality.

<box border radius="lg" gap={0}>
  {#each [{name:"React.js",desc:"Frontend and interactive components",q:"React js logo"},{name:"TypeScript",desc:"Type-safe validation and business logic",q:"TypeScript programming language logo"},{name:"Tailwind CSS",desc:"Responsive and professional styling",q:"Tailwind CSS logo"},{name:"Vite",desc:"Development and production build",q:"Vite javascript build tool logo"},{name:"Vitest",desc:"Automated validation testing",q:"Vitest testing framework logo"},{name:"GitHub",desc:"Public source code repository",q:"GitHub"},{name:"Vercel",desc:"Free public deployment",q:"Vercel"}] as t,i}
    <row padding={3} align="center">
      <icon name={["code-xml","file-code","palette","zap","test-tube","github","globe"][i]} size="xl"/>
      <box gap=0>
        **{t.name}**
        <caption>{t.desc}</caption>
      </box>
    </row>
    {#if i!==6}<divider/>{/if}
  {/each}
</box>

### Why not use MongoDB and Express.js?

The application extracts information directly from the identification number using predefined rules.

There is no requirement for user accounts, permanent data storage or server-side processing.

A frontend-only architecture provides faster results, lower hosting costs, better privacy and simpler maintenance. Adding an unnecessary backend would increase complexity without solving a real problem.

## 8. System architecture

<card>
  <svg viewBox="0 0 340 430" width="100%">
    {#each [{y:5,t:"User interface",s:"React + TypeScript"},{y:79,t:"Input processing",s:"Split lines, trim, normalize"},{y:153,t:"Identifier detection",s:"CIN or LLPIN"}] as n}
      <rect x="70" y={n.y} width="200" height="52" rx="8" fill="#64748b" fillOpacity=".09" stroke="#64748b" strokeOpacity=".6"/>
      <text x="170" y={n.y+20} fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">{n.t}</text>
      <text x="170" y={n.y+37} fontSize="10" textAnchor="middle" fill="currentColor" opacity=".7">{n.s}</text>
    {/each}
    <g stroke="currentColor" opacity=".5" fill="none" strokeWidth="1.4">
      <path d="M170 57 V77 M166 72 L170 77 L174 72 M170 131 V151 M166 146 L170 151 L174 146"/>
      <path d="M170 205 V219 H83 V235 M79 230 L83 235 L87 230 M170 219 H257 V235 M253 230 L257 235 L261 230"/>
      <path d="M83 293 V309 H170 V327 M257 293 V309 H170 M166 322 L170 327 L174 322 M170 379 V395"/>
    </g>
    <rect x="5" y="237" width="156" height="56" rx="8" fill="#2563eb" fillOpacity=".1" stroke="#2563eb" strokeOpacity=".6"/>
    <text x="83" y="257" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">CIN validator</text>
    <text x="83" y="274" fontSize="10" textAnchor="middle" fill="currentColor">Rules + code mappings</text>
    <rect x="179" y="237" width="156" height="56" rx="8" fill="#0d9488" fillOpacity=".1" stroke="#0d9488" strokeOpacity=".6"/>
    <text x="257" y="257" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">LLPIN validator</text>
    <text x="257" y="274" fontSize="10" textAnchor="middle" fill="currentColor">Pattern validation</text>
    <rect x="70" y="329" width="200" height="50" rx="8" fill="#64748b" fillOpacity=".09" stroke="#64748b" strokeOpacity=".6"/>
    <text x="170" y="350" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">Result processing</text>
    <text x="170" y="366" fontSize="10" textAnchor="middle" fill="currentColor">Decoded fields and errors</text>
    <rect x="70" y="396" width="200" height="30" rx="8" fill="#0d9488" fillOpacity=".12" stroke="#0d9488" strokeOpacity=".6"/>
    <text x="170" y="415" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">Results, filters and export</text>
  </svg>
  <caption>All validation takes place locally inside the user's browser.</caption>
</card>

The architecture should separate the user interface from the validation logic. This makes it easier to test, maintain and modify the application during your live interview.

### Recommended folder structure

```text
cin-decode/
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── InputPanel.tsx
│   │   ├── ResultsTable.tsx
│   │   ├── SummaryCards.tsx
│   │   └── CINBreakdown.tsx
│   ├── validators/
│   │   ├── cinValidator.ts
│   │   └── llpinValidator.ts
│   ├── data/
│   │   ├── stateCodes.ts
│   │   └── companyTypes.ts
│   ├── utils/
│   │   ├── normalizeInput.ts
│   │   └── exportCSV.ts
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── cinValidator.test.ts
│   └── llpinValidator.test.ts
├── ai-chats/
├── public/
├── README.md
├── package.json
└── vite.config.ts
```

## 9. Validation and error handling

This is one of the most important parts of the assignment because FileSure will use automated tests with tricky identification numbers.

A basic CIN structural regular expression is:

```regex
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$
```

A basic LLPIN regular expression is:

```regex
^[A-Z]{3}-[0-9]{4}$
```

However, regular expressions alone are not sufficient. You also need to validate individual fields.

### Test cases

| Input | Expected result |
|---|---|
| `L17110MH1973PLC019786` | Valid format |
| `U72900KA2020PTC123456` | Valid format |
| `AAA-1234` | Valid LLPIN format |
| `aaa-1234` | Normalize and validate |
| `X72900KA2020PTC123456` | Invalid listing status |
| `U72900XX2020PTC123456` | Unrecognized state code |
| `U72900KA2099PTC123456` | Future incorporation year |
| `U72900KA2020XYZ123456` | Unrecognized company type |
| `AAA-123` | Incorrect LLPIN length |
| `123-ABCD` | Incorrect LLPIN structure |
| `ABC123` | Invalid identifier format |
| Empty input | Helpful empty state |
| Repeated CIN | Duplicate indication |
| 10,000 entries | Controlled bulk processing or clear input limit |

You should also test historical state codes, older incorporation years, special characters, internal spaces, leading zeros and multiple errors in the same CIN.

### An important distinction

A number can follow the correct CIN format without belonging to an actual registered company.

Your application should clearly distinguish between:

- **Format validation:** Checking whether the identifier follows the expected rules.
- **Registration verification:** Checking whether the entity actually exists in official MCA records.

The assignment can be completed using format validation and decoding. Do not claim actual registration verification unless you implement an authoritative data source.

## 10. How FileSure will evaluate your project

<card gap={3}>
  <title>Assessment breakdown</title>
  <row align="center">
    <title size="2xl">100</title>
    <caption>Total points</caption>
  </row>
  <box direction="row" height="16px" radius="full" clip gap={0}>
    {#each [{v:35,c:"#2563eb"},{v:20,c:"#0d9488"},{v:20,c:"#7c3aed"},{v:15,c:"#d97706"},{v:10,c:"#64748b"}] as p}
      <box background={p.c} width={`${p.v}%`}/>
    {/each}
  </box>
  {#each [{n:"AI steering",v:35,c:"#2563eb"},{n:"System architecture",v:20,c:"#0d9488"},{n:"Functionality",v:20,c:"#7c3aed"},{n:"Presentation",v:15,c:"#d97706"},{n:"Design",v:10,c:"#64748b"}] as p}
    <row align="center">
      <box size="10px" radius="sm" background={p.c}/>
      <text>{p.n}</text>
      <spacer/>
      **{p.v} points**
    </row>
  {/each}
</card>

### AI steering — 35 marks

This is the highest-weighted category.

They are not expecting you to develop everything manually. They want to see how effectively you guide AI.

For example, rather than simply asking AI to build the entire application, you should guide it through stages: research the format, design the architecture, implement validation, test edge cases, identify mistakes, improve the design and review the final implementation.

If AI makes a mistake, investigate it and correct it. Preserve the genuine conversation so the evaluators can see your decision-making process.

### System architecture — 20 marks

They will look at modular code, separation of concerns, maintainability, technology choices and whether you avoided unnecessary complexity.

### Functionality — 20 marks

They will test valid and invalid CINs, LLPINs, unexpected input, bulk processing and the accuracy of error messages.

### Presentation — 15 marks

Your ability to demonstrate the application, explain your decisions and show your understanding.

### Design — 10 marks

Professional typography, consistent colours, spacing, accessibility, responsiveness and ease of use.

## 11. UI/UX design direction

I recommend a modern corporate SaaS design inspired by professional compliance and financial platforms.

<grid columns={2} gap={3}>
  <grid-item>
    <AsyncImage query="minimal professional fintech compliance SaaS web dashboard white navy teal clean interface design" aspectRatio="4:3"/>
    **Professional SaaS design**
    <caption>Clean layout and structured information.</caption>
  </grid-item>
  <grid-item>
    <AsyncImage query="minimal mobile responsive fintech dashboard white teal data validation interface UI design" aspectRatio="4:3"/>
    **Mobile-first experience**
    <caption>Readable result cards and accessible controls.</caption>
  </grid-item>
</grid>

<card gap={2}>
  **Suggested colour palette**
  <grid columns={5} gap={2}>
    {#each [{c:"#142D3B",n:"Primary"},{c:"#0D9488",n:"Accent"},{c:"#F8FAFC",n:"Surface"},{c:"#16A34A",n:"Success"},{c:"#DC2626",n:"Error"}] as p}
      <grid-item>
        <box background={p.c} height="48px" radius="md" border/>
        <caption>{p.n}</caption>
        <text size="xs">{p.c}</text>
      </grid-item>
    {/each}
  </grid>
</card>

Use Inter or a similar clean sans-serif font, monospace typography for identification numbers, subtle borders, generous whitespace and meaningful status indicators.

Avoid excessive animations, unnecessary gradients, complicated navigation and decorative elements that distract from the checker.

## 12. Project development roadmap

{@body const steps=[["Research","Study MCA documentation, CIN codes and LLPIN structure."],["Requirements","Define validation rules, features and limitations."],["Architecture","Set up React, TypeScript, Vite and modular folders."],["Validation engine","Implement CIN and LLPIN decoding and error handling."],["Testing","Test valid, invalid, historical and bulk inputs."],["UI development","Build the responsive professional interface."],["Enhancements","Add filtering, CSV export and duplicate detection."],["Quality review","Check accessibility, performance and mobile layouts."],["Deployment","Push code to GitHub and deploy on Vercel."],["Submission","Export AI chats and record the demonstration video."]]}
{@body const [done,setDone]=DIL.useState(steps.map(()=>false))}
<card gap={3}>
  <row align="center">
    <title>Development checklist</title>
    <spacer/>
    <caption>{done.filter(Boolean).length} of {steps.length} completed</caption>
  </row>
  <box height="6px" radius="full" background="surface-tertiary" clip>
    <box background="#0d9488" height="6px" width={`${done.filter(Boolean).length/steps.length*100}%`} radius="full"/>
  </box>
  {#each steps as step,i}
    <checkbox checked={done[i]} onChange={v=>setDone(old=>old.map((x,j)=>i===j?v:x))}>
      **{step[0]}**
      <caption>{step[1]}</caption>
    </checkbox>
  {/each}
</card>

## 13. What you need to submit

| Deliverable | Requirement |
|---|---|
| Live application | Public Vercel, Netlify or GitHub Pages link |
| GitHub repository | Public repository containing complete source code |
| AI chat links | Share links to all relevant conversations |
| AI chat files | Original, unedited Markdown exports inside `ai-chats/` |
| Demo video | Approximately 5 minutes, maximum 10 minutes, with screen and camera |

**Start saving your AI conversations from now itself, including this conversation.** AI chats and the demonstration video are mandatory.

You can use ChatGPT for research and planning, and Codex for implementation. Export the actual conversations rather than asking AI to reconstruct them.

## 14. Video demonstration

Since FileSure explicitly prohibits reading from an AI-generated script, prepare only a few talking points.

| Duration | Topic |
|---|---|
| 0:00–0:30 | Introduce the project and problem |
| 0:30–1:45 | Demonstrate valid, invalid and bulk inputs |
| 1:45–2:30 | Explain the architecture and data flow |
| 2:30–3:15 | Explain your technology and design decisions |
| 3:15–4:30 | Show genuine AI mistakes and how you corrected them |
| 4:30–5:00 | Demonstrate mobile layout and summarize |

Make sure you understand the validation engine well enough to modify it during the next interview round.

## 15. Suggested project names

| Name | Meaning |
|---|---|
| **CIN Decode** | Direct and easy to understand |
| CorpLens | Insights into corporate identities |
| CINScope | Examine corporate identification numbers |
| EntityLens | Understand registered business entities |
| CorpCheck | Corporate identifier validation |
| RegDecode | Decode registration identifiers |
| EntityCheck | Business entity format validation |

My recommendation is **CIN Decode** because it is simple, professional and immediately communicates the application's purpose.

---

## Final project recommendation

| Parameter | Selection |
|---|---|
| Project name | CIN Decode |
| Tagline | Decode corporate identities in seconds. |
| Frontend | React + TypeScript |
| Styling | Tailwind CSS |
| Build tool | Vite |
| Testing | Vitest |
| Backend | Not required |
| Database | Not required |
| Hosting | Vercel |
| Development tool | Codex |
| Version control | GitHub |
| Architecture | Modular, client-side processing |

The main objective is to build a **production-quality corporate identification checker**, not just a regular expression validator.

Considering that AI steering alone carries 35% of the marks, I recommend developing this project through multiple well-defined prompts rather than generating the entire application with one prompt. That will help you demonstrate your understanding, testing process, technical decisions and ability to guide AI effectively.

## You — Dec 29, 2026, 11:40 AM

now do a deep research

## ChatGPT — Dec 29, 2026, 11:40 AM

I’ll check the CIN and LLPIN rules against government sources and real filings, then turn the findings into validation rules and test cases for your project.

## ChatGPT — Dec 29, 2026, 11:41 AM

I found a real issue in the earlier prototype. It would reject a Ladakh government company’s `LH` code, and it recognizes only one of two Uttarakhand codes found in Gazette records. I’ll include both cases in the test plan.

## ChatGPT — Dec 29, 2026, 11:41 AM

# FileSure CIN & LLPIN Checker — Deep Research Report

I researched the official government documentation, Ministry of Corporate Affairs (MCA) resources, Gazette of India notifications, actual company identification numbers, FileSure's own documentation and potential technical challenges.

The most important finding is that **this project is more complex than a simple 21-character regular expression validator.** Several genuine Indian company identification numbers contain historical and alternative codes that a basic implementation would incorrectly reject.

Handling these cases correctly can differentiate your submission from other candidates.

---

# 1. Understanding FileSure and its expectations

FileSure operates in the Indian corporate information and compliance domain. Its documentation covers company identification, LLP identification and accessing registration information through MCA records. ([filesure.in](https://www.filesure.in/docs/help-documentation/what-is-llpin?utm_source=chatgpt.com), [filesure.in](https://www.filesure.in/docs/help-documentation/what-is-cin?utm_source=chatgpt.com))

The assignment asks you to develop a utility suitable for their professional audience.

### Target users

| User | Practical use case |
|---|---|
| Chartered accountant | Validate multiple client identification numbers |
| Corporate lawyer | Interpret company registration identifiers |
| Company secretary | Check identifiers before preparing documents |
| Business owner | Understand a company's identification number |
| Compliance analyst | Identify incorrect entries in bulk datasets |
| Financial analyst | Categorize companies by state, year and type |

### What the application should achieve

A chartered accountant should be able to paste 500 identification numbers copied from Excel, identify incorrect entries, understand the errors and download the results within seconds.

That is the level of usability I recommend targeting.

---

# 2. Official research sources

These are the primary and supporting references I recommend documenting in your GitHub README.

| Source | Information obtained |
|---|---|
| [Government ASI Instruction Manual](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf) | CIN structure, listing status and ownership codes |
| [MCA Metadata Documentation](https://www.mcacdm.nic.in/docs/metadata.pdf) | Company data definitions and classification |
| [Ministry of Corporate Affairs](https://www.mca.gov.in/) | Company and LLP master data verification |
| [Gazette of India – September 2025](https://egazette.gov.in/WriteReadData/2025/266466.pdf) | Real CIN examples and alternative state codes |
| [FileSure LLPIN Documentation](https://www.filesure.in/docs/help-documentation/what-is-llpin) | LLPIN purpose and identification |
| [Reliance Industries](https://www.ril.com/) | Real listed company CIN |
| [BSE India](https://www.bseindia.com/) | Historical company identification numbers and filings |

The government ASI manual specifically explains the six components of a CIN and several ownership classifications. The Gazette records provide additional evidence of codes used in practice. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24), [mcacdm.nic.in](https://www.mcacdm.nic.in/docs/metadata.pdf?utm_source=chatgpt.com#page=1), [egazette.gov.in](https://egazette.gov.in/WriteReadData/2025/266466.pdf?utm_source=chatgpt.com#page=133))

---

# 3. Detailed research on CIN

## 3.1 What is CIN?

CIN stands for **Corporate Identity Number** or Corporate Identification Number.

It is a unique 21-character alphanumeric identifier assigned to companies registered in India.

It contains information about the company's listing status, economic activity, registration jurisdiction, incorporation year, ownership classification and registration number.

Consider the actual CIN of Reliance Industries Limited. ([ril.com](https://www.ril.com/investors/shareholders-information/investor-contacts?utm_source=chatgpt.com))

## `L17110MH1973PLC019786`

| L | 17110 | MH | 1973 | PLC | 019786 |
|---|---|---|---|---|---|
| Listing | Industry | State | Year | Type | Registration |
| Listed | Activity code | Maharashtra | 1973 | Public limited | 019786 |

### Character-level breakdown

| Position | Length | Component | Expected format |
|---|---:|---|---|
| 1 | 1 | Listing status | L or U |
| 2–6 | 5 | Industry code | Numeric |
| 7–8 | 2 | State or jurisdiction code | Alphabetic |
| 9–12 | 4 | Incorporation year | Numeric |
| 13–15 | 3 | Company type | Alphabetic |
| 16–21 | 6 | Registration number | Numeric |
| **Total** | **21** | | |

This structure is documented in the government Annual Survey of Industries instruction manual. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24))

---

## 3.2 Listing status

The first character represents listing status as encoded in the CIN.

| Character | Meaning |
|---|---|
| `L` | Listed |
| `U` | Unlisted |

### Important technical consideration

A public limited company can be unlisted.

For example:

```text
U12345KA2020PLC123456
```

The decoded result should be:

| Field | Result |
|---|---|
| Entity | Company |
| Listing status | Unlisted |
| Company type | Public limited company |
| State | Karnataka |
| Year | 2020 |

This is a synthetic example for testing.

Do not automatically classify every public limited company as listed. Listing status and company type are separate components.

Also, display the listing status encoded in the submitted CIN without claiming that it reflects the company's current exchange status.

---

## 3.3 Industry code

Characters 2–6 represent the economic activity or industry classification code.

Examples of the five-digit format include:

| Code | Structural interpretation |
|---|---|
| `17110` | Five-digit activity code |
| `72900` | Five-digit activity code |
| `62099` | Five-digit activity code |
| `01100` | Activity code with a leading zero |
| `99999` | Code found in historical company CINs |

### Research finding

An actual historical company, The Bombay Burmah Trading Corporation Limited, has the following CIN in BSE filings:

```text
L99999MH1863PLC000002
```

This contains both `99999` as the industry code and `1863` as the incorporation year. ([bseindia.com](https://www.bseindia.com/xml-data/corpfiling/AttachHis/0e39ee20-2bd1-45d5-bf6a-f47b83a46193.pdf?utm_source=chatgpt.com#page=1))

A validator that rejects `99999` or accepts only companies incorporated after 1900 would incorrectly reject this company.

### Recommended implementation

- Accept exactly five numeric characters.
- Preserve leading zeros.
- Display the original industry code.
- Avoid rejecting codes solely because they are missing from a modern industry classification table.
- Add industry descriptions only when the correct classification edition is established.

The assignment does not require industry descriptions. Displaying the raw industry code is a useful additional feature.

---

# 4. State and jurisdiction codes — Important research discovery

This is one of the most important parts of the project.

Many basic CIN checker implementations use a simple list of Indian state abbreviations. However, real CINs contain historical abbreviations, alternative codes and registration-office-related codes.

## 4.1 Recommended initial state mapping

The following is a working implementation reference. It includes common and historically observed codes. It should be maintained as a versioned lookup table and expanded as additional authoritative records are identified.

| State / Union Territory | Codes to support |
|---|---|
| Andaman and Nicobar Islands | AN |
| Andhra Pradesh | AP |
| Arunachal Pradesh | AR |
| Assam | AS |
| Bihar | BR |
| Chandigarh | CH |
| Chhattisgarh | CT, CG |
| Dadra and Nagar Haveli and Daman and Diu | DN, DD |
| Delhi | DL |
| Goa | GA |
| Gujarat | GJ |
| Haryana | HR |
| Himachal Pradesh | HP |
| Jammu and Kashmir | JK |
| Jharkhand | JH |
| Karnataka | KA |
| Kerala | KL |
| Ladakh | LH |
| Lakshadweep | LD |
| Madhya Pradesh | MP |
| Maharashtra | MH, PN |
| Manipur | MN |
| Meghalaya | ML |
| Mizoram | MZ |
| Nagaland | NL |
| Odisha | OR, OD |
| Puducherry | PY |
| Punjab | PB |
| Rajasthan | RJ |
| Sikkim | SK |
| Tamil Nadu | TN, TZ |
| Telangana | TG, TS |
| Tripura | TR |
| Uttar Pradesh | UP |
| Uttarakhand | UR, UT |
| West Bengal | WB |

I found direct evidence for several easily missed alternatives. I did not find one authoritative, exhaustive, current MCA codebook covering every historical variation, so the full table should be treated as a working reference.

## 4.2 Real examples discovered during research

| Actual CIN | Code | Interpretation |
|---|---|---|
| `U74999LH2021GOI011282` | LH | Ladakh |
| `U63030UR2022PTC015051` | UR | Uttarakhand |
| `U46302UT2023PTC015925` | UT | Uttarakhand |
| `U72200PN2021PTC198707` | PN | Maharashtra, Pune |
| `U51909TZ2021PTC036425` | TZ | Tamil Nadu, Coimbatore |
| `U46497TS2024PTC186942` | TS | Telangana |
| `U70100TG2022PTC163897` | TG | Telangana |
| `U62099OD2023OPC044366` | OD | Odisha |
| `U92490OR2022PTC039759` | OR | Odisha |

These identifiers appear in government documents, Gazette notifications and supporting company records. Some appear in company removal proceedings, which also demonstrates why a correctly formatted CIN cannot establish that a company is currently active. ([cdnbbsr.s3waas.gov.in](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/10/202610291816992114.pdf?utm_source=chatgpt.com#page=1), [egazette.gov.in](https://egazette.gov.in/WriteReadData/2025/266466.pdf?utm_source=chatgpt.com#page=133), [egazette.gov.in](https://egazette.gov.in/WriteReadData/2025/266466.pdf?utm_source=chatgpt.com#page=133), [thecompanycheck.com](https://www.thecompanycheck.com/company/yahfresh-international-private-limited/U51909TZ2021PTC036425?utm_source=chatgpt.com), [thecompanycheck.com](https://www.thecompanycheck.com/company/rns-lifesciences-private-limited/U46497TS2024PTC186942?utm_source=chatgpt.com), [bseindia.com](https://www.bseindia.com/xml-data/corpfiling/AttachHis/4637dfa0-64a3-4789-983e-2e52c89477c7.pdf?utm_source=chatgpt.com#page=7))

### Why this matters for your interview

My earlier prototype omitted `LH`, `PN`, `TZ`, `UT`, `TS` and `OD`.

That would have caused several genuine identifiers to be rejected.

**This is already a real AI mistake discovered through research.** You can preserve this conversation and later demonstrate how the additional research influenced the implementation and regression tests.

Another interesting discovery is that companies incorporated before Telangana was established can still have `TG` in their CIN. MCA published records of companies whose state codes changed from Andhra Pradesh to Telangana. ([mca.gov.in](https://www.mca.gov.in/Ministry/pdf/AP_to_TG.pdf?utm_source=chatgpt.com#page=1))

Therefore, avoid rules such as rejecting every Telangana CIN with an incorporation year before 2014.

---

# 5. Year of incorporation

Characters 9–12 represent the incorporation year.

Example:

```text
L17110MH1973PLC019786
        1973
```

### Recommended validation rules

| Year | Expected handling |
|---|---|
| 1863 | Accept |
| 1947 | Accept |
| 1999 | Accept |
| 2020 | Accept |
| 2026 | Accept |
| 2099 | Reject as a future year |
| 0000 | Reject |
| 20A4 | Reject non-numeric year |
| 1234 | Flag as historically implausible for review |

### Important implementation decision

Do not hardcode the current year.

```typescript
const currentYear = new Date().getFullYear();
```

A hardcoded current year will make the application outdated.

Avoid imposing an arbitrary lower boundary like 1900. Historical company filings demonstrate that genuine Indian companies can have significantly earlier incorporation years. ([bseindia.com](https://www.bseindia.com/xml-data/corpfiling/AttachHis/a6893625-2765-4a81-8919-2616d8783c71.pdf?utm_source=chatgpt.com#page=1))

---

# 6. Company type classification

Characters 13–15 represent the company ownership or classification code.

The government ASI instruction manual documents the following ownership codes. ([des.delhi.gov.in](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24))

| Code | Meaning |
|---|---|
| PLC | Public limited Indian non-government company |
| PTC | Private limited Indian non-government company |
| GOI | Union government company |
| SGC | State government company |
| FLC | Public limited foreign company incorporated in India |
| FTC | Private limited foreign company incorporated in India |
| ULL | Public unlimited liability company |
| ULT | Private unlimited liability company |
| GAP | Guarantee and association — public |
| GAT | Guarantee and association — private |
| NPL | Non-profit company, historically Section 25 |

### Additional company codes

| Code | Interpretation | Research status |
|---|---|---|
| OPC | One Person Company | Confirmed in government records |
| PLN | Observed in a Nidhi company CIN | Meaning requires further authoritative confirmation |

Government audit records include actual OPC identification numbers, including `U74999KA2016OPC096171`. The Gazette also contains `U65990RJ2020PLN069274`, belonging to Divyoday Future Nidhi Limited. ([cag.gov.in](https://www.cag.gov.in/uploads/download_audit_report/2021/13_Annexures-061c1b9cd751e70.53281461.pdf?utm_source=chatgpt.com#page=50), [egazette.gov.in](https://egazette.gov.in/WriteReadData/2025/266466.pdf?utm_source=chatgpt.com#page=133))

### Recommended handling of unknown company codes

Suppose the user enters:

```text
U72900KA2020XYZ123456
```

Instead of pretending to know what `XYZ` represents, display:

> **Unrecognized company type**  
> Characters 13–15 contain “XYZ”, which is absent from the supported company type reference list.

For a real observed code such as `PLN`, preserve the code and display a review warning until its precise definition has been verified.

This prevents incomplete reference data from being presented as definitive proof that a company number is fake.

---

# 7. Registration number

The final six characters contain the registration number.

Example:

```text
019786
```

### Validation

| Input | Result |
|---|---|
| `019786` | Valid structure |
| `000002` | Valid structure |
| `123456` | Valid structure |
| `12345` | Incorrect length |
| `12345A` | Invalid character |
| `000000` | Structurally numeric, assignment unverified |

Always store registration numbers as strings.

If you convert `000002` into a JavaScript number, it becomes `2`, which loses essential formatting.

---

# 8. Detailed research on LLPIN

LLPIN stands for **Limited Liability Partnership Identification Number**.

FileSure's documentation explains that LLPINs are assigned in a running series and can be used to retrieve LLP details through MCA master data. ([filesure.in](https://www.filesure.in/docs/help-documentation/what-is-llpin?utm_source=chatgpt.com))

## 8.1 LLPIN structure

Example:

# `AAA-1234`

| AAA | - | 1234 |
|---|---|---|
| Three letters | Hyphen | Four digits |
| Alphabetic series | Separator | Numeric series |

MCA-related records contain identifiers such as `AAA-0001` and `AAA-0002`. ([mca.gov.in](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf?utm_source=chatgpt.com#page=1))

### Regular expression

```regex
^[A-Z]{3}-[0-9]{4}$
```

## 8.2 What can be extracted from an LLPIN?

| Information | Available from LLPIN alone? |
|---|---|
| Valid format | Yes |
| Entity type | Yes |
| Alphabetic series | Yes |
| Numeric series | Yes |
| State | No |
| Year of incorporation | No |
| Listing status | Not applicable |
| LLP name | No |
| Registered address | No |
| Active status | No |

### Expected application output

For `AAA-1234`:

| Field | Result |
|---|---|
| Format status | Valid |
| Entity | LLP |
| Listing status | Not applicable |
| State | Not encoded |
| Incorporation year | Not encoded |
| Entity type | Limited Liability Partnership |

The distinction between **Not applicable** and **Not encoded** improves the accuracy of the application.

---

# 9. Format validation versus actual company verification

This is probably the most important product decision.

There are three different levels of verification.

| Level | Function | Requires external data? |
|---|---|---|
| Structural validation | Checks length and character patterns | No |
| Reference validation | Checks supported state and company codes | Local reference data |
| Registration verification | Confirms existence, legal name and current status | Yes |

For example:

```text
U72900KA2020PTC123456
```

This number may follow every expected format rule. That alone does not establish that it was issued by MCA.

MCA provides master data services for looking up companies and LLPs. ([mca.gov.in](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html?utm_source=chatgpt.com), [mca.gov.in](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf?utm_source=chatgpt.com#page=25))

### Recommended product disclaimer

> This tool checks the format of CINs and LLPINs and decodes the information they contain. Registration and current company status should be verified through MCA records.

### Recommended result statuses

| Status | Meaning |
|---|---|
| 🟢 Valid format | All supported validation rules passed |
| 🔴 Invalid | A definite structural or field error exists |
| 🟠 Needs review | An unfamiliar or uncertain reference code was detected |
| 🔵 Duplicate | Identifier appeared earlier in the input |

Duplicate should be an additional indicator, because a repeated CIN can still be valid.

---

# 10. Validation engine design

I recommend building a deterministic, rule-based validation engine.

You do not need machine learning, generative AI or an external AI API to decode these identifiers.

## Processing workflow

```mermaid
flowchart TD
    A[Paste identifiers] --> B[Split into lines]
    B --> C[Normalize input]
    C --> D[Detect identifier type]
    D --> E[CIN candidate]
    D --> F[LLPIN candidate]
    D --> G[Unknown format]
    E --> H[Validate six components]
    F --> I[Validate LLPIN pattern]
    H --> J[Check reference codes]
    J --> K[Build result]
    I --> K
    G --> K
    K --> L[Detect duplicates]
    L --> M[Display results]
    M --> N[Filter and export]
```

## 10.1 CIN structural regex

```regex
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$
```

## 10.2 LLPIN structural regex

```regex
^[A-Z]{3}-[0-9]{4}$
```

## 10.3 Why regex alone is insufficient

Consider:

```text
U72900XX2099XYZ123456
```

This passes the CIN structural regex.

However, it contains three issues.

| Component | Problem |
|---|---|
| XX | Unrecognized state code |
| 2099 | Future incorporation year |
| XYZ | Unrecognized company type |

Your application should identify all three issues simultaneously.

Avoid returning a generic message such as:

> Invalid CIN.

A better error message is:

> **3 issues found**
>
> - Positions 7–8 contain an unrecognized state code “XX”.
> - Positions 9–12 contain the future year 2099.
> - Positions 13–15 contain an unrecognized company type “XYZ”.

This directly satisfies FileSure's requirement to explain exactly what is wrong.

---

# 11. Comprehensive edge-case research

The following test cases should become part of your automated testing suite.

## 11.1 Valid and historical identifiers

| Test input | Expected result |
|---|---|
| `L17110MH1973PLC019786` | Listed, Maharashtra, 1973, PLC |
| `L99999MH1863PLC000002` | Listed, Maharashtra, 1863 |
| `U74999LH2021GOI011282` | Ladakh, government company |
| `U74999KA2016OPC096171` | Karnataka, OPC |
| `U72200PN2021PTC198707` | Maharashtra, PTC |
| `U51909TZ2021PTC036425` | Tamil Nadu, PTC |
| `U46302UT2023PTC015925` | Uttarakhand |
| `U46497TS2024PTC186942` | Telangana |
| `U62099OD2023OPC044366` | Odisha, OPC |
| `AAA-0001` | Valid LLPIN structure |
| `AAA-1234` | Valid LLPIN structure |

## 11.2 Invalid identifiers

| Test input | Expected error |
|---|---|
| `X17110MH1973PLC019786` | Invalid listing character |
| `L17A10MH1973PLC019786` | Non-numeric industry code |
| `L17110M11973PLC019786` | Invalid state characters |
| `L17110MH19A3PLC019786` | Non-numeric year |
| `L17110MH2099PLC019786` | Future incorporation year |
| `L17110MH1973P1C019786` | Invalid company type characters |
| `L17110MH1973PLC01978A` | Non-numeric registration number |
| `L17110MH1973PLC01978` | 20 characters instead of 21 |
| `AAA1234` | Missing hyphen |
| `AAA-123` | Missing digit |
| `AAAA-1234` | Extra alphabetic character |
| `12A-1234` | Invalid alphabetic prefix |
| `ABC@1234` | Incorrect separator |
| `12345678` | Unsupported identifier structure |

## 11.3 User input normalization

| User input | Recommended behaviour |
|---|---|
| `aaa-1234` | Convert to uppercase |
| `  AAA-1234  ` | Trim surrounding spaces |
| `l17110mh1973plc019786` | Convert to uppercase |
| Multiple blank lines | Ignore while preserving original line references |
| Repeated identifiers | Mark duplicates |
| `AAA - 1234` | Explain unexpected internal spaces |
| `AAA–1234` | Explain incorrect dash or offer an explicit correction |
| Empty input | Display helpful empty state |
| Emoji or Unicode lookalikes | Reject unsupported characters |
| An extremely long line | Report excessive length safely |
| 10,000 identifiers | Process without freezing or silently dropping rows |

Do not silently remove arbitrary characters, because this can transform an incorrect identifier into a different valid-looking identifier.

---

# 12. Recommended system architecture

Considering the assessment criteria, I recommend the following stack.

| Technology | Purpose |
|---|---|
| React.js | User interface |
| TypeScript | Type-safe validation engine |
| Vite | Development and production build |
| Tailwind CSS | Responsive styling |
| Lucide React | Consistent icons |
| Vitest | Unit testing |
| React Testing Library | Component testing |
| Playwright | End-to-end and mobile testing |
| GitHub Actions | Automated build and test checks |
| Vercel | Public deployment |

## Architecture diagram

```mermaid
flowchart TD
    A[React application] --> B[Input panel]
    B --> C[Batch processor]
    C --> D[Normalization]
    D --> E[Identifier detection]
    E --> F[CIN validator]
    E --> G[LLPIN validator]
    F --> H[State code lookup]
    F --> I[Company type lookup]
    H --> J[Result model]
    I --> J
    G --> J
    J --> K[Results and summary]
    K --> L[Search and filters]
    K --> M[CSV export]
    K --> N[Identifier breakdown]
```

### Why frontend-only architecture?

- Instant validation without network requests.
- No database maintenance.
- No API usage costs.
- No requirement to transmit pasted identifiers.
- Can work offline after the application loads, if all assets are locally available.
- Easier deployment.
- Easier to test during a live interview.

### Why TypeScript?

TypeScript lets us explicitly define what a valid result, invalid result and LLP result should contain.

For example:

```typescript
type ValidationStatus =
  | "valid"
  | "invalid"
  | "review";

type EntityType =
  | "company"
  | "llp"
  | "unknown";

interface ValidationIssue {
  field: string;
  message: string;
  severity: "error" | "warning";
  startPosition?: number;
  endPosition?: number;
}

interface ValidationResult {
  lineNumber: number;
  originalInput: string;
  normalizedInput: string;
  entityType: EntityType;
  status: ValidationStatus;
  listingStatus: string | null;
  state: string | null;
  incorporationYear: number | null;
  companyType: string | null;
  industryCode: string | null;
  registrationNumber: string | null;
  issues: ValidationIssue[];
  isDuplicate: boolean;
}
```

This model allows the same validation results to be used for tables, mobile cards, filters and CSV downloads.

---

# 13. Performance research and large input handling

FileSure specifically mentions very long input. This means performance should be part of your design from the beginning.

### Recommended performance targets

These are proposed engineering targets. They have not yet been benchmarked.

| Input size | Expected behaviour |
|---|---|
| 1 identifier | Immediate result |
| 100 identifiers | Immediate batch results |
| 1,000 identifiers | Smooth interaction |
| 10,000 identifiers | Responsive processing with pagination |
| 50,000 identifiers | Background or chunked processing |
| Excessive input | Clear size-limit message |

### Recommended implementation

- Use JavaScript `Map` and `Set` for lookups and duplicate detection.
- Process every identifier once.
- Render 25–50 results per page.
- Avoid rendering thousands of table rows simultaneously.
- Use a Web Worker for large batches if benchmarks justify it.
- Display the number of processed records.
- Never silently truncate the input.

The validation engine should have approximately **O(n)** processing complexity for fixed-length identifiers, or O(total input characters) when accounting for malformed lines.

---

# 14. UI/UX design research and recommendations

The interface should look suitable for a professional financial or corporate compliance platform.

## Recommended project name

# CIN Decode

**Validate and decode Indian CINs and LLPINs in seconds.**

## 14.1 Page structure

| Section | Elements |
|---|---|
| Header | Product identity, format guide, privacy information |
| Introduction | Clear heading and short description |
| Input panel | Multiline textarea, count, sample data, clear action |
| Primary action | Check identifiers button |
| Summary | Total, valid, invalid, needs review |
| Results toolbar | Search, filters, CSV export |
| Results | Desktop table and mobile cards |
| Details | Expandable CIN breakdown |
| Footer | Data sources, limitations, MCA verification link |

## 14.2 Colour system

| Purpose | Colour | Hex |
|---|---|---|
| Primary text | Deep navy | `#0F172A` |
| Primary action | Professional blue | `#1D4ED8` |
| Secondary accent | Teal | `#0F766E` |
| Background | Light slate | `#F8FAFC` |
| Card surface | White | `#FFFFFF` |
| Valid result | Green | `#15803D` |
| Invalid result | Red | `#B91C1C` |
| Needs review | Amber | `#92400E` |
| Secondary text | Slate | `#475569` |
| Borders | Light grey | `#E2E8F0` |

## 14.3 Typography

| Element | Recommended font size |
|---|---:|
| Main heading | 32–40px |
| Section heading | 20–24px |
| Body | 16px |
| Table content | 14px |
| Helper text | 13–14px |
| Identification number | 14–16px monospace |

Recommended fonts:

- Inter
- Geist
- IBM Plex Mono for identifiers

## 14.4 Desktop results example

| Identifier | Status | Entity | Listing | State | Year | Type |
|---|---|---|---|---|---:|---|
| L17110MH1973PLC019786 | 🟢 Valid | Company | Listed | Maharashtra | 1973 | PLC |
| U74999KA2016OPC096171 | 🟢 Valid | Company | Unlisted | Karnataka | 2016 | OPC |
| AAA-1234 | 🟢 Valid | LLP | N/A | Not encoded | — | LLP |
| X17110MH1973PLC019786 | 🔴 Invalid | CIN candidate | — | — | — | — |

## 14.5 Mobile experience

On mobile devices, each result should become an individual expandable card.

Avoid forcing users to scroll horizontally through seven table columns.

Each card should include:

- Identification number.
- Validation status.
- Entity type.
- Decoded information.
- Error explanation.
- Copy button.
- Expandable technical breakdown.

## 14.6 Essential interface states

| State | User experience |
|---|---|
| Initial | Empty textarea with sample formats |
| Empty submission | Explain that at least one identifier is required |
| Processing | Progress indicator for large batches |
| All valid | Success summary |
| Mixed results | Separate valid and invalid totals |
| All invalid | Actionable correction messages |
| Duplicates | Indicate original line number |
| No filter matches | Clear filters button |
| Input changed | Indicate that previous results need refreshing |

---

# 15. Features that can differentiate your submission

I recommend prioritizing the following.

| Feature | Priority | Difficulty |
|---|---|---|
| Bulk CIN and LLPIN validation | Essential | Medium |
| Accurate state mapping | Essential | Medium |
| Multiple errors per identifier | Essential | Medium |
| Historical code support | Essential | Medium |
| Responsive interface | Essential | Medium |
| Duplicate detection | High | Easy |
| CSV export | High | Easy |
| Valid and invalid filters | High | Easy |
| Interactive CIN breakdown | High | Medium |
| Original line number tracking | High | Easy |
| Copy invalid identifiers | High | Easy |
| Sample data | High | Easy |
| Keyboard shortcuts | Medium | Easy |
| CSV upload | Medium | Medium |
| Web Worker processing | Medium | Medium |
| Dark mode | Low | Easy |
| User authentication | Unnecessary | — |
| AI chatbot | Unnecessary | — |
| Database | Unnecessary for core functionality | — |

### My top five differentiators

1. **Historical CIN support** to avoid rejecting real company numbers.
2. **Character-level error highlighting** that shows exactly where a mistake occurred.
3. **Interactive CIN breakdown** that explains each segment.
4. **Privacy-first bulk processing** that keeps pasted data inside the browser.
5. **Downloadable validation reports** with original line numbers and detailed errors.

---

# 16. Testing and quality assurance strategy

A professional submission should include automated testing.

### Recommended testing plan

| Test category | Target test count |
|---|---:|
| CIN structure | 20 |
| LLPIN structure | 15 |
| Company type codes | 15 |
| State and historical codes | 45+ |
| Year validation | 10 |
| Input normalization | 10 |
| Duplicate detection | 5 |
| Multiple error handling | 10 |
| CSV export | 5 |
| Bulk processing | 5 |
| Responsive UI and interactions | 10 |
| **Total target** | **150+** |

These are planned test targets, not completed tests.

### Additional quality checks

- Keyboard-only navigation.
- Screen-reader-friendly status messages.
- Colour contrast.
- Mobile layout at 320px and 375px.
- Desktop and tablet layouts.
- Safe rendering of pasted HTML.
- Spreadsheet formula protection during CSV export.
- No unexpected network transmission of pasted identifiers.
- Preservation of leading zeros.
- No silent loss of input records.

---

# 17. How to maximize the AI steering score

AI steering accounts for **35 out of 100 marks**, making it the most heavily weighted category.

The evaluators want evidence of your ability to direct AI, identify errors and make independent engineering decisions.

## Recommended development conversation sequence

| Phase | Your objective |
|---|---|
| 1. Requirements | Understand the assignment |
| 2. Research | Verify government documentation |
| 3. Challenge assumptions | Investigate historical codes and exceptions |
| 4. Architecture | Compare technology choices |
| 5. Validation engine | Implement independently testable functions |
| 6. Testing | Identify failing edge cases |
| 7. UI design | Build professional layouts |
| 8. Performance | Test large datasets |
| 9. Review | Inspect accessibility and implementation issues |
| 10. Deployment | Publish and verify |
| 11. Documentation | Explain decisions and limitations |

### Genuine AI issues already identified

| Earlier approach | Problem discovered | Recommended correction |
|---|---|---|
| Limited state mapping | Rejects genuine Ladakh CINs | Add verified `LH` support |
| Only UR for Uttarakhand | Actual records contain UT | Support both |
| Only TG for Telangana | Actual records contain TS | Support both |
| Only TN for Tamil Nadu | Actual records contain TZ | Handle Coimbatore code |
| Only MH for Maharashtra | Actual records contain PN | Handle Pune code |
| Treating the type list as exhaustive | Actual `PLN` code discovered | Add review handling |
| Hardcoded 2026 | Becomes outdated | Use dynamic current year |
| Prototype limited to 1,000 entries | Silently drops additional entries | Process all or explicitly communicate limits |

These are genuine findings from the conversation and research. Preserve the original chat as required by FileSure. You should later demonstrate whichever issues you actually implement, test and resolve.

---

# 18. Recommended GitHub repository structure

```text
cin-decode/
├── .github/
│   └── workflows/
│       └── ci.yml
├── ai-chats/
│   └── Original exported conversations
├── docs/
│   ├── research.md
│   ├── architecture.md
│   ├── validation-rules.md
│   └── testing.md
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── InputPanel.tsx
│   │   ├── SummaryCards.tsx
│   │   ├── ResultsTable.tsx
│   │   ├── ResultCard.tsx
│   │   ├── IdentifierBreakdown.tsx
│   │   └── ErrorDetails.tsx
│   ├── core/
│   │   ├── detectIdentifier.ts
│   │   ├── validateCIN.ts
│   │   ├── validateLLPIN.ts
│   │   ├── normalizeInput.ts
│   │   └── processBatch.ts
│   ├── data/
│   │   ├── stateCodes.ts
│   │   └── companyTypes.ts
│   ├── utils/
│   │   ├── exportCSV.ts
│   │   └── duplicates.ts
│   ├── types/
│   │   └── validation.ts
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── cin.test.ts
│   ├── llpin.test.ts
│   ├── historicalCodes.test.ts
│   ├── batch.test.ts
│   └── export.test.ts
├── e2e/
│   └── checker.spec.ts
├── README.md
├── package.json
└── vite.config.ts
```

The `ai-chats` directory must contain genuine exported Markdown conversations. Do not replace them with AI-generated summaries.

---

# 19. Final recommended project specification

| Parameter | Final recommendation |
|---|---|
| Project name | CIN Decode |
| Domain | Corporate compliance and business intelligence |
| Frontend | React + TypeScript |
| Styling | Tailwind CSS |
| Build tool | Vite |
| Architecture | Modular client-side application |
| Validation | Deterministic field-level rules |
| Reference data | Versioned local lookup tables |
| Backend | Unnecessary for core requirements |
| Database | Unnecessary for core requirements |
| API | Optional future MCA integration |
| Testing | Vitest + Playwright |
| Deployment | Vercel |
| Version control | GitHub |
| Design | Professional corporate SaaS utility |
| Bulk processing target | 10,000+ identifiers, subject to benchmarks |
| Export | CSV |
| Privacy | Local browser processing |
| Development approach | Research-driven, incremental AI-assisted development |

---

# 20. Final assessment and recommendation

Based on this research, I would approach the project in six development phases.

| Phase | Work | Estimated time |
|---|---|---:|
| 1 | Requirements and domain research | 2–3 hours |
| 2 | Architecture and project setup | 1–2 hours |
| 3 | Validation engine and automated tests | 3–5 hours |
| 4 | Professional frontend development | 4–6 hours |
| 5 | Performance, edge cases and deployment | 2–3 hours |
| 6 | Documentation and video preparation | 2–3 hours |
| **Total** | | **14–22 hours** |

**My recommendation is to build this project using React, TypeScript, Tailwind CSS and Vite, with a separately tested validation engine.**

The biggest opportunity to stand out is accurate handling of real-world identifiers, historical registration codes, useful error messages and professional bulk-processing capabilities.

The research also uncovered genuine shortcomings in the initial AI-generated prototype, which gives you meaningful material for the AI steering portion of the assessment.

**Research status:** The core format research and implementation planning are complete. Historical reference coverage still has some uncertainty, particularly uncommon ownership codes. No application has been built, tested or deployed during this research phase.

**Sources**

- [What is LLPIN? Meaning and Significance of LLP Identification Number](https://www.filesure.in/docs/help-documentation/what-is-llpin?utm_source=chatgpt.com)
- [What is CIN? Understanding the Corporate Identification Number](https://www.filesure.in/docs/help-documentation/what-is-cin?utm_source=chatgpt.com)
- [ASI Schedule](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf?utm_source=chatgpt.com#page=24)
- [<table id="e1">](https://www.mcacdm.nic.in/docs/metadata.pdf?utm_source=chatgpt.com#page=1)
- [PART III—SEC. 1]](https://egazette.gov.in/WriteReadData/2025/266466.pdf?utm_source=chatgpt.com#page=133)
- [Investor Contacts](https://www.ril.com/investors/shareholders-information/investor-contacts?utm_source=chatgpt.com)
- [THE BOMBAY BURMAH TRADING CORPORATION, LIMITED](https://www.bseindia.com/xml-data/corpfiling/AttachHis/0e39ee20-2bd1-45d5-bf6a-f47b83a46193.pdf?utm_source=chatgpt.com#page=1)
- [# SINDHU INFRASTRUCTURE DEVELOPMENT CORPORATION (SIDCO)](https://cdnbbsr.s3waas.gov.in/s395192c98732387165bf8e396c0f2dad2/uploads/2026/10/202610291816992114.pdf?utm_source=chatgpt.com#page=1)
- [Yahfresh International Private Limited - Company Profile](https://www.thecompanycheck.com/company/yahfresh-international-private-limited/U51909TZ2021PTC036425?utm_source=chatgpt.com)
- [RNS Lifesciences Private Limited - Company Profile](https://www.thecompanycheck.com/company/rns-lifesciences-private-limited/U46497TS2024PTC186942?utm_source=chatgpt.com)
- [May 29, 2025](https://www.bseindia.com/xml-data/corpfiling/AttachHis/4637dfa0-64a3-4789-983e-2e52c89477c7.pdf?utm_source=chatgpt.com#page=7)
- [List of Companies for which State has been changed to Telnagana in the database as on 2nd June 2014 on account of Re-organisation of Andhra Pradesh](https://www.mca.gov.in/Ministry/pdf/AP_to_TG.pdf?utm_source=chatgpt.com#page=1)
- [THE BOMBAY BURMAH TRADING CORPORATION, LIMITED](https://www.bseindia.com/xml-data/corpfiling/AttachHis/a6893625-2765-4a81-8919-2616d8783c71.pdf?utm_source=chatgpt.com#page=1)
- [Report No. 16 of 2021](https://www.cag.gov.in/uploads/download_audit_report/2021/13_Annexures-061c1b9cd751e70.53281461.pdf?utm_source=chatgpt.com#page=50)
- [“List of LLPs registered during the year 2009”](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf?utm_source=chatgpt.com#page=1)
- [मास्टर डेटा सेवाएँ](https://www.mca.gov.in/content/mca/global/hi/mca/master-data/MDS.html?utm_source=chatgpt.com)
- [MCA21 Application](https://www.mca.gov.in/Ministry/pdf/MCAV2Release2_Help.pdf?utm_source=chatgpt.com#page=25)

## You — Dec 29, 2026, 11:48 AM

ok now give me a master prompt do bulid this application

## ChatGPT — Dec 29, 2026, 11:48 AM

Here is a comprehensive **master prompt for Codex, Cursor, Claude Code or Antigravity** to build your FileSure assignment from scratch.

I have incorporated the research findings, historical CIN codes, professional UI/UX, scalable architecture, testing, performance, deployment and the assessment criteria.

Copy and paste the entire prompt into your AI coding tool.

```text
You are a senior full-stack software engineer, frontend architect,
UI/UX designer, quality assurance engineer and product engineer.

Build a complete, production-quality web application called
"CIN Decode" for a FileSure engineering assessment.

Act as an experienced engineering team building a professional
corporate compliance utility that could be integrated into
filesure.in.

Do not simply generate a basic regex checker or a generic AI-generated
dashboard. Build a polished, reliable, maintainable application with
excellent usability, accurate domain logic and comprehensive testing.

============================================================
1. PROJECT OVERVIEW
============================================================

Project Name: CIN Decode

Tagline:
"Decode corporate identities in seconds."

Purpose:
Build a web application that allows users to paste multiple Indian
Corporate Identity Numbers (CINs) and Limited Liability Partnership
Identification Numbers (LLPINs), one per line, and receive immediate
validation and structured information about each identifier.

Target audience:
- Chartered accountants
- Corporate lawyers
- Company secretaries
- Business owners
- Compliance professionals
- Financial analysts

The application must be easy to understand without instructions.

The product should feel trustworthy, professional, fast, accurate
and suitable for everyday business use.

============================================================
2. ASSESSMENT CRITERIA
============================================================

This project is evaluated using the following criteria:

- AI steering: 35 points
- System architecture: 20 points
- Functionality: 20 points
- Presentation: 15 points
- Design: 10 points

Prioritize engineering quality, correctness, maintainability,
usability and thoughtful product decisions.

Work incrementally and transparently.

Before implementation:

1. Inspect the existing workspace.
2. Understand the project requirements.
3. Research and verify important domain assumptions.
4. Explain the proposed architecture.
5. Identify possible edge cases and limitations.
6. Create a concise implementation plan.
7. Proceed with implementation.

During development:

- Explain meaningful technical decisions.
- Highlight assumptions and uncertainties.
- Report actual bugs discovered.
- Explain how bugs were reproduced and corrected.
- Run tests after meaningful changes.
- Do not fabricate test results or implementation progress.
- Do not invent official registration rules.
- Preserve existing user work.

============================================================
3. TECHNOLOGY STACK
============================================================

Use the following technology stack:

Frontend:
- React
- TypeScript with strict mode
- Vite
- Tailwind CSS

UI:
- Lucide React icons
- Inter or Geist typography
- IBM Plex Mono or similar monospace font for identifiers

Testing:
- Vitest
- React Testing Library
- Playwright

Code quality:
- ESLint
- Prettier
- TypeScript strict checking

Deployment:
- Vercel-compatible static deployment

Version control:
- GitHub

Use current stable, mutually compatible package versions.

Keep dependencies minimal and justified.

Use a client-side architecture.

Do not introduce MongoDB, Express, authentication, server-side APIs,
AI APIs or unnecessary databases.

All core validation and decoding must happen locally in the browser.

The application should not transmit pasted identifiers to external
servers or analytics services.

============================================================
4. DOMAIN RESEARCH AND ACCURACY
============================================================

Before finalizing validation rules, independently research and verify
Indian CIN and LLPIN formats using authoritative sources.

Prioritize:

1. Ministry of Corporate Affairs
   https://www.mca.gov.in/

2. MCA metadata documentation
   https://www.mcacdm.nic.in/docs/metadata.pdf

3. Government Annual Survey of Industries instruction manual
   https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf

4. Gazette of India
   https://egazette.gov.in/WriteReadData/2025/266466.pdf

5. FileSure documentation
   https://www.filesure.in/docs/help-documentation/what-is-llpin

6. Actual company filings and authoritative BSE records.

Create docs/research.md documenting:

- Reference URLs
- Information obtained from each source
- Verified validation rules
- Historical identifier examples
- Known limitations
- Unverified assumptions
- Conflicting information
- Date of research

Do not claim to have accessed sources that were unavailable.

Do not treat the initial mapping supplied in this prompt as an
exhaustive official government codebook.

Use verified information whenever available.

============================================================
5. CIN STRUCTURE AND VALIDATION
============================================================

A standard Indian CIN contains 21 alphanumeric characters.

Example:

L17110MH1973PLC019786

Breakdown:

Position 1:
Listing status

Positions 2-6:
Five-digit industry code

Positions 7-8:
Two-letter state or registration jurisdiction code

Positions 9-12:
Four-digit incorporation year

Positions 13-15:
Three-letter company classification code

Positions 16-21:
Six-digit registration number

Structural regex:

^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$

Do not rely exclusively on a single regular expression.

Implement independent field-level validation functions.

Validate:

1. Total length
2. Listing status
3. Industry code
4. State code
5. Incorporation year
6. Company type
7. Registration number
8. Unsupported characters

Return all applicable validation errors together.

Do not stop after detecting only the first error.

Avoid misleading cascading errors when an identifier has an incorrect
length or missing characters.

============================================================
6. LISTING STATUS
============================================================

L = Listed
U = Unlisted

Do not assume that every public limited company is listed.

Listing status and ownership classification must be handled
independently.

Display the listing status encoded in the CIN.

Do not claim that it establishes the company's current exchange
listing status.

============================================================
7. INDUSTRY CODE
============================================================

The industry code must contain exactly five ASCII digits.

Requirements:

- Preserve leading zeros.
- Accept historical codes such as 99999.
- Do not reject a structural industry code solely because it is
  missing from a modern classification table.
- Store the code as a string.
- Display the original five-digit code.

Do not invent industry descriptions.

Only include industry descriptions if they are supported by a
verified classification reference.

============================================================
8. STATE AND JURISDICTION MAPPING
============================================================

Implement a separate, maintainable and versioned reference data file.

Use the following initial mapping and verify it against government
records where possible.

AN = Andaman and Nicobar Islands
AP = Andhra Pradesh
AR = Arunachal Pradesh
AS = Assam
BR = Bihar
CH = Chandigarh
CT = Chhattisgarh
CG = Chhattisgarh
DN = Dadra and Nagar Haveli
DD = Daman and Diu
DL = Delhi
GA = Goa
GJ = Gujarat
HR = Haryana
HP = Himachal Pradesh
JK = Jammu and Kashmir
JH = Jharkhand
KA = Karnataka
KL = Kerala
LH = Ladakh
LD = Lakshadweep
MP = Madhya Pradesh
MH = Maharashtra
PN = Maharashtra (Pune)
MN = Manipur
ML = Meghalaya
MZ = Mizoram
NL = Nagaland
OR = Odisha
OD = Odisha
PY = Puducherry
PB = Punjab
RJ = Rajasthan
SK = Sikkim
TN = Tamil Nadu
TZ = Tamil Nadu (Coimbatore)
TG = Telangana
TS = Telangana
TR = Tripura
UP = Uttar Pradesh
UR = Uttarakhand
UT = Uttarakhand
WB = West Bengal

Research other genuine historical and alternative registration codes.

Preserve the original code in the decoded result.

Where relevant, distinguish the state from its registration-office
alias.

Do not infer that an old incorporation year is invalid simply because
a state was established later.

For example, an older company may have received an updated state code
after jurisdictional reorganization.

Unknown but structurally correct codes should generate an explicit
reference validation warning.

Do not falsely claim that unfamiliar codes prove an identifier is fake.

============================================================
9. INCORPORATION YEAR
============================================================

Validate that the incorporation year:

- Contains exactly four ASCII digits.
- Is not 0000.
- Is not in the future.

Use the current year dynamically.

Example:

const currentYear = new Date().getFullYear();

Do not hardcode 2026 or any other current year.

Allow historical companies incorporated before 1900.

A real example is:

L99999MH1863PLC000002

For historically implausible years, provide a review warning unless
a supported official restriction establishes invalidity.

Make the current year injectable in validation functions so that
tests remain deterministic.

============================================================
10. COMPANY TYPE MAPPING
============================================================

Implement the following initial company classification mapping.

PLC = Public Limited Company
PTC = Private Limited Company
OPC = One Person Company
GOI = Union Government Company
SGC = State Government Company
NPL = Not-for-profit Company
FLC = Public Limited Foreign Company incorporated in India
FTC = Private Limited Foreign Company incorporated in India
ULL = Public Unlimited Liability Company
ULT = Private Unlimited Liability Company
GAP = Guarantee and Association - Public
GAT = Guarantee and Association - Private

Research additional legitimate classifications.

The code PLN has appeared in actual government Gazette records.

Example:

U65990RJ2020PLN069274

Do not invent a definitive description for PLN unless authoritative
evidence is available.

For unsupported classifications:

- Preserve the original code.
- Explain that the classification is unrecognized.
- Return a needs-review status when appropriate.
- Do not silently classify it as another company type.

============================================================
11. REGISTRATION NUMBER
============================================================

The registration number must contain exactly six ASCII digits.

Preserve leading zeros.

Examples:

019786
000002
123456

Store registration numbers as strings.

Do not convert registration numbers into JavaScript numbers.

Do not infer actual registration existence from a correctly formatted
registration number.

============================================================
12. LLPIN VALIDATION
============================================================

A standard LLPIN consists of:

- Three alphabetic characters
- One ASCII hyphen
- Four numeric characters

Example:

AAA-1234

Regex:

^[A-Z]{3}-[0-9]{4}$

Valid examples:

AAA-0001
AAA-1234
ABC-5678
XYZ-9999

Invalid examples:

AAA1234
AA-1234
AAAA-1234
AAA-123
AAA-12345
123-ABCD
AAA@1234

For valid LLPINs display:

Entity type: LLP
Company classification: Limited Liability Partnership
Listing status: Not applicable
State: Not encoded
Incorporation year: Not encoded

Do not fabricate state information, incorporation year, registration
status or business names for LLPINs.

Provide an explanation that these details require an MCA master data
lookup.

============================================================
13. IDENTIFIER DETECTION
============================================================

Automatically detect whether an input is:

- CIN
- LLPIN
- CIN candidate
- LLPIN candidate
- Unknown identifier

Use meaningful structural detection.

Do not classify every eight-character string as an LLPIN.

Do not classify every string containing a hyphen as an LLPIN.

Do not classify every malformed value as a company.

Recognize likely mistakes such as a missing LLPIN hyphen and provide
a helpful correction message.

Where classification is uncertain, use Unknown instead of making an
unsupported assumption.

============================================================
14. INPUT PROCESSING
============================================================

Provide a large multiline textarea.

Allow users to:

- Paste a single identifier.
- Paste multiple identifiers.
- Paste one identifier per line.
- Paste identifiers copied from Excel.
- Paste a mixture of CINs and LLPINs.

Input normalization:

- Split Windows, Unix and common newline formats.
- Trim surrounding whitespace.
- Convert lowercase ASCII letters to uppercase.
- Ignore empty lines.
- Preserve original line numbers.
- Preserve the original input.
- Preserve the normalized input.
- Detect duplicates after normalization.

Do not silently remove arbitrary internal characters.

Do not silently replace invalid characters.

Do not silently remove incorrect separators.

Handle Unicode lookalikes and unusual whitespace safely.

If the user enters a non-standard dash, explain the issue and offer
an explicit correction where appropriate.

============================================================
15. VALIDATION RESULT MODEL
============================================================

Define strong TypeScript models.

Use a result structure similar to:

type ValidationStatus =
  | "valid"
  | "invalid"
  | "review";

type EntityType =
  | "company"
  | "llp"
  | "unknown";

interface ValidationIssue {
  code: string;
  field: string;
  message: string;
  severity: "error" | "warning";
  startPosition?: number;
  endPosition?: number;
}

interface ValidationResult {
  id: string;
  lineNumber: number;
  originalInput: string;
  normalizedInput: string;
  entityType: EntityType;
  status: ValidationStatus;
  listingStatus: string | null;
  stateCode: string | null;
  state: string | null;
  incorporationYear: number | null;
  companyTypeCode: string | null;
  companyType: string | null;
  industryCode: string | null;
  registrationNumber: string | null;
  issues: ValidationIssue[];
  isDuplicate: boolean;
  duplicateOfLine?: number;
}

Improve this model where appropriate using discriminated unions.

Use explicit null or unavailable states when information cannot be
decoded.

Validation status rules:

Valid format:
All required structural and supported reference checks pass.

Invalid:
One or more definite structural or field errors exist.

Needs review:
The structure is valid, but reference data is uncertain or an
unrecognized classification requires confirmation.

Duplicate:
An independent indicator that does not replace validation status.

If an identifier contains both errors and warnings, invalid status
takes priority.

============================================================
16. DETAILED ERROR REPORTING
============================================================

Provide specific and actionable error messages.

Bad error message:

"Invalid CIN"

Good error messages:

"Expected 21 characters, but received 19."

"Position 1 must contain L or U. Found X."

"Positions 2-6 must contain five digits."

"Positions 7-8 contain the unrecognized state code XX."

"Incorporation year 2099 cannot be in the future."

"Positions 13-15 contain an unrecognized company type XYZ."

"Registration number must contain exactly six digits."

"LLPIN must contain a hyphen after the first three letters."

When possible, highlight the exact problematic characters visually.

Recognize all independent errors within a correctly sized identifier.

Example:

X72900XX2099XYZ12345A

The application should report all applicable issues instead of
returning a single generic error.

============================================================
17. UI/UX DESIGN DIRECTION
============================================================

Build an exceptionally polished, modern corporate SaaS utility.

Design inspiration:

- Professional fintech products
- Clean financial compliance dashboards
- Modern developer tools
- Stripe-style attention to typography and spacing
- Linear-style visual restraint
- Professional Indian business software

Create an original interface.

Do not copy the branding or proprietary assets of any existing
company.

Avoid:

- Generic AI-generated dashboard layouts
- Excessive gradients
- Neon colours
- Glassmorphism
- Oversized decorative illustrations
- Unnecessary sidebars
- Excessive rounded cards
- Large empty hero sections
- Unnecessary animations
- Fake dashboards and statistics
- Emojis used as interface icons
- Fake testimonials
- Non-functional buttons
- Placeholder features
- Unnecessary pages

The checker must be the primary focus of the page.

Users should immediately understand what to paste and what action
to take.

============================================================
18. DESIGN SYSTEM
============================================================

Suggested colour palette:

Primary navy: #0F172A
Primary action: #1D4ED8
Secondary accent: #0F766E
Page background: #F8FAFC
Card background: #FFFFFF
Primary text: #0F172A
Secondary text: #475569
Borders: #E2E8F0
Success: #15803D
Error: #B91C1C
Warning: #92400E

Use a consistent spacing system based on 4px or 8px increments.

Typography:

- Inter or Geist for the general interface.
- IBM Plex Mono or equivalent for identifiers.
- Main heading between 32px and 40px on desktop.
- Body text around 16px.
- Table text around 14px.
- Clear hierarchy and comfortable line height.

Use:

- Subtle borders.
- Restrained shadows.
- Consistent corner radii.
- Clear hover and focus states.
- Accessible contrast.
- Professional Lucide icons.
- Smooth and subtle transitions.

Respect prefers-reduced-motion.

The visual design should communicate trust, accuracy, reliability
and professionalism.

============================================================
19. PAGE LAYOUT
============================================================

Build a responsive single-page application.

SECTION A: HEADER

Include:

- Original minimal product logo.
- Product name "CIN Decode".
- Format guide.
- Privacy information.
- Optional GitHub link when a real repository URL is available.

Keep the header compact.

SECTION B: INTRODUCTION

Heading:

"CIN & LLPIN Checker"

Supporting text:

"Validate Indian company and LLP identification numbers and
understand what each identifier contains."

Keep the introduction concise.

SECTION C: INPUT PANEL

Include:

- Multiline textarea.
- Clearly visible input label.
- Example placeholders.
- Live identifier count.
- Load sample data button.
- Clear all button.
- Primary "Check identifiers" button.
- Keyboard shortcut Ctrl+Enter or Cmd+Enter.
- Local processing privacy indicator.

Example placeholder:

L17110MH1973PLC019786
U74999KA2016OPC096171
AAA-1234

The primary action must be obvious and accessible.

SECTION D: RESULTS SUMMARY

Display summary statistics after validation:

- Total identifiers
- Valid formats
- Invalid identifiers
- Needs review
- Duplicates

Make relevant statistics clickable to filter results.

Clearly communicate that duplicates may overlap with validation
categories.

SECTION E: RESULTS TOOLBAR

Include:

- Search input.
- All results filter.
- Valid filter.
- Invalid filter.
- Needs review filter.
- Duplicate filter.
- Company filter.
- LLP filter.
- Export CSV.
- Copy invalid identifiers.
- Reset filters.

Avoid overcrowding the interface.

Use compact dropdowns where appropriate.

SECTION F: RESULTS TABLE

Desktop columns:

- Original line number
- Identifier
- Validation status
- Entity type
- Listing status
- State
- Incorporation year
- Company type
- Details action

Use sortable columns where useful.

Use meaningful status badges and accessible icons.

Allow users to expand a row to inspect:

- Full decoded details.
- Industry code.
- Registration number.
- Original state and company type codes.
- Validation errors.
- Suggested corrections.
- Duplicate information.
- Identifier breakdown.

SECTION G: FOOTER

Include:

- Privacy statement.
- Format validation disclaimer.
- Data source information.
- Link to official MCA website.
- Format guide.

Do not claim official MCA affiliation.

============================================================
20. INTERACTIVE CIN BREAKDOWN
============================================================

Create a visually distinctive, professional identifier breakdown
component.

Example:

L17110MH1973PLC019786

Visually separate the identifier into:

L
17110
MH
1973
PLC
019786

Associate each segment with its label and decoded meaning.

Listing status:
L - Listed

Industry code:
17110

State:
MH - Maharashtra

Incorporation year:
1973

Company type:
PLC - Public Limited Company

Registration number:
019786

Use subtle colour coding with a consistent design system.

Allow users to hover, focus or tap segments to understand their
meaning.

On mobile, ensure the breakdown wraps cleanly.

Highlight invalid segments when an identifier contains errors.

Do not use colour as the only indication of meaning.

============================================================
21. MOBILE AND RESPONSIVE DESIGN
============================================================

The application must work exceptionally well on:

- 320px mobile screens
- 375px mobile screens
- 390px mobile screens
- 768px tablets
- 1024px laptops
- 1440px desktops
- Larger desktop screens

Desktop:

- Structured results table.
- Comfortable content width.
- Compact professional layout.

Mobile:

- Replace wide tables with readable stacked result cards.
- Display status prominently.
- Provide expandable details.
- Keep identifiers readable and copyable.
- Use touch-friendly controls.
- Avoid horizontal page overflow.
- Avoid clipped buttons and overlapping text.
- Ensure the primary action is easy to reach.

Test responsive behaviour using actual browser viewport emulation.

============================================================
22. EMPTY AND EXCEPTIONAL STATES
============================================================

Design complete UI states for:

1. Initial page before validation.
2. Empty input.
3. Whitespace-only input.
4. Valid single identifier.
5. Invalid single identifier.
6. Mixed valid and invalid identifiers.
7. All invalid identifiers.
8. All valid identifiers.
9. Duplicate entries.
10. Unknown classification codes.
11. Large input processing.
12. No matching search results.
13. CSV export with no results.
14. Modified input after validation.
15. Unexpected processing errors.

When users modify previously checked input, clearly indicate that
the displayed results may be outdated or clear them appropriately.

Do not export stale results without warning.

Never leave the interface in a broken, empty or confusing state.

============================================================
23. BULK PROCESSING AND PERFORMANCE
============================================================

Design the application to process large batches efficiently.

Performance targets:

- 1 identifier: immediate.
- 100 identifiers: immediate.
- 1,000 identifiers: smooth interaction.
- 10,000 identifiers: responsive batch handling.
- 50,000 identifiers: benchmark and optimize where feasible.

Use:

- Linear-time processing relative to input size.
- Map or Set for duplicate detection.
- Efficient reference lookups.
- Pagination or virtualization for large result sets.
- Chunked processing or Web Workers if justified by benchmarks.
- Progress indication for large batches.
- Cancellation for long-running operations where needed.

Default pagination:

25 or 50 results per page.

Do not render tens of thousands of DOM elements simultaneously.

Do not silently process only the first 1,000 identifiers.

If an input-size limit is necessary, make it explicit before
processing and explain the reason.

Measure performance and document actual results.

Do not fabricate benchmark numbers.

============================================================
24. CSV EXPORT
============================================================

Implement working client-side CSV export.

Allow exporting:

- All results.
- Currently filtered results.
- Invalid identifiers.

CSV columns:

- Original line number
- Original input
- Normalized identifier
- Validation status
- Entity type
- Listing status
- State code
- State
- Incorporation year
- Company type code
- Company type
- Industry code
- Registration number
- Duplicate status
- Duplicate reference line
- Errors
- Warnings

Requirements:

- Correct CSV escaping.
- Handle quotation marks, commas and newlines.
- UTF-8 support.
- Protect against spreadsheet formula injection.
- Preserve leading zeros in exported data.
- Document spreadsheet import behaviour where relevant.
- Use meaningful filenames.

Example filename:

cin-validation-results-2026-12-29.csv

Generate the date dynamically.

Do not upload exported data to any server.

============================================================
25. ACCESSIBILITY AND PRIVACY
============================================================

Follow WCAG 2.2 AA accessibility principles.

Implement:

- Semantic HTML.
- Accessible form labels.
- Keyboard navigation.
- Visible focus indicators.
- Accessible dialogs.
- Screen-reader-friendly errors.
- ARIA live regions for result summaries where appropriate.
- Appropriate colour contrast.
- Text labels alongside status colours.
- Reduced-motion support.

Privacy and security requirements:

- Process all identification numbers locally.
- Do not store pasted identifiers permanently by default.
- Do not include identifiers in URLs.
- Do not send pasted identifiers to analytics.
- Do not log user identification data unnecessarily.
- Do not render raw user input using dangerouslySetInnerHTML.
- Handle pasted HTML as plain text.
- Prevent spreadsheet formula injection.
- Protect the UI against extremely long malformed inputs.
- Avoid unnecessary external scripts.

Display an accurate privacy message:

"Your identifiers are processed locally in your browser."

============================================================
26. PROJECT FOLDER STRUCTURE
============================================================

Use a clean, modular feature-oriented architecture similar to:

cin-decode/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── ai-chats/
│   └── .gitkeep
│
├── docs/
│   ├── research.md
│   ├── architecture.md
│   ├── validation-rules.md
│   ├── testing.md
│   └── decisions.md
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── InputPanel.tsx
│   │   ├── SummaryCards.tsx
│   │   ├── ResultsToolbar.tsx
│   │   ├── ResultsTable.tsx
│   │   ├── ResultCard.tsx
│   │   ├── ResultDetails.tsx
│   │   ├── IdentifierBreakdown.tsx
│   │   ├── FormatGuide.tsx
│   │   ├── EmptyState.tsx
│   │   ├── Pagination.tsx
│   │   └── Footer.tsx
│   │
│   ├── core/
│   │   ├── detectIdentifier.ts
│   │   ├── validateCIN.ts
│   │   ├── validateLLPIN.ts
│   │   ├── normalizeInput.ts
│   │   ├── processBatch.ts
│   │   └── validationIssues.ts
│   │
│   ├── data/
│   │   ├── stateCodes.ts
│   │   ├── companyTypes.ts
│   │   └── sampleData.ts
│   │
│   ├── hooks/
│   │   ├── useValidation.ts
│   │   └── useResultFilters.ts
│   │
│   ├── utils/
│   │   ├── exportCSV.ts
│   │   ├── clipboard.ts
│   │   └── duplicates.ts
│   │
│   ├── types/
│   │   └── validation.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── tests/
│   ├── cin.test.ts
│   ├── llpin.test.ts
│   ├── normalization.test.ts
│   ├── historicalCodes.test.ts
│   ├── batch.test.ts
│   ├── duplicates.test.ts
│   └── export.test.ts
│
├── e2e/
│   └── checker.spec.ts
│
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore

Adapt the structure if a simpler and more maintainable solution
is justified.

Do not create unnecessary abstractions or empty files.

Keep the validation engine independent from React.

Pure validation functions must be testable without rendering
the application.

============================================================
27. AUTOMATED TESTING
============================================================

Use Vitest for unit tests.

Use React Testing Library for component tests.

Use Playwright for end-to-end browser tests.

Write meaningful tests rather than inflating test counts.

Include the following real-world and historical identifiers as
regression fixtures.

VALID FORMAT AND HISTORICAL TESTS:

L17110MH1973PLC019786
L99999MH1863PLC000002
U74999LH2021GOI011282
U74999KA2016OPC096171
U72200PN2021PTC198707
U51909TZ2021PTC036425
U46302UT2023PTC015925
U63030UR2022PTC015051
U46497TS2024PTC186942
U70100TG2022PTC163897
U62099OD2023OPC044366
U92490OR2022PTC039759
AAA-0001
AAA-1234

ADDITIONAL SYNTHETIC TESTS:

U72900KA2020PTC123456
U12345KA2020PLC123456
U01100KA2020PTC000001
ABC-5678
XYZ-9999

INVALID TESTS:

X17110MH1973PLC019786
L17A10MH1973PLC019786
L17110M11973PLC019786
L17110MH19A3PLC019786
L17110MH2099PLC019786
L17110MH1973P1C019786
L17110MH1973PLC01978A
L17110MH1973PLC01978
AAA1234
AA-1234
AAAA-1234
AAA-123
AAA-12345
AAA@1234
123-ABCD
12345678

REFERENCE REVIEW TESTS:

U72900XX2020PTC123456
U72900KA2020XYZ123456
U65990RJ2020PLN069274

ADDITIONAL TEST SCENARIOS:

- Lowercase input.
- Surrounding whitespace.
- Internal spaces.
- Mixed newline formats.
- Empty strings.
- Multiple blank lines.
- Duplicate identifiers.
- Duplicate identifiers with different casing.
- Multiple errors in one identifier.
- Leading zeros.
- Dynamic current year.
- Future year.
- Historical incorporation years.
- Unsupported Unicode.
- Extremely long lines.
- Thousands of identifiers.
- Search and filtering.
- Pagination.
- Clipboard operations.
- CSV escaping.
- Spreadsheet formula injection prevention.
- Responsive layouts.
- Keyboard navigation.
- Stale results after modifying input.

Test the exact decoded values and issue messages where appropriate.

Generate meaningful test coverage reports.

============================================================
28. DOCUMENTATION
============================================================

Create a professional README.md containing:

1. Project title.
2. Project description.
3. Problem statement.
4. Live demo link when available.
5. Features.
6. Screenshots captured from the actual working application.
7. Technology stack.
8. System architecture.
9. CIN format explanation.
10. LLPIN format explanation.
11. Validation rules.
12. Historical code handling.
13. Installation instructions.
14. Development commands.
15. Testing commands.
16. Deployment instructions.
17. Performance results.
18. Privacy considerations.
19. Known limitations.
20. Research references.
21. AI usage and development decisions.

Create docs/decisions.md explaining:

- Why React and TypeScript were selected.
- Why a frontend-only architecture was selected.
- Why regular expressions alone are insufficient.
- Why historical state codes require support.
- Why LLPIN details cannot be inferred.
- Why validation and MCA verification are different.
- Why reference warnings are necessary.
- Why leading zeros must be preserved.
- Why pagination is used.
- What alternatives were considered.
- Actual bugs discovered and how they were fixed.

Do not fabricate development decisions, bugs or research findings.

============================================================
29. AI CHAT SUBMISSION REQUIREMENTS
============================================================

The assessment requires complete, original AI conversations.

Create an ai-chats directory in the repository.

Do not generate fake conversation transcripts.

Do not reconstruct or summarize conversations and present them
as original chat exports.

Do not generate fake user messages.

Leave the directory ready for genuine exported Markdown files.

Remind me to export all actual conversations using the appropriate
chat-export functionality.

The assessment also requires a personal demonstration video.

Do not generate a scripted speech for me.

Provide only a short demonstration checklist explaining what I
should understand and demonstrate myself.

============================================================
30. DEVELOPMENT AND BUILD COMMANDS
============================================================

Provide working npm scripts for:

npm install

npm run dev

npm run build

npm run preview

npm run lint

npm run typecheck

npm run test

npm run test:coverage

npm run test:e2e

npm run format

Ensure npm run test can complete in non-interactive CI mode.

Configure GitHub Actions to install dependencies, check types,
run linting, run unit tests and build the production application.

Commit the appropriate dependency lockfile.

Ensure no secrets or unnecessary generated files are committed.

============================================================
31. QUALITY ASSURANCE AND VISUAL REVIEW
============================================================

After implementation:

1. Install dependencies.
2. Run TypeScript checks.
3. Run linting.
4. Run unit tests.
5. Run component tests.
6. Run end-to-end tests where available.
7. Build the production application.
8. Start the application locally.
9. Inspect the application in a real browser.
10. Test valid, invalid and mixed input.
11. Test empty input.
12. Test a large batch.
13. Test mobile viewport sizes.
14. Test all buttons.
15. Test CSV downloads.
16. Check browser console errors.
17. Check for horizontal overflow.
18. Check keyboard accessibility.
19. Review typography, spacing and alignment.
20. Fix all discovered implementation defects.

Capture screenshots at desktop and mobile sizes where browser
tooling is available.

Critically inspect the screenshots.

Refine the design if it appears generic, inconsistent, crowded,
unfinished or visually unbalanced.

Do not claim tests passed unless they were actually executed.

Report any verification step that could not be completed.

============================================================
32. DEPLOYMENT
============================================================

Prepare the application for public Vercel deployment.

Requirements:

- Production build must succeed.
- All assets must load correctly.
- Direct page refresh must work.
- No local-only dependencies.
- No broken links.
- No authentication requirement.
- No unnecessary environment variables.
- No console errors.
- No missing icons.
- No development placeholders.

Provide deployment instructions for Vercel.

Prepare the source code for a public GitHub repository.

If authorized GitHub and deployment integrations are available,
assist with publishing the repository and application.

Never invent a GitHub repository or deployment URL.

Only report actual URLs after successful publication.

============================================================
33. MANDATORY PRODUCT DISCLAIMER
============================================================

Display the following message in an unobtrusive but accessible
location:

"This tool validates identifier formats and decodes the information
they contain. Company registration and current legal status must
be verified through official MCA records."

The application must never claim:

- That a structurally valid identifier proves registration.
- That a company is currently active.
- That a company is financially trustworthy.
- That an LLPIN contains state or incorporation year.
- That the application is officially affiliated with MCA.
- That every historical reference code is known.

============================================================
34. FINAL ACCEPTANCE CRITERIA
============================================================

The project is complete when:

[ ] Users can paste multiple CINs and LLPINs.
[ ] CIN and LLPIN detection works correctly.
[ ] Exact validation errors are displayed.
[ ] Multiple independent errors are supported.
[ ] Listing status is decoded correctly.
[ ] State and historical aliases are supported.
[ ] Incorporation year is decoded correctly.
[ ] Company type is decoded correctly.
[ ] Registration number preserves leading zeros.
[ ] LLPIN limitations are accurately communicated.
[ ] Unknown reference codes receive review handling.
[ ] Duplicate detection works.
[ ] Input normalization works.
[ ] Sample data works.
[ ] Clear button works.
[ ] Search works.
[ ] Filters work.
[ ] CSV export works.
[ ] Identifier breakdown works.
[ ] Mobile layout works.
[ ] Desktop layout works.
[ ] Empty states are helpful.
[ ] Large batches are handled responsibly.
[ ] No silent input truncation occurs.
[ ] Validation is independent from the UI.
[ ] Automated tests are implemented.
[ ] TypeScript checks pass.
[ ] Production build succeeds.
[ ] README documentation is complete.
[ ] Research references are documented.
[ ] The ai-chats directory is prepared.
[ ] Deployment instructions are available.
[ ] Known limitations are disclosed.

============================================================
35. FINAL OUTPUT FROM THE CODING AGENT
============================================================

When implementation is complete, provide:

1. Summary of what was built.
2. Final folder structure.
3. Architecture explanation.
4. Important engineering decisions.
5. Validation rules implemented.
6. Historical edge cases supported.
7. Actual bugs discovered and corrected.
8. Commands to run locally.
9. Actual automated test results.
10. Actual production build results.
11. Actual performance measurements.
12. Browser and mobile testing results.
13. Deployment instructions.
14. Remaining limitations.
15. Features I should understand before my interview.
16. A short personal demonstration checklist.

Do not produce an interview speech or fabricated AI conversation.

============================================================
36. EXECUTION INSTRUCTIONS
============================================================

Begin by inspecting the workspace and preparing the implementation
plan.

Then implement the complete working application.

Write actual source code and create all necessary project files.

Do not stop after creating a plan.

Do not return only pseudocode, design suggestions or incomplete
components.

Do not leave TODO comments for mandatory functionality.

Do not create fake data verification services.

Do not overengineer the solution.

Prioritize:

1. Domain accuracy.
2. Detailed validation.
3. Clean architecture.
4. Exceptional UI/UX.
5. Responsive design.
6. Performance.
7. Automated testing.
8. Maintainability.
9. Honest documentation.
10. Production readiness.

Approach this as a real product being prepared for professional
users and a technical engineering interview.

Start building now.
```

## How to use this master prompt effectively

Since **AI steering carries 35 marks**, I recommend using the master prompt as your initial specification and then conducting separate review rounds based on the generated application.

### Prompt 2 — Technical review

```text
Act as a senior software architect reviewing this project.

Inspect the entire codebase and critically evaluate the architecture,
validation logic, maintainability, reference data accuracy and
performance.

Identify actual defects, incorrect assumptions, unnecessary
dependencies and missing edge cases.

For every defect, explain how to reproduce it and the expected
behaviour.

Create failing regression tests for confirmed defects, implement
the fixes and rerun the tests.

Do not change working functionality unnecessarily.
```

### Prompt 3 — UI/UX improvement

```text
Act as a senior product designer specializing in fintech and
corporate compliance applications.

Open the running application in a browser and inspect its actual
desktop and mobile appearance.

Critically review typography, alignment, spacing, colour contrast,
visual hierarchy, empty states, buttons, tables and mobile layouts.

Identify anything that looks generic, unfinished or difficult to use.

Improve the interface to a production-quality standard suitable
for FileSure's professional customers.

Preserve all existing functionality.

Capture and inspect the updated desktop and mobile screenshots.
```

### Prompt 4 — Adversarial testing

```text
Act as an independent QA engineer evaluating this application
for a competitive engineering assessment.

Try to break the CIN and LLPIN validation logic using historical
identifiers, malformed input, ambiguous identifiers, multiple errors,
Unicode characters, duplicate rows, extremely long lines, leading
zeros and large datasets.

Test 10,000 identifiers and measure the actual processing time.

Identify false positives and false negatives.

Compare expected results against actual results.

Fix confirmed defects, add regression tests and provide an honest
test report.
```

### Prompt 5 — Final submission audit

```text
Review this project against the original FileSure assignment.

Evaluate it strictly using:

AI steering: 35
System architecture: 20
Functionality: 20
Presentation: 15
Design: 10

Identify missing requirements and weaknesses.

Do not award marks for evidence that has not been provided,
especially AI conversation exports and the personal demonstration
video.

Fix remaining implementation defects, verify the production build,
review the README and prepare the project for GitHub and Vercel
deployment.

Provide a final submission checklist.
```

**Important:** Save this conversation as well as every subsequent development conversation using genuine Markdown exports. FileSure explicitly requires these, and our research conversation already contains a real example of AI making an incomplete state-code mapping and discovering the issue through further investigation.

## You — Dec 29, 2026, 5:37 PM

1. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.   give me the prompt to ask the codex to do the above task like adding the Ai chat

## ChatGPT — Dec 29, 2026, 5:37 PM

Copy and paste this prompt into **Codex** to prepare and add your original AI conversation exports to your GitHub repository.

```text
I need to complete the mandatory AI conversation submission
requirement for my FileSure CIN & LLPIN Checker assignment.

The evaluator requires every AI conversation used during the
development of this project to be submitted in its original,
complete and unedited Markdown format.

Please perform the following tasks:

1. Inspect my existing project repository.

2. Create a folder named "ai-chats" in the root directory
   of the repository if it does not already exist.

3. Check whether the current environment provides access to
   original Codex conversation history or an official chat
   export functionality.

4. If original conversation export is supported, export all
   conversations related to this project into separate
   Markdown (.md) files inside the ai-chats folder.

5. Preserve the original conversation exactly, including:
   - All my prompts and messages.
   - All AI responses.
   - Follow-up instructions.
   - Corrections and feedback.
   - Technical discussions.
   - Research discussions.
   - Debugging conversations.
   - Original code blocks.
   - Available tool interactions.
   - Original chronological order.

6. Do not rewrite, summarize, reconstruct, fabricate or
   artificially generate any conversation.

7. If you cannot directly access or export the original
   conversation history, clearly inform me and provide the
   exact manual export procedure.

8. If I provide exported Markdown files, organize them inside
   the ai-chats directory without modifying their contents.

9. Use descriptive filenames based on the actual conversations,
   such as:

   ai-chats/
   ├── 01-project-research.md
   ├── 02-project-planning.md
   ├── 03-application-development.md
   ├── 04-ui-ux-improvements.md
   ├── 05-debugging-and-testing.md
   ├── 06-deployment.md
   └── README.md

   Only create conversation files for genuine, available exports.
   Do not split a single conversation into multiple artificial
   conversations or create placeholder transcripts.

10. Create an ai-chats/README.md containing:
    - Purpose of the AI chats directory.
    - AI tools used during development.
    - Index of available exported conversations.
    - Links to the original Markdown files.
    - Original conversation share links when I provide them.

11. Verify that every exported file:
    - Has a .md extension.
    - Is readable in GitHub Markdown.
    - Contains both user prompts and AI responses.
    - Is not empty.
    - Contains complete user messages.
    - Has no obvious truncation.
    - Preserves the original conversation content.

12. Check for accidentally exposed passwords, API keys,
    credentials, tokens or unrelated sensitive information
    before publishing.

    If sensitive information is detected, inform me before
    publishing. Do not silently edit the original transcripts.

13. Update the main project README.md with a section titled
    "AI-Assisted Development" and include a relative link
    to the ai-chats folder.

14. Ensure the ai-chats directory and its Markdown files are
    not excluded by .gitignore.

15. After verifying the genuine exported files and confirming
    they are appropriate for public submission, stage, commit
    and push the relevant changes to my existing GitHub
    repository.

    Commit message:

    "docs: add original AI conversation exports for FileSure assessment"

16. Provide a final report containing:
    - Number of original conversations added.
    - Names of exported Markdown files.
    - Verification results.
    - Missing conversations, if any.
    - GitHub repository URL.
    - Direct GitHub link to the ai-chats folder.
    - Git commit hash.
    - Any remaining manual steps.

IMPORTANT:

The evaluator explicitly prohibits AI-generated reconstructions
of conversations.

Only use original exported conversation history.

Do not generate fake AI chats under any circumstances.
Do not claim that conversations were exported or verified
unless those actions actually succeeded.
```

## What you need to do for this ChatGPT conversation

Codex may not have access to your ChatGPT conversation history. In that case:

1. Install a trusted ChatGPT-to-Markdown export browser extension.
2. Open this entire conversation.
3. Export the complete conversation as Markdown.
4. Rename the exported file to `01-chatgpt-project-research-and-planning.md`.
5. Place it inside your project's `ai-chats` folder.
6. Generate a ChatGPT share link using the **Share** button.
7. Provide the share link to Codex to include in the README.

Your final repository should look something like this:

```text
cin-decode/
├── ai-chats/
│   ├── 01-chatgpt-project-research-and-planning.md
│   ├── 02-codex-development.md
│   ├── 03-codex-testing.md
│   └── README.md
├── src/
├── public/
├── tests/
├── package.json
└── README.md
```

**Important:** If you completed all your Codex development in a single conversation, export it as one complete Markdown file. There is no requirement to create multiple artificial chat files. Authenticity is more important than the number of files.

---

*Exported by GPT Exporter*

[danbenba.dev](https://danbenba.dev)