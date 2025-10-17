# Dynamic Data Table Manager

A responsive and dynamic data table manager built with Next.js 14, Redux Toolkit, and Material UI. Features include data management, CSV import/export, dynamic columns, inline editing, and theme switching.

## Features are as mentioned...!

### Core Features
- **Table View**: Display data with sortable columns (Name, Email, Age, Role)
- **Global Search**: Filter across all fields with real-time results
- **Pagination**: Client-side pagination with 10 rows per page
- **Dynamic Columns**: Add custom fields and show/hide columns
- **CSV Import/Export**: Upload CSV files and export visible data
- **Persistence**: Column visibility saved using Redux Persist

### Bonus Features
- **Inline Editing**: Double-click to edit fields with validation
- **Row Actions**: Edit and delete with confirmation modals
- **Theme Toggle**: Light/dark mode with Material UI theming
- **Responsive Design**: Adapts to all screen sizes
- **Drag & Drop**: CSV file upload with drag-and-drop interface

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Redux Toolkit** for state management
- **Material UI (MUI v5)** for UI components
- **Tailwind CSS** for utility styling
- **React Hook Form** for form management
- **PapaParse** for CSV parsing
- **FileSaver.js** for file export
- **Redux Persist** for data persistence

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CSVImportModal.tsx
│   ├── DataTable.tsx
│   ├── DeleteConfirmDialog.tsx
│   ├── EditableCell.tsx
│   ├── ManageColumnsModal.tsx
│   ├── TableControls.tsx
│   └── ThemeProvider.tsx
├── features/
│   ├── table/
│   │   ├── tableSlice.ts
│   │   └── types.ts
│   └── theme/
│       └── themeSlice.ts
├── store/
│   └── index.ts
└── utils/
    ├── csvUtils.ts
    └── tableUtils.ts
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) or as mentioned in terminal

## Usage Guide

### Basic Operations
1. **Search**: Use the search bar to filter data across all columns
2. **Sort**: Click column headers to sort data (ascending/descending)
3. **Paginate**: Use pagination controls at the bottom

### Column Management
1. Click the column icon in the toolbar
2. Toggle column visibility with checkboxes
3. Add new columns with custom names and types
4. Changes are automatically saved

### CSV Operations
1. **Import**: Click upload icon, drag & drop or browse for CSV files
2. **Export**: Click download icon to export visible data as CSV
3. Only visible columns are included in exports

### Inline Editing
1. Click the edit icon on any row
2. Fields become editable with validation
3. Save or cancel changes using the action buttons
4. Age must be numeric, email must be valid format

### Theme Toggle
- Click the theme icon to switch between light and dark modes
- Preference is automatically saved

## Configuration

### Default Data
The application comes with sample data. You can modify the default data in:
```typescript
src/features/table/tableSlice.ts
```

### Adding New Column Types
To add new column types, update:
```typescript
src/features/table/types.ts
src/components/EditableCell.tsx
```

### Styling Customization
- Material UI theme: `src/components/ThemeProvider.tsx`
- Tailwind utilities: `tailwind.config.js`
- Global styles: `src/app/globals.css`

## CSV Format

Expected CSV format:
```csv
name,email,age,role
John Doe,john@example.com,30,Developer
Jane Smith,jane@example.com,25,Designer
```

Additional columns are preserved and can be managed through the column manager.

## Build & Deploy

### Build for production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
npx vercel
```

## License

This project is licensed under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## Thank You