import { z } from "zod";

export const admissionSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^\d{10}$/, "Mobile number must be exactly 10 digits"),
  email: z.string().email("Please enter a valid email address"),
  city: z.string().min(2, "City must be at least 2 characters"),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must authorize us to contact you",
  }),
});

export type AdmissionValues = z.infer<typeof admissionSchema>;
