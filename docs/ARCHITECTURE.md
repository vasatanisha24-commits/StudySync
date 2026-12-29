# StudySync Technical Architecture

## Overview

StudySync is a student productivity application combining
academic planning, cloud synchronization and AI assistance.

## Application Layers

| Layer | Responsibility |
|---|---|
| Presentation | HTML, CSS and JavaScript interface |
| Scheduling | Task prioritization and study allocation |
| Authentication | Firebase Authentication |
| Persistence | Firebase Cloud Firestore |
| AI Integration | Serverless Gemini API endpoint |
| Deployment | Vercel |
| Quality Assurance | Node.js tests and GitHub Actions |

## Scheduling Algorithm

The scheduling engine considers:

- Task deadlines
- Task difficulty
- Remaining study duration
- Available daily study capacity
- Maximum session duration
- Weekend preferences

Tasks receive a priority score based on urgency,
difficulty and remaining workload.

The highest-scoring eligible task is selected for
each available study session.

## Scheduling Constraints

- Completed tasks are excluded.
- Expired tasks remain unscheduled.
- Daily study capacity limits allocated study minutes.
- Individual sessions respect the configured duration.
- Original task objects are not modified.
- The planning horizon is limited to 90 days.
- Session offsets include a configurable break, defaulting to ten minutes.

Breaks are represented in session offsets and are
not deducted from the study-minute capacity.

## Spaced Repetition

Successful flashcard reviews double the previous
review interval, up to a maximum of 60 days.

Unsuccessful reviews reset the interval to one day.

## Development Workflow

1. Install dependencies using npm ci.
2. Implement the required change.
3. Run npm test.
4. Run npm run build.
5. Review the changes before committing.
6. Push changes to GitHub.
7. Verify the continuous integration workflow.

## Security Considerations

- Keep Gemini API credentials on the server.
- Apply appropriate Firestore access rules.
- Validate requests before processing.
- Review dependency security reports regularly.
- Never commit private environment credentials.

## Future Improvements

- Advanced scheduling analytics
- Improved dependency security
- Offline study planning
- Collaborative study groups
- Personalized revision recommendations


## Calendar and Scheduling Consistency

- Deadline urgency uses whole calendar days.
- Invalid calendar deadlines are treated as unspecified.
- Daily study allocation cannot exceed 24 hours.
- Break duration is configurable from 0 to 60 minutes.
- Breaks are represented in offsets, outside study-minute capacity.
- Flashcard review intervals use whole calendar days.
- Scheduled and remaining minutes are verified against the original workload.
