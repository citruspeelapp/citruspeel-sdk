# Contributing to CitrusPeel SDK

Thank you for your interest in contributing to the CitrusPeel SDK!

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Build the project: `npm run build`
4. Run tests: `npm test`

## Building

```bash
npm run build
```

## Testing

Create a `.env` file with your test credentials:

```
CITRUSPEEL_PROJECT_ID=your-project-id
CITRUSPEEL_API_KEY=cp_your-api-key
CITRUSPEEL_ENDPOINT=http://localhost:3001/graphql
```

Then run:

```bash
npm test
```

## Code Style

- Use TypeScript for all source files
- Follow existing code patterns
- Add JSDoc comments for public methods
- Keep functions focused and testable

## Pull Requests

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Ensure all tests pass
6. Submit a pull request with a clear description

## Questions?

Open an issue or reach out to the maintainers.