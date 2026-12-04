import Header from "@/components/ui/header";
import PageIllustration from "@/components/page-illustration";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="relative flex grow flex-col">
        <PageIllustration multiple />
        {children}
      </main>
    </>
  );
}
