import { z } from 'zod';
const text = (max:number) => z.string().trim().min(1,'This field is required.').max(max);
export const enquirySchema = z.object({
  name:text(120), company:text(160), email:z.email('Enter a valid email address.').max(254),
  phone:text(40), subject:z.string().max(160).optional(), type:z.string().max(80).optional(),
  service:z.string().max(100).optional(), location:z.string().max(200).optional(),
  message:text(5000), budget:z.string().max(80).optional(), additional:z.string().max(2000).optional(),
  website:z.string().max(200).optional(),
});
export const quoteSchema = enquirySchema.extend({service:text(100),location:text(200)});
export const contactSchema = enquirySchema.extend({subject:text(160),type:text(80)});
export type Enquiry = z.infer<typeof enquirySchema>;
