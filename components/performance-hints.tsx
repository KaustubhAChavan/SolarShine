import dynamic from 'next/dynamic';

// Dynamically import heavy components to avoid SSR issues
export const DynamicFramerMotion = dynamic(
  () => import('framer-motion').then(mod => mod.motion),
  { ssr: false }
);

export const LazyLoadedImage = ({ src, alt, ...props }: any) => {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
};
