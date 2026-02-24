import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="font-display text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 text-slate-600">該頁面不存在</p>
      <Link
        href="/"
        className="mt-6 font-medium text-primary-600 hover:underline"
      >
        Back to home 返回首頁
      </Link>
    </div>
  );
}
