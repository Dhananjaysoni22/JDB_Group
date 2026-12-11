import { useState } from 'react';
import { ContactDetailsAndFormSection } from '../components/sections/ContactDetailsAndFormSection';
import { ContactHeroSection } from '../components/sections/ContactHeroSection';
import { OfficeMapSection } from '../components/sections/OfficeMapSection';

export function ContactPage() {
  const [prefillTopic, setPrefillTopic] = useState(null);

  const handleSelectIntent = (topicValue) => {
    setPrefillTopic({ value: topicValue, nonce: Date.now() });
  };

  return (
    <>
      <ContactHeroSection onSelectIntent={handleSelectIntent} />
      <ContactDetailsAndFormSection prefillTopic={prefillTopic} />
      <OfficeMapSection />
    </>
  );
}
