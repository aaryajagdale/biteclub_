import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hero } from '../components/sections/Hero';
import { WhyBiteClub } from '../components/sections/WhyBiteClub';
import { SocialFeed } from '../components/sections/SocialFeed';
import { Discovery } from '../components/sections/Discovery';
import { FeaturePreview } from '../components/sections/FeaturePreview';
import { ForCafes } from '../components/sections/ForCafes';
import { FinalCTA } from '../components/sections/FinalCTA';
import { CafeDetailModal } from '../components/modals/CafeDetailModal';
import { ClaimCafeModal } from '../components/modals/ClaimCafeModal';
import type { Cafe } from '../types';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCafe, setSelectedCafe] = useState<Cafe | null>(null);
  const [claimModalOpen, setClaimModalOpen] = useState(false);

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    navigate(mode === 'login' ? '/login' : '/signup');
  };

  return (
    <main>
      {/* 1. HERO */}
      <Hero onOpenAuth={handleOpenAuth} />

      {/* 2. WHY BITECLUB */}
      <WhyBiteClub />

      {/* 3. SOCIAL FEED PREVIEW */}
      <SocialFeed />

      {/* 4. CAFÉ DISCOVERY PREVIEW */}
      <Discovery onSelectCafe={(cafe) => setSelectedCafe(cafe)} />

      {/* 5. FEATURE PREVIEW (REPLACES OLD USER PROFILE ON PUBLIC LANDING PAGE) */}
      <FeaturePreview />

      {/* 6. FOR CAFÉS */}
      <ForCafes onOpenClaim={() => setClaimModalOpen(true)} />

      {/* 7. FINAL CTA */}
      <FinalCTA onOpenAuth={handleOpenAuth} />

      {/* Modals */}
      <ClaimCafeModal
        isOpen={claimModalOpen}
        onClose={() => setClaimModalOpen(false)}
      />

      <CafeDetailModal
        cafe={selectedCafe}
        onClose={() => setSelectedCafe(null)}
      />
    </main>
  );
};
