export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto py-8 px-4 flex items-center justify-between">
        <p className="font-semibold">AIRZEN PRO</p>
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} AIRZEN. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
