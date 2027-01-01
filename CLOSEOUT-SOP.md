# 90-day record close-out SOP — superseded draft

**Superseded · 1 January 2027 · Original working draft dated 14 December 2026**

> **Status:** This document is retained as a record of the planning process, not as current instructions. The final observation period was October 1–December 31 inclusive (92 calendar days), not 90 days. The project has entered its bounded reconciliation and publication closeout. The draft schedule, proposed wording and unchecked checklist below are historical.
>
> For the authoritative final record, see the [Method and evidence rules](https://abdymok.github.io/40/method/), [31 December open items and closeout](https://abdymok.github.io/40/articles/open-items-2026-12-31.html), and [publication changes](https://abdymok.github.io/40/articles/changes.html).

This document sets out the proposed procedure for closing the October 1–December 31, 2026 observation window. It is a working SOP and will be refined as the close-out approaches. It does not itself close the record or authorize changes to the project pages.

## 1. Purpose

The three-month observation window will end on December 31, 2026. The work produced during that period will remain publicly accessible as a set of connected, inspectable records.

The close-out is an editorial and documentary transition, not the removal or retirement of the work.

The governing principle is:

> The window has closed. The record remains open to inspection.

## 2. Scope

The close-out covers the connected projects presented through the collection:

- **The Ladder** — the fatality-register presentation.
- **The Black Square** — the visual experiment derived from the documentary record.
- **Kyiv, Interrupted** — the project recording interruptions and intervals.
- **The chronology** — the principal dated account of damage to critical infrastructure, civilian fatalities and Kyiv air alerts.

The projects share documentary foundations but are distinct works. Their individual presentation, methods, evidence and limitations must remain legible.

The collection page and all four project pages are to remain accessible through working links. The close-out must not turn those links into dead ends, screenshots or static substitutes.

## 3. Editorial status after December 31

After the observation window closes:

1. The four projects remain online and linked from the collection.
2. Each project page receives a concise closure notice near the top of the page.
3. The notice identifies the period as October 1–December 31, 2026.
4. Pages no longer present the period as a live or continuing observation window.
5. Existing project identities, visual languages, navigation, source links and explanatory material are preserved unless a specific correction is required.
6. The collection page explains that the four projects form part of one completed 90-day observation period.

The closure notice should be consistent across the four pages. Minor grammatical adaptation is acceptable where page structure requires it, but the meaning must not change.

### Proposed standard closure notice

**The 90-day window is closed.**

This page forms part of a record covering October 1–December 31, 2026. The observation period has ended. The material remains available as a permanent record and is no longer updated as a live account.

The notice should be plain editorial text, not a warning banner, modal, badge, countdown or promotional element. Place it immediately below the title or introductory line, subject to the existing page structure.

### Collection-page wording

The collection page should state that the four projects document one closed 90-day observation period, October 1–December 31, 2026. It should retain the four active links and a short, accurate description of each project.

The collection page should not imply that all four projects are interchangeable or that each contains the same data.

## 4. Data close-out schedule

The planned schedule is:

| Date | Stage | Purpose |
|---|---|---|
| Friday, December 18 | First major update | Incorporate and reconcile the next verified batch of observations and revisions. |
| Friday, December 25 | Second major update | Incorporate the final substantive batch and prepare the intended closing datasets. |
| December 30–31 | Final verification | Audit the files, page links, displayed totals, dates, deployments and closing snapshot. |

The dates are checkpoints, not a reason to include unsupported or insufficiently verified material. If a source cannot be reconciled, preserve its unresolved status and document the reason.

## 5. Data and version control

Before each major update:

- Identify the authoritative source file for each dataset.
- Record the current branch and commit for each repository involved.
- Record file names, schema or version identifiers, date coverage, record counts and SHA-256 hashes.
- Check for duplicate identifiers and malformed or incomplete records.
- Confirm that each included record has the required source and provenance fields.
- Preserve the distinction between an incident date, a report date, a revision date and the date on which a record was entered.
- Keep monthly observation datasets distinct where the existing data model requires that separation.
- Do not silently replace or rewrite historical source material.

After each update:

- Regenerate derived files from their canonical source rather than editing exports by hand.
- Compare canonical files with copies used by the live project pages.
- Record the commit that contains the update.
- Run the repository's relevant validation scripts.
- Check the resulting deployment before describing the update as live.

The precise inventory of canonical JSON files, derived exports and deployed copies must be confirmed and recorded before the December 18 update. Do not rely on remembered file names or an old export as proof that a file is current.

## 6. Fatality accounting

Fatality accounting must remain distinct from observation counts and other project measures.

For the fatality register:

- Reconcile incident-level records against their supporting sources.
- Check incident identifiers, source identifiers, duplicate deaths and revision history.
- Preserve civilian inclusion, exclusion and indeterminate decisions with their evidence.
- Distinguish the register's documented total from any public dashboard minimum or other published subtotal.
- Explain differences between datasets when their membership or accounting rules differ.
- Do not force totals to agree by adding residual estimates or unsupported deaths.
- Keep unresolved reports visible in the audit trail without treating them as confirmed fatalities.
- Record corrections and changes in classification explicitly.

The final report must state what each published total counts. A raw arithmetic difference between two datasets is not, by itself, a list of individually identified missing deaths.

## 7. Final verification checklist

The final verification should be performed against the intended closing commit, not against a working copy or an earlier snapshot.

### Data integrity

- [ ] All in-scope JSON files are identified.
- [ ] File versions, date coverage, record counts and hashes are recorded.
- [ ] JSON parses successfully.
- [ ] Schema and required-field checks pass.
- [ ] Identifiers are unique where required.
- [ ] Cross-file references resolve.
- [ ] Derived CSV, daily totals and other exports match their canonical sources.
- [ ] Fatality totals and their definitions are reconciled and documented.
- [ ] Unresolved cases and known limitations are listed.

### Editorial and page integrity

- [ ] The Ladder remains accessible through its intended link.
- [ ] The Black Square remains accessible through its intended link.
- [ ] Kyiv, Interrupted remains accessible through its intended link.
- [ ] The chronology remains accessible through its intended link.
- [ ] All four pages carry the agreed closure notice.
- [ ] The notice gives the correct period: October 1–December 31, 2026.
- [ ] The collection page retains all four active links.
- [ ] Descriptions of the projects are accurate and distinguish their purposes.
- [ ] Source links, navigation and page anchors work.
- [ ] No live wording, counters or date labels falsely imply that the observation window is continuing.
- [ ] Existing visual identities and layouts have not been needlessly redesigned.

### Publication and preservation

- [ ] Relevant validation workflows pass.
- [ ] The intended closing commit is identified.
- [ ] Deployed pages are checked after publication.
- [ ] Canonical and deployed data files are compared.
- [ ] Final file hashes and record counts are recorded.
- [ ] The close-out note identifies known limitations and unresolved items.
- [ ] A dated closing snapshot or release is created where appropriate.
- [ ] The closing record can be inspected without depending on a live dashboard or a transient working branch.

## 8. Corrections after closure

Closure does not mean that errors must be left uncorrected.

After December 31, routine additions to the observation window stop. A material error may still be corrected where evidence warrants it.

Every post-closure correction must:

1. Identify the affected page, dataset or record.
2. State what was wrong and what has changed.
3. Cite or preserve the evidence supporting the correction.
4. Record the correction date and the commit containing it.
5. Preserve enough revision history to make the change inspectable.
6. Avoid presenting a later correction as if it had been part of the original December 31 snapshot.

New events after December 31 belong to a subsequent record or project, not to an extension of this 90-day window.

## 9. Closing record

The final close-out note should record:

- the exact observation period;
- the final commit or release for each canonical repository;
- the names, versions, counts and SHA-256 hashes of the closing JSON files;
- the final published totals and what each total represents;
- validation results;
- deployed page and data locations;
- known limitations and unresolved cases;
- any post-close corrections made before sign-off.

The immutable December 31 snapshot should be distinguishable from later corrected working copies. Where later corrections are necessary, retain the closing snapshot and publish the correction history alongside it.

## 10. Working status of this SOP

This is an initial working draft prepared on December 14, 2026. The file inventory, exact repository locations, validation commands, closure wording and publication sequence remain subject to review.

Refine this document as the December 18 and December 25 updates expose practical requirements. Do not treat an unchecked item as complete merely because it appears in this SOP.

The record is closed by an explicit, documented sign-off after final verification, not simply by the arrival of December 31.
