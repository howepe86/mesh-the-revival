# Gender Preference Selection Component

## Overview
A clean, iOS-style selection screen for the Mesh app that allows users to select who they are open to meeting. This component features custom square checkboxes with rounded corners and follows Mesh's design system.

## Component: `GenderPreferenceScreen`

### Features
- ✅ iOS-style selection interface
- ✅ Custom square checkboxes with 8px corner radius
- ✅ Multiple selection support
- ✅ Mesh color palette integration (#6B9D96)
- ✅ 44pt minimum tap targets for accessibility
- ✅ Smooth transitions and active states
- ✅ Fully reusable and customizable
- ✅ Controlled and uncontrolled modes

### Usage

#### Basic Usage (Uncontrolled)
```tsx
import { GenderPreferenceScreen } from './components/GenderPreferenceScreen';

function MyComponent() {
  return (
    <GenderPreferenceScreen
      onSelectionChange={(selected) => {
        console.log('Selected options:', selected);
      }}
    />
  );
}
```

#### Advanced Usage (Controlled)
```tsx
import { useState } from 'react';
import { GenderPreferenceScreen } from './components/GenderPreferenceScreen';

function OnboardingFlow() {
  const [genderPreferences, setGenderPreferences] = useState<string[]>([]);

  const handleContinue = () => {
    // Save preferences and navigate to next screen
    console.log('User preferences:', genderPreferences);
    navigateToNextScreen();
  };

  return (
    <GenderPreferenceScreen
      title="Who are you open to meeting?"
      subtitle="Choose all that apply."
      selectedOptions={genderPreferences}
      onSelectionChange={setGenderPreferences}
      onContinue={handleContinue}
    />
  );
}
```

#### Custom Options
```tsx
const customOptions = [
  { id: 'option-1', label: 'Option One' },
  { id: 'option-2', label: 'Option Two' },
  { id: 'option-3', label: 'Option Three' },
];

<GenderPreferenceScreen
  title="Custom Preference Question"
  subtitle="Select your preferences"
  options={customOptions}
  onSelectionChange={handleChange}
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `"Who are you open to meeting?"` | Main heading text |
| `subtitle` | `string` | `"Choose all that apply."` | Subtitle/instruction text |
| `options` | `PreferenceOption[]` | Default gender options | Array of selectable options |
| `selectedOptions` | `string[]` | `undefined` | Controlled state for selections |
| `onSelectionChange` | `(selected: string[]) => void` | `undefined` | Callback when selection changes |
| `onBack` | `() => void` | `undefined` | Callback for back navigation |
| `onContinue` | `() => void` | `undefined` | Callback for continue button |

### PreferenceOption Interface
```tsx
interface PreferenceOption {
  id: string;      // Unique identifier
  label: string;   // Display text
}
```

### Default Options
```tsx
[
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'everyone', label: 'Everyone' },
  { id: 'prefer-not-to-say', label: 'Prefer not to say' },
]
```

## Design Specifications

### Checkboxes
- **Size**: 22px × 22px
- **Corner Radius**: 8px
- **Border Width**: 1.5px

#### Unselected State
- Fill: `#FFFFFF` (white)
- Border: `#C7C7CC` (iOS light gray)

#### Selected State
- Fill: `#6B9D96` (Mesh primary accent)
- Border: `#6B9D96`
- Checkmark: White, bold (stroke-width: 3)

### Typography
- **Title**: Default heading style (semibold)
- **Subtitle**: Small text, muted foreground
- **Options**: Regular weight, left-aligned

### Spacing
- **Horizontal Padding**: 24px (1.5rem / px-6)
- **Vertical Padding**: 12px (py-3)
- **Minimum Tap Target**: 44px
- **Dividers**: 1px solid #E5E5E5

### Colors (Mesh Palette)
- Primary: `#6B9D96`
- Primary Hover: `#7FCCC1`
- Background: `#FAFAFA`
- Divider: `#E5E5E5`
- Border: `#C7C7CC`

## Integration Examples

### Onboarding Flow
```tsx
function OnboardingStep3() {
  const [preferences, setPreferences] = useState<string[]>([]);
  const navigate = useNavigate();

  return (
    <GenderPreferenceScreen
      selectedOptions={preferences}
      onSelectionChange={setPreferences}
      onContinue={() => navigate('/onboarding/step-4')}
    />
  );
}
```

### Settings/Preferences Page
```tsx
function PreferencesSettings() {
  const [savedPreferences, setSavedPreferences] = useState<string[]>(['women']);

  const handleSave = (newPreferences: string[]) => {
    setSavedPreferences(newPreferences);
    // Save to backend/local storage
    savePreferences(newPreferences);
  };

  return (
    <GenderPreferenceScreen
      title="Update your preferences"
      subtitle="Who would you like to meet?"
      selectedOptions={savedPreferences}
      onSelectionChange={handleSave}
    />
  );
}
```

### Filter Screen
```tsx
function FilterOptions() {
  return (
    <GenderPreferenceScreen
      title="Filter by gender"
      subtitle="Show groups with:"
      options={[
        { id: 'all-men', label: 'All men' },
        { id: 'all-women', label: 'All women' },
        { id: 'mixed', label: 'Mixed groups' },
      ]}
      onSelectionChange={(selected) => {
        applyFilter({ gender: selected });
      }}
    />
  );
}
```

## Accessibility
- ✅ Minimum 44pt tap targets
- ✅ Clear visual feedback on selection
- ✅ Active states for touch interactions
- ✅ Semantic HTML structure
- ✅ Keyboard navigation support (via button elements)

## Browser Support
- iOS Safari 12+
- Chrome/Edge (latest)
- Firefox (latest)
- All modern mobile browsers

## Related Components
- `FilterBar` - For group filtering
- `HomeTab` - Main discovery interface
- `ProfileTab` - User profile settings

## Demo
To see the component in action, check out:
```tsx
import { GenderPreferenceDemo } from './components/GenderPreferenceDemo';
```

## File Location
- Component: `/components/GenderPreferenceScreen.tsx`
- Demo: `/components/GenderPreferenceDemo.tsx`
- Documentation: `/components/GENDER_PREFERENCE_README.md`
