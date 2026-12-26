'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Loader2, Send } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { contactFormSchema, type ContactFormSchema } from '@/lib/validations'

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({ resolver: zodResolver(contactFormSchema) })

  async function onSubmit(data: ContactFormSchema) {
    // In production, wire this to a server action or email service
    await new Promise((r) => setTimeout(r, 800))
    console.log('Contact form:', data)
    toast.success("Message sent! We'll get back to you within 24 hours.")
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <Label htmlFor="name" className="mb-1.5 block">Full name *</Label>
        <Input id="name" {...register('name')} placeholder="Jordan Avery" error={errors.name?.message} />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <Label htmlFor="contact-email" className="mb-1.5 block">Email address *</Label>
        <Input id="contact-email" type="email" {...register('email')} placeholder="jordan@example.com" error={errors.email?.message} />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="subject" className="mb-1.5 block">Subject *</Label>
        <Input id="subject" {...register('subject')} placeholder="How can we help?" error={errors.subject?.message} />
        {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
      </div>

      <div>
        <Label htmlFor="message" className="mb-1.5 block">Message *</Label>
        <Textarea id="message" {...register('message')} placeholder="Tell us what's on your mind…" error={errors.message?.message} />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <><Loader2 className="w-4 h-4 animate-spin" />Sending…</>
        ) : (
          <><Send className="w-4 h-4" />Send message</>
        )}
      </Button>
    </form>
  )
}
