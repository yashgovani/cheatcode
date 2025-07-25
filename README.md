# CheatCode - Coding Platform

A modern coding platform built with Next.js, Tailwind CSS, and shadcn/ui components. This platform provides an intuitive interface for solving coding problems with a split-panel layout similar to popular coding platforms.

## Features

### 🎯 Core Features
- **Split Panel Layout**: Problem description on the left, code editor on the right
- **Resizable Panels**: Adjust the layout to your preference
- **Problem List Sidebar**: Browse through available problems
- **Real-time Test Results**: See test case results immediately
- **Code Execution Simulation**: Mock code execution with realistic feedback
- **Theme Support**: Dark/Light mode toggle with system preference detection

### 🎨 UI Components
- **Modern Design**: Clean, professional interface using shadcn/ui
- **Responsive Layout**: Works on different screen sizes
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Smooth Animations**: Subtle transitions and interactions

### 📋 Problem Features
- **Difficulty Levels**: Easy, Medium, Hard problems with color coding
- **Problem Statistics**: Acceptance rate, submission count, likes/dislikes
- **Examples**: Clear input/output examples with explanations
- **Constraints**: Problem constraints and limitations
- **Tags**: Categorized problem tags (Array, Hash Table, etc.)

### 💻 Code Editor Features
- **Syntax Highlighting**: Enhanced code editing experience
- **Language Selection**: Support for multiple programming languages
- **Code Persistence**: Code is maintained while switching between problems
- **Reset Functionality**: Quickly reset code to initial state

### 🧪 Testing Features
- **Test Case Visualization**: Clear display of test inputs, outputs, and results
- **Success/Failure Indicators**: Visual feedback for test results
- **Performance Metrics**: Runtime and memory usage display
- **Submission Workflow**: Complete submission process with feedback

## Technology Stack

### Frontend Framework
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework

### UI Components
- **shadcn/ui**: High-quality, customizable React components
- **Lucide React**: Beautiful SVG icons
- **Radix UI**: Unstyled, accessible components (via shadcn/ui)

### Development Tools
- **ESLint**: Code linting and formatting
- **PostCSS**: CSS processing
- **class-variance-authority**: Component variant management

## Component Architecture

### Main Components
- `CodingPlatform`: Main coding interface with problem and editor
- `CodingPlatformLayout`: Layout wrapper with problem list sidebar
- `Header`: Top navigation with user info and theme toggle
- `ProblemList`: Sidebar showing available problems
- `CodeEditor`: Enhanced textarea for code editing
- `TestResults`: Display test case results
- `ProblemStats`: Show problem statistics and metadata

### UI Components
- Button, Card, Badge, Input, Textarea: Basic UI primitives
- ResizablePanel: Draggable panel layout system
- ThemeProvider: Theme management and persistence

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd cheatcode

# Install dependencies
npm install

# Start development server
npm run dev
```

### Development
```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Project Structure

```
cheatcode/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with Tailwind
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── resizable.tsx
│   │   ├── code-editor.tsx
│   │   ├── problem-list.tsx
│   │   ├── theme-toggle.tsx
│   │   └── platform-components.tsx
│   ├── CodingPlatform.tsx     # Main coding interface
│   ├── CodingPlatformLayout.tsx # Layout with sidebar
│   └── theme-provider.tsx     # Theme context provider
├── lib/
│   └── utils.ts           # Utility functions
└── public/                # Static assets
```

## Features in Detail

### Problem Management
- **Problem Selection**: Click on problems in the sidebar to switch
- **Problem Status**: Visual indicators for solved, attempted, and locked problems
- **Filtering**: Easy browsing through categorized problems
- **Statistics**: Real-time statistics for each problem

### Code Editing
- **Multi-language Support**: JavaScript, Python, Java, C++ (UI ready)
- **Code Templates**: Starting templates for each problem
- **Syntax Assistance**: Enhanced editing experience
- **Auto-save**: Code persists across sessions (ready for implementation)

### Test Execution
- **Instant Feedback**: See results immediately after running code
- **Detailed Results**: Input, expected output, actual output comparison
- **Performance Metrics**: Runtime and memory usage simulation
- **Success Celebration**: Visual feedback for successful submissions

## Customization

### Theming
The platform supports light/dark themes with system preference detection. Themes can be customized by modifying the CSS variables in `globals.css`.

### Adding Problems
Problems are currently hardcoded but can be easily moved to a database or API. The problem interface supports:
- Problem metadata (title, difficulty, tags)
- Description and examples
- Test cases and constraints
- Statistics and user progress

### Language Support
The UI supports multiple programming languages. To add new languages:
1. Add language option to the language selector
2. Update code templates
3. Implement language-specific syntax highlighting

## Future Enhancements

### Short Term
- [ ] Actual code execution backend
- [ ] User authentication and profiles
- [ ] Problem submission and evaluation
- [ ] Progress tracking and statistics
- [ ] Code syntax highlighting with Monaco Editor

### Long Term
- [ ] Real-time collaborative coding
- [ ] Contest and competition features
- [ ] Advanced analytics and insights
- [ ] Mobile app support
- [ ] Integration with external judges
- [ ] Community features (discussions, solutions)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- shadcn/ui for the excellent component library
- Next.js team for the amazing React framework
- Tailwind CSS for the utility-first CSS approach
- Radix UI for accessible component primitives
