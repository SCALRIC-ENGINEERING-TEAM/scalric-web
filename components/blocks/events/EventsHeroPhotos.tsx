import { HeroPhotos } from '@/components/blocks/shared/HeroPhotos';

export function EventsHeroPhotos() {
  return (
    <HeroPhotos
      photos={[
        {
          src: '/images/industries/education-training.webp',
          alt: 'A tutor teaching a small group over a video call',
        },
        {
          src: '/images/services/consultancy.webp',
          alt: 'A small group planning around a table and a whiteboard',
        },
        {
          src: '/images/art/saas.webp',
          alt: 'Hands typing on a laptop that shows a software dashboard',
        },
      ]}
      facts={['Free to join', 'Live and on demand', 'Questions answered']}
    />
  );
}
