export default function Page({ params }: { params: { contentId: string } }) {
  return <div>Content ID: {params.contentId}</div>;
}
