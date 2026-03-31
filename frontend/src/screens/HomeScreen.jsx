import { useGetProductsQuery } from '../slices/productsApiSlice';
import Product from '../components/Product';

const HomeScreen = () => {
  const { data, isLoading, error } = useGetProductsQuery({
    keyword: '',
    pageNumber: 1,
  });

  return (
    <>
      {isLoading ? (
        <h2>Loading...</h2>
      ) : error ? (
        <div>{error?.data?.message || error.error}</div>
      ) : (
        <>
          <h2>Latest Products</h2>
          <div className="product-grid">
            {data.products.map((product) => (
              <Product key={product._id} product={product} />
            ))}
          </div>
        </>
      )}
    </>
  );
};

export default HomeScreen;
