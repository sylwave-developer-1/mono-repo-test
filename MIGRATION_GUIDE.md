# Migration Guide: Using Common Components

This guide shows how to migrate from custom components to the new common components in the `@imagination/common` package.

## Available Common Components

### UI Components
- `Button` - Enhanced button with loading states, variants, and icons
- `Input` - Comprehensive input component with validation and icons
- `Modal` - Accessible modal with animations
- `Card` - Flexible card component with header/footer support
- `Checkbox` - Animated checkbox with variants
- `Icon` - Lucide icon wrapper with consistent sizing

### Utilities
- `formatters` - Date, number, text, and file formatting utilities
- `validators` - Form validation helpers and rules
- `helpers` - Common utility functions (debounce, throttle, etc.)
- `constants` - Shared constants and configuration

## Migration Examples

### 1. Replacing CustomButton with Button

**Before (CustomButton.jsx):**
```jsx
import CustomButton from './CustomButton';

<CustomButton
  title="Submit"
  iconName="Check"
  loading={isLoading}
  onClick={handleSubmit}
  className="w-full"
/>
```

**After (using common Button):**
```jsx
import { Button } from '@imagination/common';

<Button
  iconName="Check"
  loading={isLoading}
  onClick={handleSubmit}
  fullWidth
  variant="primary"
  gradient
>
  Submit
</Button>
```

### 2. Replacing CustomInputField with Input

**Before (CustomInputField.jsx):**
```jsx
import CustomInputField from './CustomInputField';

<CustomInputField
  label="Email"
  placeholder="Enter your email"
  value={email}
  onChange={handleEmailChange}
  leftIconName="Mail"
  error={emailError}
  isMandatory
/>
```

**After (using common Input):**
```jsx
import { Input } from '@imagination/common';

<Input
  label="Email"
  placeholder="Enter your email"
  value={email}
  onChange={handleEmailChange}
  leftIconName="Mail"
  error={emailError}
  required
  type="email"
/>
```

### 3. Using Card Component

**Before:**
```jsx
<div className="bg-white rounded-lg shadow-sm p-6">
  <h3 className="text-lg font-semibold text-gray-900 mb-4">Title</h3>
  <p>Content here</p>
</div>
```

**After:**
```jsx
import { Card } from '@imagination/common';

<Card title="Title" className="p-6">
  <p>Content here</p>
</Card>
```

### 4. Using Formatters and Validators

**Before:**
```jsx
// Manual date formatting
const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

// Manual validation
const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};
```

**After:**
```jsx
import { formatDate, isValidEmail } from '@imagination/common';

const formattedDate = formatDate(date, 'short');
const isEmailValid = isValidEmail(email);
```

## Benefits of Using Common Components

1. **Consistency** - All apps use the same UI patterns
2. **Maintainability** - Single source of truth for components
3. **Type Safety** - Full TypeScript support
4. **Accessibility** - Built-in accessibility features
5. **Animations** - Consistent motion design with Framer Motion
6. **Theming** - Easy theme customization through props
7. **Performance** - Optimized components with proper memoization

## Configuration-Based Theming

Both apps now use their specific configuration files:
- `sysDesignPrepConfig.json` - Orange theme for sys-design-prep
- `textStoryConfig.json` - Blue/purple theme for text-story

The common components automatically pick up the theme from the configuration when used with the landing page components.

## Step-by-Step Migration

1. **Install/Update Common Package**
   ```bash
   npm install @imagination/common
   ```

2. **Replace Imports**
   ```jsx
   // Old
   import CustomButton from './components/common/CustomButton';
   
   // New
   import { Button } from '@imagination/common';
   ```

3. **Update Component Usage**
   - Replace custom components with common equivalents
   - Update props to match new API
   - Remove custom styling in favor of component variants

4. **Test and Refine**
   - Test all functionality
   - Adjust styling as needed
   - Remove old custom components

## Common Component Props

### Button
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `loading`: boolean
- `disabled`: boolean
- `iconName`: Lucide icon name
- `iconPosition`: 'left' | 'right'
- `fullWidth`: boolean
- `gradient`: boolean

### Input
- `type`: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
- `multiline`: boolean
- `leftIconName`: Lucide icon name
- `rightIconName`: Lucide icon name
- `error`: string
- `helperText`: string
- `showLength`: boolean
- `required`: boolean

### Card
- `title`: string
- `subtitle`: string
- `variant`: 'default' | 'elevated' | 'outlined' | 'filled'
- `size`: 'sm' | 'md' | 'lg'
- `hover`: boolean
- `clickable`: boolean

This migration will make your codebase more maintainable and consistent across all applications.
