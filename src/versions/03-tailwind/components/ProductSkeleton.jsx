const ProductSkeleton = () => {
  return (
    <article className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
      <div className="w-full aspect-square bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded-lg mb-4 animate-pulse bg-[length:200%_100%]"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-4/5 animate-pulse"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-3/5 animate-pulse"></div>
      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4 w-2/5 animate-pulse"></div>
      <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
    </article>
  );
};

export default ProductSkeleton;