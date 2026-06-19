interface Props {
  params: Promise<{ slug: string[] }>;
}

export default async function DocsPage({ params }: Props) {
  const { slug } = await params;
  // slug = ['guide', 'getting-started'] (예: /docs/guide/getting-started)

  const path = slug.join('/');

  return (
    <div>
      <p>현재 경로: /docs/{path}</p>
    </div>
  );
}
