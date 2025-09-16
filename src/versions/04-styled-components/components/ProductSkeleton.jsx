import styled, { keyframes } from 'styled-components';

const loading = keyframes`
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;

const SkeletonCard = styled.article`
  background-color: ${props => props.theme.bgPrimary};
  border: 1px solid ${props => props.theme.border};
  border-radius: 0.75rem;
  padding: 1.5rem;
`;

const Skeleton = styled.div`
  background: linear-gradient(
    90deg,
    ${props => props.theme.bgSecondary} 0%,
    ${props => props.theme.border} 50%,
    ${props => props.theme.bgSecondary} 100%
  );
  background-size: 200% 100%;
  animation: ${loading} 1.5s infinite;
  border-radius: 0.5rem;
`;

const SkeletonImage = styled(Skeleton)`
  width: 100%;
  aspect-ratio: 1;
  margin-bottom: 1rem;
`;

const SkeletonLine = styled(Skeleton)`
  height: 1rem;
  margin-bottom: 0.5rem;

  &.short {
    width: 60%;
  }

  &.medium {
    width: 80%;
  }
`;

const ProductSkeleton = () => {
  return (
    <SkeletonCard>
      <SkeletonImage />
      <SkeletonLine className="medium" />
      <SkeletonLine className="short" />
      <SkeletonLine style={{ width: '40%' }} />
      <SkeletonLine style={{ height: '2.5rem' }} />
    </SkeletonCard>
  );
};

export default ProductSkeleton;