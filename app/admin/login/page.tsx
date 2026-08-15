import { LoginForm } from "@/components/admin/login-form";

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  return (
    <section className="container flex min-h-[80vh] items-center justify-center py-10">
      <div className="w-full max-w-md">
        <p className="mb-2 text-sm font-bold uppercase text-primary">8 NEWS Devotional</p>
        <h1 className="mb-6 font-display text-4xl font-black">Admin Login</h1>
        <LoginForm nextPath={params.next} />
      </div>
    </section>
  );
}
