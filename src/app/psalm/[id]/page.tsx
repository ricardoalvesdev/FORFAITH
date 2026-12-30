import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SharePsalm } from "@/components/SharePsalm";
import { PSALMS } from "@/lib/psalms";

/** Where a shared psalm leads. It has its own address so the picture shows in the chat it was sent to. */
export const dynamicParams = false;
export const generateStaticParams = () => PSALMS.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/psalm/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = PSALMS.find((x) => x.id === id);
  if (!p) return {};
  const description = `“${p.psalm}”`;
  const images = [{ url: p.share, width: 1080, height: 1350, alt: `${description} ${p.title}` }];
  return { title: p.title, description, openGraph: { title: `${p.title} · FOR FAITH`, description, images, type: "article" }, twitter: { card: "summary_large_image", title: p.title, description, images } };
}

export default async function PsalmPage({ params }: PageProps<"/psalm/[id]">) {
  const { id } = await params;
  const p = PSALMS.find((x) => x.id === id);
  if (!p) notFound();
  return (
    <section className="flex flex-col items-center px-4 pt-10 sm:pt-16">
      <h1 className="sr-only">{p.title}</h1>
      <Image src={p.share} alt={`“${p.psalm}” ${p.title}`} width={1080} height={1350} sizes="(min-width:768px) 520px, 100vw" quality={90} preload className="h-auto w-full max-w-[min(520px,60svh)] rounded-[20px]" />
      <SharePsalm psalm={p} />
      <Link href="/shop" className="btn mt-8">View collection</Link>
    </section>
  );
}
