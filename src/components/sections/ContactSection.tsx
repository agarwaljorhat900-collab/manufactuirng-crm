import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import {
  BackgroundPattern,
  Badge,
  Button,
  Card,
  Container,
  IconBox,
  SectionHeading,
} from '@/components/ui';
import { contactInfo, productsCatalog } from '@/data';
import { contactFormSchema, type ContactFormValues } from '@/lib';
import { cn } from '@/utils';

const inputBaseClass =
  'w-full min-h-[44px] rounded-lg border border-border-subtle bg-surface-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20';

const labelBaseClass =
  'block font-mono text-[11px] font-semibold uppercase tracking-wider text-text-secondary mb-1.5';

export function ContactSection() {
  const [searchParams] = useSearchParams();
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);
  const [spamBlocked, setSpamBlocked] = useState(false);
  const mountTimestampRef = useRef<number>(Date.now());

  const preselectedProductSlug = searchParams.get('product');
  const matchedProduct = productsCatalog.find(
    (p) => p.slug === preselectedProductSlug
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      inquiryType: 'quotation',
      fullName: '',
      company: '',
      email: '',
      phone: '',
      productInterest: matchedProduct ? `${matchedProduct.name} (${matchedProduct.sku})` : '',
      quantity: '',
      tolerance: '±0.002 mm',
      subject: matchedProduct
        ? `RFQ: ${matchedProduct.name}`
        : '',
      message: '',
      humanVerified: false,
      website: '',
    },
  });

  useEffect(() => {
    if (matchedProduct) {
      setValue('inquiryType', 'quotation');
      setValue('productInterest', `${matchedProduct.name} (${matchedProduct.sku})`);
      setValue('subject', `RFQ: ${matchedProduct.name}`);
    }
  }, [matchedProduct, setValue]);

  const inquiryType = watch('inquiryType');

  const onSubmit = async (values: ContactFormValues) => {
    setSpamBlocked(false);

    // Honeypot & time-to-submit spam protection
    const elapsedMs = Date.now() - mountTimestampRef.current;
    if ((values.website && values.website.length > 0) || elapsedMs < 1500) {
      setSpamBlocked(true);
      return;
    }

    // Simulate async transmission cleanly without localhost-only dependencies
    await new Promise((resolve) => {
      window.setTimeout(resolve, 450);
    });

    const prefix = values.inquiryType === 'quotation' ? 'VP-RFQ' : 'VP-INQ';
    const refCode = `${prefix}-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedRefId(refCode);
    reset({
      inquiryType: values.inquiryType,
      fullName: '',
      company: '',
      email: '',
      phone: '',
      productInterest: '',
      quantity: '',
      tolerance: '±0.002 mm',
      subject: '',
      message: '',
      humanVerified: false,
      website: '',
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-border-subtle bg-surface-primary py-24 sm:py-32"
    >
      <BackgroundPattern variant="grid" className="opacity-25" />

      <Container className="relative z-10 space-y-16">
        <SectionHeading
          id="contact-heading"
          eyebrow="Engineering & Procurement Desk"
          title="Request a Precision Quotation or Technical Consultation"
          description="Submit your CAD specifications, target tolerances, or general inquiry. Senior manufacturing engineers respond within 24 hours."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Contact Details, Hours, Social & Google Map */}
          <div className="space-y-6 lg:col-span-5">
            <Card variant="elevated" className="space-y-6 p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <IconBox icon={MapPin} variant="brand" size="md" />
                <div>
                  <h3 className="font-display text-base font-semibold text-text-primary">
                    {contactInfo.address.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">
                    {contactInfo.address.line1}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {contactInfo.address.line2}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-border-subtle pt-5 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="group flex items-center gap-3.5 rounded-xl border border-border-subtle bg-surface-primary/60 p-3.5 transition-colors hover:border-brand-500/40"
                >
                  <IconBox icon={Phone} variant="neutral" size="sm" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                      Direct Phone
                    </p>
                    <p className="text-sm font-medium text-text-primary group-hover:text-brand-400">
                      {contactInfo.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="group flex items-center gap-3.5 rounded-xl border border-border-subtle bg-surface-primary/60 p-3.5 transition-colors hover:border-brand-500/40"
                >
                  <IconBox icon={Mail} variant="neutral" size="sm" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                      Engineering Email
                    </p>
                    <p className="truncate text-sm font-medium text-text-primary group-hover:text-brand-400">
                      {contactInfo.email}
                    </p>
                  </div>
                </a>

                <a
                  href={contactInfo.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3.5 rounded-xl border border-border-subtle bg-surface-primary/60 p-3.5 transition-colors hover:border-accent-emerald/50"
                >
                  <div className="flex items-center gap-3.5">
                    <IconBox icon={MessageSquare} variant="brand" size="sm" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                        WhatsApp Procurement
                      </p>
                      <p className="text-sm font-medium text-text-primary group-hover:text-accent-emerald">
                        {contactInfo.whatsapp.display}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-border-subtle pt-5">
                <p className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  <Clock className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
                  Business Hours
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  {contactInfo.businessHours.map((item) => (
                    <div key={item.days} className="flex items-center justify-between gap-4">
                      <dt className="text-text-secondary">{item.days}</dt>
                      <dd className="tabular-specs font-mono text-xs font-medium text-text-primary">
                        {item.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-border-subtle pt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                  Connect
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {contactInfo.socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-primary px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-brand-500/40 hover:text-text-primary"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </Card>

            {/* Responsive Lazy-Loaded Google Map */}
            <div className="overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-precision-md">
              <iframe
                title="Vectra Precision Global Campus Location"
                src={contactInfo.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0"
              />
            </div>
          </div>

          {/* Right Column: Dual Quotation & Inquiry Form */}
          <div className="lg:col-span-7">
            <Card variant="elevated" className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-display text-xl font-bold text-text-primary">
                    {inquiryType === 'quotation'
                      ? 'Request for Quotation (RFQ)'
                      : 'General Engineering Inquiry'}
                  </h3>
                  <p className="mt-1 text-xs text-text-secondary sm:text-sm">
                    {inquiryType === 'quotation'
                      ? 'Provide part requirements for a 24-hour DFM & pricing proposal.'
                      : 'Connect with our engineering, compliance, or partnership teams.'}
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Select form mode"
                  className="inline-flex rounded-lg border border-border-subtle bg-surface-primary p-1"
                >
                  <button
                    type="button"
                    aria-pressed={inquiryType === 'quotation'}
                    onClick={() => {
                      setValue('inquiryType', 'quotation');
                      setSubmittedRefId(null);
                    }}
                    className={cn(
                      'min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors',
                      inquiryType === 'quotation'
                        ? 'bg-brand-600 text-white shadow-precision-sm'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    Quotation
                  </button>
                  <button
                    type="button"
                    aria-pressed={inquiryType === 'inquiry'}
                    onClick={() => {
                      setValue('inquiryType', 'inquiry');
                      setSubmittedRefId(null);
                    }}
                    className={cn(
                      'min-h-[36px] rounded-md px-3 text-xs font-semibold transition-colors',
                      inquiryType === 'inquiry'
                        ? 'bg-brand-600 text-white shadow-precision-sm'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    Inquiry
                  </button>
                </div>
              </div>

              {submittedRefId && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-xl border border-accent-emerald/30 bg-accent-emerald/10 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent-emerald"
                    aria-hidden="true"
                  />
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold text-text-primary">
                      Submission Received — Reference{' '}
                      <span className="font-mono text-accent-emerald">
                        {submittedRefId}
                      </span>
                    </p>
                    <p className="text-xs text-text-secondary sm:text-sm">
                      Thank you. Our engineering desk has logged your request and will
                      respond within one business day.
                    </p>
                  </div>
                </div>
              )}

              {spamBlocked && (
                <div
                  role="alert"
                  className="mt-6 rounded-xl border border-accent-crimson/30 bg-accent-crimson/10 p-4 text-sm text-accent-crimson"
                >
                  Automated submission detected. Please wait a moment and try again.
                </div>
              )}

              <form
                onSubmit={(event) => {
                  void handleSubmit(onSubmit)(event);
                }}
                noValidate
                className="mt-6 space-y-5"
              >
                {/* Honeypot field hidden from human users */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website-field">Website</label>
                  <input
                    id="website-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('website')}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className={labelBaseClass}>
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Dr. Henrik Lindqvist"
                      aria-invalid={Boolean(errors.fullName)}
                      className={inputBaseClass}
                      {...register('fullName')}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-accent-crimson">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className={labelBaseClass}>
                      Company / Organization *
                    </label>
                    <input
                      id="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Nordic Turbine AB"
                      aria-invalid={Boolean(errors.company)}
                      className={inputBaseClass}
                      {...register('company')}
                    />
                    {errors.company && (
                      <p role="alert" className="mt-1 text-xs text-accent-crimson">
                        {errors.company.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className={labelBaseClass}>
                      Business Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="engineering@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={inputBaseClass}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-accent-crimson">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className={labelBaseClass}>
                      Phone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+1 (800) 555-0199"
                      aria-invalid={Boolean(errors.phone)}
                      className={inputBaseClass}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-accent-crimson">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                {inquiryType === 'quotation' && (
                  <div className="grid grid-cols-1 gap-5 rounded-xl border border-border-subtle bg-surface-primary/50 p-4 sm:grid-cols-3">
                    <div className="sm:col-span-1">
                      <label htmlFor="productInterest" className={labelBaseClass}>
                        Component / System *
                      </label>
                      <input
                        id="productInterest"
                        type="text"
                        placeholder="5-Axis Turbine Rotor"
                        aria-invalid={Boolean(errors.productInterest)}
                        className={inputBaseClass}
                        {...register('productInterest')}
                      />
                      {errors.productInterest && (
                        <p role="alert" className="mt-1 text-xs text-accent-crimson">
                          {errors.productInterest.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="quantity" className={labelBaseClass}>
                        Annual / Lot Volume
                      </label>
                      <input
                        id="quantity"
                        type="text"
                        placeholder="e.g., 500 units / yr"
                        className={inputBaseClass}
                        {...register('quantity')}
                      />
                    </div>

                    <div>
                      <label htmlFor="tolerance" className={labelBaseClass}>
                        Target Tolerance
                      </label>
                      <input
                        id="tolerance"
                        type="text"
                        placeholder="±0.002 mm"
                        className={cn(inputBaseClass, 'font-mono')}
                        {...register('tolerance')}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="subject" className={labelBaseClass}>
                    Subject *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="5-Axis Titanium Housing Production Inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={inputBaseClass}
                    {...register('subject')}
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1 text-xs text-accent-crimson">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className={labelBaseClass}>
                    Technical Requirements &amp; Timeline *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Specify alloy grade, surface finish, target delivery schedule, and certification standards (AS9100D, IATF 16949, etc.)."
                    aria-invalid={Boolean(errors.message)}
                    className={cn(inputBaseClass, 'min-h-[120px] resize-y')}
                    {...register('message')}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1 text-xs text-accent-crimson">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface-primary/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <label className="flex cursor-pointer items-start gap-3 text-xs text-text-secondary sm:text-sm">
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 rounded border-border-strong bg-surface-primary text-brand-600 focus:ring-brand-500"
                      {...register('humanVerified')}
                    />
                    <span>
                      I confirm this is a genuine engineering or procurement inquiry.
                    </span>
                  </label>

                  <Badge variant="default" className="shrink-0 font-mono text-[10px]">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
                    Spam Protected
                  </Badge>
                </div>
                {errors.humanVerified && (
                  <p role="alert" className="text-xs text-accent-crimson">
                    {errors.humanVerified.message}
                  </p>
                )}

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    isLoading={isSubmitting}
                    rightIcon={<Send className="h-4 w-4" aria-hidden="true" />}
                    className="min-h-[48px] w-full sm:w-auto"
                  >
                    {inquiryType === 'quotation'
                      ? 'Submit Quotation Request'
                      : 'Send Engineering Inquiry'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ContactSection;
