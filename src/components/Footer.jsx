export default function Footer({ c }) {
  return (
    <footer className='mx-auto flex max-w-6xl justify-between px-5 pb-10 text-sm text-muted'>
      <span>© {new Date().getFullYear()} Vitalie Lozan</span>
      <a href='#hero' className='text-brand'>
        {c.back} ↑
      </a>
    </footer>
  );
}
