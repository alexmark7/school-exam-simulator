# PRO1 practice and full-length mocks

## Steps

- [x] Verify that the WEB1 mock grows to 40 questions without invalidating earlier attempts.
- [x] Build and validate the built-in PRO1 course with a 40-question mock and separate topic practice.
- [x] Remove the course-import route and controls from the learner app.
- [x] Verify the production build and both courses in Chromium under the GitHub Pages subpath.

## Implementation

Keep the 12 existing WEB1 generated pages and their original questions. Add 15 questions using the existing seeded assembler. Use the reconstructed exam's 60-minute practice target for the full-length mocks and label practice timing in the learner UI.

Use the semester Java notes to author original assessments with individual source references and explanations. Give sessions 5–14 most of the 40 mock questions. Keep separate, untimed topic drills with short refresher material. Make lambdas, streams, and Javadoc available in topic practice. Reuse the existing Java code, matrix, and categorisation renderers and graders.

Remove the browser import route, links, store mutation, and upload components. The CLI and domain validator continue to validate course bundles used during development.

After publishing, open the live URL in Chromium and verify both mocks and the removed route there as well.
