# Frappe AG-Grid Reconcillation Page

This project integrates AG-Grid with a Frappe custom page using React and TypeScript.

## Setup Instructions

### 1. File Structure
Copy the files to your Frappe app directory:

```
apps/eximsecure/
├── eximsecure/page/reconcillation/
│   ├── reconcillation.js
│   └── reconcillation.json
├── public/
│   ├── js/reconcillation/
│   │   ├── App.jsx
│   │   └── reconcillation.bundle.jsx
│   └── css/
│       └── ag-grid.css
├── package.json
└── webpack.config.js
```

### 2. Install Dependencies
```bash
cd apps/eximsecure
npm install
```

### 3. Build the Bundle
```bash
npm run build
```

### 4. Copy Files to Your Frappe App

**Page Files:**
- Copy `frappe-page-setup/page/reconcillation/reconcillation.js` to `apps/eximsecure/eximsecure/page/reconcillation/reconcillation.js`
- Update your `reconcillation.json` with the script path

**Public Files:**
- Copy `frappe-page-setup/public/js/reconcillation/App.jsx` to `apps/eximsecure/public/js/reconcillation/App.jsx`
- Copy `frappe-page-setup/public/js/reconcillation/reconcillation.bundle.jsx` to `apps/eximsecure/public/js/reconcillation/reconcillation.bundle.jsx`
- Copy `frappe-page-setup/public/css/ag-grid.css` to `apps/eximsecure/public/css/ag-grid.css`

**Build Files:**
- Copy `package.json` and `webpack.config.js` to your app root: `apps/eximsecure/`

### 5. Restart Frappe
```bash
bench restart
```

## Key Changes Made

### 1. CSS Loading Issue Fix
- Added proper CSS import in `reconcillation.js`
- Created dedicated `ag-grid.css` file with CDN imports
- Applied Frappe-compatible styling

### 2. React 18 Compatibility
- Updated to use `createRoot` instead of deprecated `render`
- Added proper error handling for React mounting

### 3. Component Improvements
- Added loading states
- Implemented proper grid callbacks (`onGridReady`, `onFirstDataRendered`)
- Added responsive design and proper sizing
- Included pagination and row selection

### 4. Error Handling
- Added try-catch blocks throughout the code
- Implemented graceful error messages
- Added loading indicators and user feedback

### 5. Build Configuration
- Created webpack configuration for proper bundling
- Added Babel for JSX transpilation
- Configured externals for Frappe dependencies

## Troubleshooting

### Issue: Grid Not Rendering

**Possible Causes:**
1. **CSS not loaded**: Ensure `ag-grid.css` is accessible and loaded
2. **Bundle not built**: Run `npm run build` after making changes
3. **React mounting issues**: Check browser console for errors

**Solutions:**
1. Verify file paths in `reconcillation.js`
2. Check console for JavaScript errors
3. Ensure all dependencies are installed
4. Clear browser cache

### Issue: "ag-grid-react not found"

**Solution:**
```bash
cd apps/eximsecure
npm install ag-grid-react ag-grid-community
npm run build
```

### Issue: Styling Problems

**Solution:**
1. Ensure CSS imports are working in `ag-grid.css`
2. Check that the ag-theme-alpine class is applied
3. Verify container dimensions are set properly

### Issue: Data Not Loading

**Solution:**
1. Check the `useEffect` in `App.jsx`
2. Verify `rowData` state is being updated
3. Check browser console for data-related errors

## Development Workflow

1. Make changes to React components
2. Run `npm run build` to create the bundle
3. Refresh the Frappe page to see changes
4. For development, use `npm run dev` for watch mode

## Production Deployment

1. Set `NODE_ENV=production`
2. Run `npm run build`
3. Ensure minified bundle is deployed
4. Test thoroughly in production environment

## Additional Features

The improved implementation includes:
- Refresh functionality
- Export placeholder
- Better error messages
- Responsive design
- Proper loading states
- Grid configuration options