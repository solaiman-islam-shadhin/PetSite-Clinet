import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { useTheme } from '../../contexts/ThemeContext';

export const PetCardSkeleton = () => {
  const { isDark } = useTheme();
  
  return (
    <SkeletonTheme 
      baseColor={isDark ? "#374151" : "#f3f4f6"} 
      highlightColor={isDark ? "#4b5563" : "#e5e7eb"}
    >
      <div className="card p-4 space-y-4">
        <Skeleton height={200} className="rounded-lg" />
        <div className="space-y-2">
          <Skeleton height={24} width="70%" />
          <Skeleton height={16} width="50%" />
          <Skeleton height={16} width="60%" />
        </div>
        <Skeleton height={40} className="rounded-lg" />
      </div>
    </SkeletonTheme>
  );
};

export const DonationCardSkeleton = () => {
  const { isDark } = useTheme();
  
  return (
    <SkeletonTheme 
      baseColor={isDark ? "#374151" : "#f3f4f6"} 
      highlightColor={isDark ? "#4b5563" : "#e5e7eb"}
    >
      <div className="card p-4 space-y-4">
        <Skeleton height={200} className="rounded-lg" />
        <div className="space-y-2">
          <Skeleton height={24} width="80%" />
          <Skeleton height={16} width="40%" />
          <div className="space-y-1">
            <Skeleton height={8} className="rounded-full" />
            <Skeleton height={16} width="60%" />
          </div>
        </div>
        <Skeleton height={40} className="rounded-lg" />
      </div>
    </SkeletonTheme>
  );
};

export const TableSkeleton = ({ rows = 5, cols = 4 }) => {
  const { isDark } = useTheme();
  
  return (
    <SkeletonTheme 
      baseColor={isDark ? "#374151" : "#f3f4f6"} 
      highlightColor={isDark ? "#4b5563" : "#e5e7eb"}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-4 p-4 border-b">
          {Array.from({ length: cols }).map((_, i) => (
            <Skeleton key={i} height={20} />
          ))}
        </div>
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="grid grid-cols-4 gap-4 p-4 border-b">
            {Array.from({ length: cols }).map((_, j) => (
              <Skeleton key={j} height={16} />
            ))}
          </div>
        ))}
      </div>
    </SkeletonTheme>
  );
};