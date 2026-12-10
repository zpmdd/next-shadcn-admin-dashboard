"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { apiRequest, jsonRequest } from "@/lib/api-client";

const formSchema = z
  .object({
    email: z.email({ message: "请输入有效的电子邮件地址。" }),
    password: z.string().max(128).min(10, { message: "密码至少需要 10 个字符。" }),
    confirmPassword: z.string().max(128).min(10, { message: "确认密码至少需要 10 个字符。" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "两次输入的密码不一致。",
    path: ["confirmPassword"],
  });

export function RegisterForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      await apiRequest("/api/auth/register", jsonRequest("POST", { email: data.email, password: data.password }));
      const next = new URLSearchParams(window.location.search).get("next") ?? "";
      window.location.assign(/^\/dashboard(?:\/[a-z0-9-]+)*$/.test(next) ? next : "/dashboard/products");
    } catch (err) {
      form.setError("root", { message: err instanceof Error ? err.message : "请求失败。" });
    }
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <FieldGroup className="gap-4">
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-email">电子邮件地址</FieldLabel>
              <Input
                {...field}
                id="register-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-password">密码</FieldLabel>
              <Input
                {...field}
                id="register-password"
                type="password"
                placeholder="至少 10 个字符"
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <Field className="gap-1.5" data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-confirm-password">确认密码</FieldLabel>
              <Input
                {...field}
                id="register-confirm-password"
                type="password"
                placeholder="至少 10 个字符"
                autoComplete="new-password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>
      {form.formState.errors.root && <FieldError role="alert">{form.formState.errors.root.message}</FieldError>}
      <Button className="w-full" type="submit" disabled={form.formState.isSubmitting}>
        注册
      </Button>
    </form>
  );
}
