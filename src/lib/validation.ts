import { z } from "zod";

export const leadSchema = z.object({
  fullName: z.string().min(2, "Vui lòng nhập họ tên."),
  phone: z.string().regex(/^(0|\+84)[0-9\s.-]{8,14}$/, "Số điện thoại chưa hợp lệ."),
  unitType: z.string().min(1, "Vui lòng chọn loại căn quan tâm."),
  need: z.string().min(1, "Vui lòng chọn nhu cầu tư vấn."),
  note: z.string().max(500).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
