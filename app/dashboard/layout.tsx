import Link from 'next/link';

const navItems = [
  { href: '/dashboard', label: '개요' },
  { href: '/dashboard/products', label: '상품 관리' },
  { href: '/dashboard/orders', label: '주문 관리' },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: 'flex' }}>
      <aside style={{ width: '240px', borderRight: '1px solid #eee' }}>
        <nav>
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <section style={{ flex: 1, padding: '24px' }}>{children}</section>
    </div>
  );
}
