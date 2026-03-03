# Contributing to SmartHire AI

Thank you for your interest in contributing to SmartHire AI!

## Development Setup

1. Fork the repository
2. Clone your fork
3. Install dependencies (see QUICKSTART.md)
4. Create a feature branch
5. Make your changes
6. Test thoroughly
7. Submit a pull request

## Code Style

- Use meaningful variable names
- Add comments for complex logic
- Follow existing code patterns
- Keep functions small and focused

## Adding New Skills

To add skills to the dictionary:

1. Edit `server/utils/parser.js`
2. Add skills to the `skillDictionary` array
3. Update `server/routes/match.js` with the same skills
4. Keep skills lowercase
5. Test with sample resumes

## Testing Your Changes

```bash
# Start the application
npm run dev

# Test with various resumes
# Test with different job descriptions
# Verify match scores are accurate
```

## Pull Request Guidelines

- Provide clear description of changes
- Reference any related issues
- Ensure CI pipeline passes
- Update documentation if needed

## Reporting Issues

- Use GitHub Issues
- Provide clear reproduction steps
- Include error messages
- Describe expected vs actual behavior

## Feature Requests

We welcome feature requests! Please:
- Check existing issues first
- Describe the use case
- Explain the expected benefit
- Consider implementation complexity
