export interface Template {
  id:      string
  label:   string
  content: string
}

export const TEMPLATES: Template[] = [
  {
    id:    "blank",
    label: "Blank",
    content: "",
  },
  {
    id:    "readme",
    label: "README",
    content: `# Project Name

Short description of the project.

## Tech Stack
- React 18
- TypeScript
- Tailwind CSS

## Features
- Feature 1
- Feature 2
- Feature 3

## Getting Started

\`\`\`bash
git clone https://github.com/username/repo.git
cd repo
npm install
npm run dev
\`\`\`

## License

MIT`,
  },
  {
    id:    "article",
    label: "Article",
    content: `# Article Title

> A short introduction or quote that captures the article.

## Introduction

Write your introduction here. Explain what the reader will learn.

## Section 1

Content for section 1.

### Subsection

More detail here.

## Section 2

Content for section 2.

\`\`\`typescript
// Code example
const greeting = (name: string): string => {
  return \`Hello, \${name}!\`
}
\`\`\`

## Conclusion

Wrap up your article here.

---

*Written by Author — Date*`,
  },
  {
    id:    "todo",
    label: "Todo List",
    content: `# Todo List

## Today
- [ ] Task 1
- [ ] Task 2
- [ ] Task 3

## This Week
- [ ] Task A
- [ ] Task B

## Done
- [x] Completed task 1
- [x] Completed task 2

---
*Last updated: ${new Date().toLocaleDateString("en-US")}*`,
  },
  {
    id:    "notes",
    label: "Notes",
    content: `# Meeting Notes

**Date:** ${new Date().toLocaleDateString("en-US")}
**Attendees:** Person 1, Person 2

---

## Agenda
1. Topic 1
2. Topic 2
3. Topic 3

## Discussion

### Topic 1
Notes about topic 1.

### Topic 2
Notes about topic 2.

## Action Items
| Task | Owner | Deadline |
|------|-------|----------|
| Task 1 | Person 1 | Next Monday |
| Task 2 | Person 2 | End of week |

## Next Meeting
Date: TBD`,
  },
]