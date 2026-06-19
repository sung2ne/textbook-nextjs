// Server Component - 데이터 페칭은 여기서
import { db } from '@/lib/db';
import AddToCartButton from './AddToCartButton';

export default async function ProductsPage() {
  const products = await db.product.findMany({
    where: { active: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>{product.price.toLocaleString()}원</p>
          <AddToCartButton productId={product.id} />  {/* Client Component */}
        </div>
      ))}
    </div>
  );
}
