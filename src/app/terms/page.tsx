import React from 'react';

const TermsPage = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
      <div className="prose lg:prose-xl">
        <p>This is a placeholder for the Terms of Service page. The full legal text should be added here.</p>
        <h2>1. Acceptance of Terms</h2>
        <p>By using our service, you agree to these terms.</p>
        <h2>2. Your Account</h2>
        <p>You are responsible for your account and its security.</p>
        <h2>3. Termination</h2>
        <p>We may terminate or suspend your account at our discretion.</p>
      </div>
    </div>
  );
};

export default TermsPage;
