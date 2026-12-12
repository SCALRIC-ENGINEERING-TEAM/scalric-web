import { HeroPhotos } from '@/components/blocks/shared/HeroPhotos';

export function PartnersHeroVisual() {
  return (
    <HeroPhotos
      photos={[
        {
          src: '/images/services/consultancy.webp',
          alt: 'A small group planning around a table and a whiteboard',
        },
        {
          src: '/images/art/city-network.webp',
          alt: 'A city seen from above with lines of light joining its streets',
        },
        {
          src: '/images/art/saas.webp',
          alt: 'Hands typing on a laptop that shows a software dashboard',
        },
      ]}
      facts={['One named contact', 'Terms in writing', 'Replies by email']}
    />
  );
}
