import React from 'react';
import { Mail, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { EnquiryForm } from '../components/EnquiryForm';
import { buildWhatsAppLink } from '../lib/config';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { siteSettings } = useStore();
  const waHref = buildWhatsAppLink(
    `Hello ${siteSettings.brandName}, I have a question about starting a website project.`,
    siteSettings.whatsappNumber
  );

  return (
    <>
      <PageSEO
        title="Contact NEXORA"
        description="Get in touch with NEXORA to discuss your website redesign, business site, e-commerce store, or custom web application."
      />

      <section className="bg-[#0B0B0D] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8A97E]">
                  Contact
                </p>
                <h1
                  className="font-editorial font-medium leading-[1.06] text-[#F5F0E8]"
                  style={{ fontSize: 'clamp(2.5rem, 4.6vw, 4rem)' }}
                >
                  Start a Direct Conversation
                </h1>
                <p className="text-base leading-relaxed text-[#B8B1A6]">
                  Have a question about scope, timelines, or adapting a template concept? Send a
                  brief message using the form or reach out through WhatsApp or email.
                </p>
              </div>

              <div className="space-y-6 border-t border-[#26262B] pt-8 text-sm">
                <div className="flex items-start gap-3.5">
                  <Mail className="h-4 w-4 text-[#C8A97E] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8A8378]">Email</p>
                    <a
                      href={`mailto:${siteSettings.contactEmail}`}
                      className="mt-1 inline-block text-[#F5F0E8] hover:text-[#C8A97E] transition-colors"
                    >
                      {siteSettings.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#C8A97E] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8A8378]">Studio</p>
                    <p className="mt-1 text-[#F5F0E8]">{siteSettings.location}</p>
                  </div>
                </div>

                {waHref && (
                  <div className="flex items-start gap-3.5">
                    <MessageCircle className="h-4 w-4 text-[#C8A97E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.14em] text-[#8A8378]">WhatsApp</p>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-[#C8A97E] hover:text-[#D9BE97] transition-colors"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#26262B] bg-[#111114] p-6 sm:p-10">
                <h2 className="font-editorial text-3xl font-medium text-[#F5F0E8] mb-6">
                  Send a Message
                </h2>
                <EnquiryForm submitLabel="Send Message" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
