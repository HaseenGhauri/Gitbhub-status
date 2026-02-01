# Contributing to GitHub Status Monitor

First off, thank you for considering contributing to GitHub Status Monitor! It's people like you that make this tool better for everyone.

## Code of Conduct

By participating in this project, you are expected to uphold our standards of respectful and inclusive behavior. Please be kind and considerate in all interactions.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples** (screenshots, code snippets)
- **Describe the behavior you observed** and what you expected to see
- **Include details about your environment** (browser, OS, screen size)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description** of the suggested enhancement
- **Explain why this enhancement would be useful**
- **List any similar features** in other applications if applicable

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following the coding standards below
3. **Test your changes** in multiple browsers if possible
4. **Update documentation** if you're adding new features
5. **Write clear commit messages** describing what you changed and why
6. **Submit a pull request** with a clear description

## Coding Standards

### HTML

- Use semantic HTML5 elements
- Maintain proper indentation (2 spaces)
- Keep attributes in a logical order
- Use meaningful ID and class names

### CSS

- Follow the existing CSS structure
- Use CSS custom properties for colors and repeated values
- Keep selectors specific but not overly complex
- Comment complex or non-obvious styles
- Maintain alphabetical order for properties when practical
- Use animations judiciously

### JavaScript

- Write ES6+ code
- Use meaningful variable and function names
- Add comments for complex logic
- Handle errors gracefully
- Avoid global variables when possible
- Keep functions focused and single-purpose

### Code Style Example

```javascript
// Good
async function fetchGitHubStatus() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Failed to fetch status:', error);
        throw error;
    }
}

// Less Good
async function getStatus() {
    return await fetch(url).then(r => r.json());
}
```

## Development Process

1. **Set up your environment**
   ```bash
   git clone https://github.com/yourusername/github-status-monitor.git
   cd github-status-monitor
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes and test**
   - Open `github-status.html` in your browser
   - Test in multiple browsers if possible
   - Verify responsive design on different screen sizes

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add feature: brief description"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**

## Commit Message Guidelines

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters or less
- Reference issues and pull requests when relevant

### Examples

```
Add status filtering by service type

- Implement dropdown filter
- Add filter state management
- Update UI to show filtered results

Fixes #123
```

## Testing Checklist

Before submitting a PR, verify:

- [ ] Code follows the project's style guidelines
- [ ] Changes work in Chrome, Firefox, and Safari
- [ ] Responsive design works on mobile devices
- [ ] No console errors or warnings
- [ ] Documentation is updated if needed
- [ ] Animations are smooth and not janky
- [ ] API calls handle errors gracefully

## Feature Ideas

Looking for something to work on? Here are some ideas:

- **Historical tracking**: Store and display status history
- **Notifications**: Alert users when status changes
- **Themes**: Add light mode or custom theme support
- **Accessibility**: Improve screen reader support
- **Performance**: Optimize animations and API calls
- **Export**: Allow users to export status reports
- **Filtering**: Add ability to filter by service type
- **Search**: Quick search for specific services

## Questions?

Feel free to open an issue with your question. We're here to help!

## Recognition

Contributors will be recognized in the README.md file. Thank you for making GitHub Status Monitor better!

---

**Happy Contributing! 🎉**