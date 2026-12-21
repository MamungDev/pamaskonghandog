import { notFound } from "next/navigation";
import { GiftExperience } from "@/components/experience/GiftExperience";
import { getRecipient } from "@/lib/recipients";

export const dynamic = "force-dynamic";

export default async function RecipientPage({ params, searchParams }: { params: Promise<{ recipient: string }>; searchParams: Promise<{ preview?: string }> }) {
  const [{ recipient: slug }, query] = await Promise.all([params, searchParams]);
  const recipient = getRecipient(slug);
  if (!recipient) notFound();
  const preview = process.env.NODE_ENV === "development" && query.preview === "1";
  return <GiftExperience recipient={recipient} preview={preview} />;
}
