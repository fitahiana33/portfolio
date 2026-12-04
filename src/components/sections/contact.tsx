"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, BriefcaseBusiness, Check, Copy, ExternalLink, FileDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";

function ContactCard({ icon: Icon, logo, title, detail, children }: {
  icon?: LucideIcon;
  logo?: string;
  title: string;
  detail: string;
  children: ReactNode;
}) {
  return (
    <Card variant="bento" className="group flex h-full flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/[0.06]">
      <span className="flex size-11 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">{logo ? <span className="flex size-6 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/60"><Image src={logo} alt="" width={20} height={20} aria-hidden="true" /></span> : Icon && <Icon size={19} aria-hidden="true" />}</span>
      <h3 className="mt-5 font-semibold tracking-tight">{title}</h3>
      <p className="mt-1 min-h-6 break-all text-sm text-muted-foreground">{detail}</p>
      <div className="mt-5 flex flex-wrap gap-2">{children}</div>
    </Card>
  );
}

export function Contact({ cvHref }: { cvHref: string | null }) {
  const { dictionary } = useLocale();
  const copy = dictionary.contact;
  const [emailCopyState, setEmailCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.contacts.email);
      setEmailCopyState("copied");
    } catch {
      setEmailCopyState("error");
    }
  }

  return (
    <section id="contact" aria-label={copy.title} className="section-dark scroll-mt-24 border-t border-border/70 py-20 sm:scroll-mt-28 sm:py-28 lg:py-32">
      <Container size="wide">
        <FadeUp>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
        </FadeUp>

        <FadeUp delay={0.05}>
          <p className="mt-8 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">{copy.invitation}</p>
        </FadeUp>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          <FadeUp delay={0.06}>
            <ContactCard icon={Mail} title={copy.email} detail={profile.contacts.email}>
              <ButtonLink href={`mailto:${profile.contacts.email}`} size="sm"><Mail size={15} aria-hidden="true" />{copy.emailAction}</ButtonLink>
              <Button type="button" variant="outline" size="sm" onClick={copyEmail}>
                {emailCopyState === "copied" ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                {emailCopyState === "copied" ? copy.emailCopied : copy.copyEmail}
              </Button>
              <span role="status" aria-live="polite" className="sr-only">{emailCopyState === "error" ? copy.copyFailed : emailCopyState === "copied" ? copy.emailCopied : ""}</span>
            </ContactCard>
          </FadeUp>

          <FadeUp delay={0.1}>
            <ContactCard icon={Phone} title={copy.phone} detail={profile.contacts.phone.display}>
              <ButtonLink href={profile.contacts.phone.href} size="sm"><Phone size={15} aria-hidden="true" />{copy.call}</ButtonLink>
            </ContactCard>
          </FadeUp>

          <FadeUp delay={0.14}>
            <ContactCard icon={MessageCircle} logo="/icons/skills/whatsapp.svg" title={copy.whatsapp} detail={copy.whatsappDescription}>
              <ButtonLink href={profile.contacts.whatsapp.href} target="_blank" rel="noreferrer" size="sm"><span className="flex size-5 items-center justify-center rounded bg-white p-0.5"><Image src="/icons/skills/whatsapp.svg" alt="" width={16} height={16} aria-hidden="true" /></span>{copy.startConversation}<ArrowUpRight size={14} aria-hidden="true" /></ButtonLink>
            </ContactCard>
          </FadeUp>

          <FadeUp delay={0.18}>
            <ContactCard logo="/icons/skills/github.svg" title={copy.github} detail={profile.links.github}>
              <ButtonLink href={profile.links.github} target="_blank" rel="noreferrer" size="sm"><span className="flex size-5 items-center justify-center rounded bg-white p-0.5"><Image src="/icons/skills/github.svg" alt="" width={16} height={16} aria-hidden="true" /></span>{copy.githubAction}<ArrowUpRight size={14} aria-hidden="true" /></ButtonLink>
            </ContactCard>
          </FadeUp>

          <FadeUp delay={0.22}>
            <ContactCard icon={MapPin} title={copy.location} detail={profile.location}>
              <ButtonLink href={profile.links.location} target="_blank" rel="noreferrer" variant="outline" size="sm"><MapPin size={15} aria-hidden="true" />{copy.viewMap}<ExternalLink size={13} aria-hidden="true" /></ButtonLink>
            </ContactCard>
          </FadeUp>

          {cvHref && (
            <FadeUp delay={0.26}>
              <ContactCard icon={FileDown} title={copy.cv} detail={copy.cvDescription}>
                <ButtonLink href={cvHref} target="_blank" rel="noreferrer" variant="outline" size="sm"><ExternalLink size={15} aria-hidden="true" />{copy.viewCv}</ButtonLink>
                <ButtonLink href={cvHref} download="CV-Rakotonirina-Fitahiana.pdf" size="sm"><FileDown size={15} aria-hidden="true" />{copy.downloadCv}</ButtonLink>
              </ContactCard>
            </FadeUp>
          )}

          {profile.links.linkedin && (
            <FadeUp delay={0.3}>
              <ContactCard icon={BriefcaseBusiness} title={copy.linkedin} detail={profile.links.linkedin}>
                <ButtonLink href={profile.links.linkedin} target="_blank" rel="noreferrer" variant="outline" size="sm"><BriefcaseBusiness size={15} aria-hidden="true" />{copy.linkedinAction}<ArrowUpRight size={14} aria-hidden="true" /></ButtonLink>
              </ContactCard>
            </FadeUp>
          )}
        </div>
      </Container>
    </section>
  );
}
