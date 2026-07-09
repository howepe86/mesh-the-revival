import { useState } from 'react';
import { GenderPreferenceScreen } from './GenderPreferenceScreen';
import { ChevronLeft } from 'lucide-react';

/**
 * Demo/Example usage of the GenderPreferenceScreen component
 * This shows how to integrate it into your onboarding flow or settings
 */
export function GenderPreferenceDemo() {
  const [selectedGenders, setSelectedGenders] = useState<string[]>([]);
  const [showDemo, setShowDemo] = useState(false);

  if (!showDemo) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-[#FAFAFA] p-6">
        <h2 className="mb-4 text-center">Gender Preference Component Demo</h2>
        <p className="text-sm text-muted-foreground mb-6 text-center max-w-md">
          Click the button below to see the iOS-style gender preference selection screen
        </p>
        <button
          onClick={() => setShowDemo(true)}
          className="px-6 py-3 bg-[#6B9D96] text-white rounded-full hover:bg-[#7FCCC1] transition-colors"
        >
          View Demo
        </button>
        
        <div className="mt-8 p-4 bg-white rounded-2xl border border-[#E5E5E5] max-w-md">
          <h3 className="text-sm mb-2">Usage Example:</h3>
          <pre className="text-xs bg-secondary p-3 rounded-lg overflow-x-auto">
{`<GenderPreferenceScreen
  title="Who are you open to meeting?"
  subtitle="Choose all that apply."
  selectedOptions={selectedGenders}
  onSelectionChange={setSelectedGenders}
  onContinue={handleContinue}
/>`}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full relative">
      {/* Back button overlay for demo */}
      <button
        onClick={() => setShowDemo(false)}
        className="absolute top-4 left-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-secondary transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <GenderPreferenceScreen
        selectedOptions={selectedGenders}
        onSelectionChange={(selected) => {
          setSelectedGenders(selected);
          console.log('Selected genders:', selected);
        }}
        onContinue={() => {
          console.log('Continue with selections:', selectedGenders);
          alert(`Selected: ${selectedGenders.join(', ')}`);
        }}
      />
    </div>
  );
}
