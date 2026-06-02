"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Section } from "@/components/ui/section";

const unitTypes = ["1PN", "2PN", "3PN", "4PN", "Penthouse/Duplex", "Shophouse", "Chưa xác định"];
const needs = ["Nhận bảng giá", "Nhận mặt bằng", "Nhận chính sách", "Mua để ở", "Đầu tư", "Tư vấn vay"];

export function ContactFormSection({ content }: { content: { benefits: string[] } }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      setStatus("success");
      setMessage("Cảm ơn anh/chị. Tư vấn viên sẽ liên hệ trong thời gian sớm nhất.");
      event.currentTarget.reset();
    } else {
      setStatus("error");
      setMessage("Thông tin chưa hợp lệ hoặc hệ thống đang bận. Vui lòng kiểm tra và thử lại.");
    }
  }

  return (
    <Section id="contact" eyebrow="Đăng ký tư vấn" title="Nhận bảng giá, mặt bằng và chính sách Metro Tower An Khánh" className="pb-28">
      <div className="mb-6 grid gap-3 md:grid-cols-3">
        {content.benefits.map((benefit, index) => (
          <div key={`${benefit}-${index}`} className="rounded-md border bg-background p-4 text-sm font-semibold">
            {benefit}
          </div>
        ))}
      </div>
      <form onSubmit={onSubmit} className="grid gap-4 rounded-md bg-card p-6 shadow-sm md:grid-cols-2 md:p-8">
        <label className="space-y-2">
          <span className="text-sm font-semibold">Họ và tên</span>
          <Input name="fullName" placeholder="Nhập họ và tên" required />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold">Số điện thoại</span>
          <Input name="phone" placeholder="098 201 3663" required />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold">Loại căn quan tâm</span>
          <select name="unitType" required className="h-11 w-full rounded-md border bg-background px-3 text-sm">
            <option value="">Chọn loại căn</option>
            {unitTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold">Nhu cầu tư vấn</span>
          <select name="need" required className="h-11 w-full rounded-md border bg-background px-3 text-sm">
            <option value="">Chọn nhu cầu</option>
            {needs.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-semibold">Ghi chú</span>
          <textarea name="note" className="min-h-24 w-full rounded-md border bg-background px-3 py-2 text-sm" />
        </label>
        <div className="md:col-span-2">
          <Button type="submit" disabled={status === "loading"} size="lg">
            {status === "loading" ? "Đang gửi..." : "Gửi đăng ký"}
          </Button>
          {message ? (
            <p className={status === "success" ? "mt-4 font-semibold text-primary" : "mt-4 font-semibold text-accent"}>
              {message}
            </p>
          ) : null}
        </div>
      </form>
    </Section>
  );
}
