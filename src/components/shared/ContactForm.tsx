'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CheckCircle2, Loader2 } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  contact: z.string().min(5, 'Phone or email is required'),
  preferredMethod: z.string().min(1, 'Please select a contact method'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      contact: '',
      preferredMethod: '',
      message: '',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    // Simulate API call - replace with actual submission logic
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Form submitted:', data);
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle2 className="w-16 h-16 text-copper mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-charcoal mb-2">Thank you!</h3>
        <p className="text-muted-foreground">
          We will be in touch with you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="name">{t('name')}</Label>
        <Input
          id="name"
          placeholder={t('namePlaceholder')}
          {...register('name')}
          className={errors.name ? 'border-destructive' : ''}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* Contact */}
      <div className="space-y-2">
        <Label htmlFor="contact">{t('contact')}</Label>
        <Input
          id="contact"
          placeholder={t('contactPlaceholder')}
          {...register('contact')}
          className={errors.contact ? 'border-destructive' : ''}
        />
        {errors.contact && (
          <p className="text-sm text-destructive">{errors.contact.message}</p>
        )}
      </div>

      {/* Preferred Method */}
      <div className="space-y-2">
        <Label>{t('preferredMethod')}</Label>
        <Select onValueChange={(value) => setValue('preferredMethod', value)}>
          <SelectTrigger className={errors.preferredMethod ? 'border-destructive' : ''}>
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="whatsapp">{t('whatsapp')}</SelectItem>
            <SelectItem value="wechat">{t('wechat')}</SelectItem>
            <SelectItem value="call">{t('call')}</SelectItem>
          </SelectContent>
        </Select>
        {errors.preferredMethod && (
          <p className="text-sm text-destructive">{errors.preferredMethod.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message">{t('message')}</Label>
        <Textarea
          id="message"
          placeholder={t('messagePlaceholder')}
          rows={4}
          {...register('message')}
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        className="w-full bg-copper hover:bg-copper-dark text-white py-6 text-lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            {t('submitting')}
          </>
        ) : (
          t('submit')
        )}
      </Button>
    </form>
  );
}
