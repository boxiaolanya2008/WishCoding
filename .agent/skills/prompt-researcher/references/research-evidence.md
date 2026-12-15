# Research Evidence Protocol

For every candidate, preserve the canonical URL and retrieval date. Verify the actual source content and separate source identity, publication date, last update, release date, and retrieval date. Search snippets are not evidence. Prefer official docs, original repositories, papers, and maintained source projects. Record unknown fields as unknown. Inspect licenses and compatibility claims at their source. Never present an inferred compatibility claim as tested.

## Evidence ladder

1. Primary source opened and content inspected.
2. Source identity established (author, organization, repository owner).
3. Dates separated: publication, last update, release, retrieval.
4. License read at source.
5. Compatibility either documented or tested.
6. Safety reviewed.
7. Unknowns recorded explicitly.

## Date semantics

| Date | Meaning | Common error |
|---|---|---|
| Published | First public release | Using repository creation date |
| Updated | Last meaningful edit | Using page render date |
| Released | Versioned artifact date | Confusing with announcement |
| Retrieved | When you accessed it | Using it as publication |

## Source identity

Evidence for authorship: visible byline, repository owner, commit author, organization page. A mirrored copy does not establish authorship. A fork does not establish ownership of upstream content.

## License rules

- Read the license file, not the repository description.
- Check whether the license covers the specific content.
- Absent license means unknown, not permissive.
- Record evidence URL for every license claim.

## Compatibility

- Documented: the provider states support.
- Tested: a recorded test exists with conditions.
- Unverified: neither; state it.

## Snippet rule

A search result is a pointer. Open the source. If the source cannot be opened, record the limitation instead of describing content you did not see.
