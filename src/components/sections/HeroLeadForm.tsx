"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const unitTypes = ["1PN", "2PN", "3PN", "4PN", "Penthouse/Duplex", "Shophouse", "Chưa xác định"];
const needs = ["Nhận bảng giá", "Nhận mặt bằng", "Tư vấn căn phù hợp", "Mua để ở", "Đầu tư", "Tư vấn vay"];

export function HeroLeadForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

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
    <form
      onSubmit={onSubmit}
      className="grid gap-3 rounded-md border border-white/18 bg-white/95 p-4 text-foreground shadow-2xl shadow-black/20 backdrop-blur"
      aria-label="Đăng ký nhanh từ Hero"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">Đăng ký nhanh</p>
          <p className="mt-1 text-sm text-muted-foreground">Nhận bảng giá và tư vấn căn phù hợp.</p>
        </div>
        <span className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">4 trường</span>
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-sm font-semibold">Họ và tên</span>
          <Input name="fullName" placeholder="Nhập họ và tên" required />
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-semibold">Số điện thoại</span>
          <Input name="phone" placeholder="098 201 3663" required />
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-semibold">Loại căn</span>
          <select name="unitType" defaultValue="Chưa xác định" required className="h-11 w-full rounded-md border bg-background px-3 text-sm">
            {unitTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-semibold">Nhu cầu</span>
          <select name="need" defaultValue="Nhận bảng giá" required className="h-11 w-full rounded-md border bg-background px-3 text-sm">
            {needs.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" disabled={status === "loading"} size="lg" variant="accent" className="shrink-0">
          {status === "loading" ? "Đang gửi..." : "Nhận tư vấn ngay"}
        </Button>
        {message ? (
          <p className={status === "success" ? "text-sm font-semibold text-primary" : "text-sm font-semibold text-accent"}>
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
